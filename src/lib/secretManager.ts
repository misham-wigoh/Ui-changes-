// Google Secret Manager utility
import { SecretManagerServiceClient } from '@google-cloud/secret-manager';

interface AppSecrets {
  TURNSTILE_SITE_KEY: string;
  TURNSTILE_SECRET_KEY: string;
  CRM_API_URL: string;
  CRM_API_TOKEN: string;
}

let secretsCache: AppSecrets | null = null;
let client: SecretManagerServiceClient | null = null;

/**
 * Initialize the Secret Manager client
 */
function getClient(): SecretManagerServiceClient {
  if (!client) {
    client = new SecretManagerServiceClient();
  }
  return client;
}

/**
 * Fetch a secret from Google Secret Manager
 */
async function accessSecret(secretName: string): Promise<string> {
  try {
    const projectId = process.env.GCP_PROJ_ID ;

    if (!projectId) {
      throw new Error('GCP_PROJ_ID environment variable is required');
    }

    const name = `projects/${projectId}/secrets/${secretName}/versions/latest`;
    const [version] = await getClient().accessSecretVersion({ name });

    const payload = version.payload?.data?.toString();
    if (!payload) {
      throw new Error(`Secret ${secretName} has no payload`);
    }

    return payload;
  } catch (error) {
    console.error(`Error fetching secret ${secretName}:`, error);
    throw error;
  }
}

/**
 * Load all secrets from Google Secret Manager on app initialization
 * This should be called once when the app starts
 */
export async function loadSecrets(): Promise<AppSecrets> {
  // Return cached secrets if already loaded
  if (secretsCache) {
    return secretsCache;
  }

  try {
    console.log('Loading secrets from Google Secret Manager...');

    // Fetch all secrets in parallel
    const [turnstileSiteKey, turnstileSecretKey, crmApiUrl, crmApiToken] = await Promise.all([
      accessSecret('TURNSTILE_SITE_KEY'),
      accessSecret('TURNSTILE_SECRET_KEY'),
      accessSecret('CRM_API_URL'),
      accessSecret('CRM_API_TOKEN'),
    ]);

    secretsCache = {
      TURNSTILE_SITE_KEY: turnstileSiteKey,
      TURNSTILE_SECRET_KEY: turnstileSecretKey,
      CRM_API_URL: crmApiUrl,
      CRM_API_TOKEN: crmApiToken,
    };

    console.log('Secrets loaded successfully');
    return secretsCache;
  } catch (error) {
    console.error('Failed to load secrets from Secret Manager:', error);

    // Fallback to environment variables if Secret Manager fails
    console.warn('Falling back to environment variables');
    secretsCache = {
      TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
      TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY || '',
      CRM_API_URL: process.env.CRM_API_URL || '',
      CRM_API_TOKEN: process.env.CRM_API_TOKEN || '',
    };

    return secretsCache;
  }
}

/**
 * Get secrets (loads them if not already loaded)
 */
export async function getSecrets(): Promise<AppSecrets> {
  if (!secretsCache) {
    return await loadSecrets();
  }
  return secretsCache;
}

/**
 * Clear the secrets cache (useful for testing or re-initialization)
 */
export function clearSecretsCache(): void {
  secretsCache = null;
}
