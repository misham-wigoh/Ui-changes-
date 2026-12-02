# Google Secret Manager Setup Guide

This application uses Google Cloud Secret Manager to securely store and retrieve sensitive credentials at runtime.

## Prerequisites

1. A Google Cloud Platform (GCP) project
2. Google Cloud SDK installed locally (for setup)
3. Appropriate IAM permissions to create and access secrets

## Setup Steps

### 1. Enable Secret Manager API

```bash
gcloud services enable secretmanager.googleapis.com
```

### 2. Create Required Secrets

Create the following secrets in Google Secret Manager:

```bash
# Set your project ID
export PROJECT_ID="your-gcp-project-id"

# Create Turnstile Site Key (Public Key)
echo -n "your_turnstile_site_key" | gcloud secrets create TURNSTILE_SITE_KEY \
  --project=$PROJECT_ID \
  --data-file=-

# Create Turnstile Secret Key
echo -n "your_turnstile_secret_key" | gcloud secrets create TURNSTILE_SECRET_KEY \
  --project=$PROJECT_ID \
  --data-file=-

# Create CRM API URL
echo -n "https://crm-serv.aimarketingtechnology.com/z08t3velddei/bv3qoad510v7wls28cag/r412mc7i02jtkqkfl938ghtuo/contacts" | \
  gcloud secrets create CRM_API_URL \
  --project=$PROJECT_ID \
  --data-file=-

# Create CRM API Token
echo -n "your_crm_api_token" | gcloud secrets create CRM_API_TOKEN \
  --project=$PROJECT_ID \
  --data-file=-
```

### 3. Grant Access to Service Account

If running on Google Cloud (Cloud Run, App Engine, GKE, etc.), grant the default service account access to the secrets:

```bash
# Get the service account email
export SERVICE_ACCOUNT="your-service-account@your-project.iam.gserviceaccount.com"

# Grant access to all secrets
gcloud secrets add-iam-policy-binding TURNSTILE_SITE_KEY \
  --project=$PROJECT_ID \
  --member="serviceAccount:$SERVICE_ACCOUNT" \
  --role="roles/secretmanager.secretAccessor"

gcloud secrets add-iam-policy-binding TURNSTILE_SECRET_KEY \
  --project=$PROJECT_ID \
  --member="serviceAccount:$SERVICE_ACCOUNT" \
  --role="roles/secretmanager.secretAccessor"

gcloud secrets add-iam-policy-binding CRM_API_URL \
  --project=$PROJECT_ID \
  --member="serviceAccount:$SERVICE_ACCOUNT" \
  --role="roles/secretmanager.secretAccessor"

gcloud secrets add-iam-policy-binding CRM_API_TOKEN \
  --project=$PROJECT_ID \
  --member="serviceAccount:$SERVICE_ACCOUNT" \
  --role="roles/secretmanager.secretAccessor"
```

### 4. Set Environment Variables

#### For Local Development

Create a service account key and set the environment variable:

```bash
# Create service account
gcloud iam service-accounts create aimt-local-dev \
  --display-name="AiMT Local Development"

# Grant Secret Manager access
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:aimt-local-dev@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"

# Create and download key
gcloud iam service-accounts keys create ~/aimt-key.json \
  --iam-account=aimt-local-dev@$PROJECT_ID.iam.gserviceaccount.com

# Set environment variable
export GOOGLE_APPLICATION_CREDENTIALS="$HOME/aimt-key.json"
export GCP_PROJECT_ID="your-gcp-project-id"
```

Add to your `.env.local`:
```bash
GOOGLE_APPLICATION_CREDENTIALS=/path/to/your/service-account-key.json
GCP_PROJECT_ID=your-gcp-project-id

# Note: All secrets including Turnstile site key are now loaded from Secret Manager
# No need to set NEXT_PUBLIC_TURNSTILE_SITE_KEY in environment variables
```

#### For Production (Cloud Run/App Engine/GKE)

Set the project ID as an environment variable:

```bash
# Cloud Run
gcloud run services update your-service-name \
  --set-env-vars GCP_PROJECT_ID=your-gcp-project-id

# App Engine (app.yaml)
env_variables:
  GCP_PROJECT_ID: 'your-gcp-project-id'
```

## How It Works

### Secrets Loading

The application loads secrets once at startup and caches them:

1. **First API call**: Secrets are loaded from Google Secret Manager
2. **Cached in memory**: Subsequent calls use the cached values
3. **Fallback**: If Secret Manager fails, falls back to environment variables

### Secret Manager Utility

Located at `src/lib/secretManager.ts`:

```typescript
import { getSecrets } from '@/lib/secretManager';

// Automatically loads and caches secrets
const secrets = await getSecrets();
console.log(secrets.TURNSTILE_SECRET_KEY);
console.log(secrets.CRM_API_URL);
console.log(secrets.CRM_API_TOKEN);
```

### Usage in Code

```typescript
// In API routes or server-side code
import { getSecrets } from '@/lib/secretManager';

export async function handler(req, res) {
  const secrets = await getSecrets();

  // Use secrets
  const response = await fetch(secrets.CRM_API_URL, {
    headers: {
      'Authorization': `Bearer ${secrets.CRM_API_TOKEN}`
    }
  });
}
```

## Updating Secrets

### Add a new version to an existing secret:

```bash
echo -n "new_secret_value" | gcloud secrets versions add SECRET_NAME \
  --project=$PROJECT_ID \
  --data-file=-
```

### View secret versions:

```bash
gcloud secrets versions list SECRET_NAME --project=$PROJECT_ID
```

### Disable old versions:

```bash
gcloud secrets versions disable VERSION_NUMBER --secret=SECRET_NAME --project=$PROJECT_ID
```

## Secrets Managed

| Secret Name | Description | Required | Notes |
|-------------|-------------|----------|-------|
| `TURNSTILE_SITE_KEY` | Cloudflare Turnstile site/public key | Yes | Fetched via `/api/turnstile-config` endpoint |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key for server verification | Yes | Used for backend token verification |
| `CRM_API_URL` | CRM API endpoint URL | Yes | Used in contact form submissions |
| `CRM_API_TOKEN` | CRM API authentication token | Yes | Bearer token for CRM API |

## Troubleshooting

### Error: "Could not load the default credentials"

- Ensure `GOOGLE_APPLICATION_CREDENTIALS` is set correctly
- Verify the service account has Secret Manager access
- Check that the service account key file exists and is readable

### Error: "Permission denied on secret"

- Verify the service account has `roles/secretmanager.secretAccessor` role
- Check IAM permissions: `gcloud secrets get-iam-policy SECRET_NAME --project=$PROJECT_ID`

### Error: "Secret not found"

- Verify the secret exists: `gcloud secrets list --project=$PROJECT_ID`
- Check the secret name matches exactly (case-sensitive)
- Ensure you're using the correct project ID

### Secrets not loading

- Check logs for error messages
- Verify `GCP_PROJECT_ID` environment variable is set
- Test Secret Manager access manually using gcloud CLI

## Security Best Practices

1. **Never commit service account keys** to version control
2. **Use different service accounts** for dev/staging/prod
3. **Rotate secrets regularly** using Secret Manager versions
4. **Monitor access** to secrets using Cloud Audit Logs
5. **Use least privilege** - only grant necessary permissions
6. **Enable automatic secret rotation** where possible

## Cost

Google Cloud Secret Manager pricing:
- **Active secret versions**: $0.06 per secret version per month
- **Access operations**: $0.03 per 10,000 operations

For this application (3 secrets), estimated monthly cost: ~$0.20/month + API calls

## References

- [Google Secret Manager Documentation](https://cloud.google.com/secret-manager/docs)
- [Best Practices](https://cloud.google.com/secret-manager/docs/best-practices)
- [IAM Permissions](https://cloud.google.com/secret-manager/docs/access-control)
