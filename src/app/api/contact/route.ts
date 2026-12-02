import { NextRequest, NextResponse } from 'next/server';
import { verifyTurnstileToken } from '@/lib/turnstile';
import { getSecrets } from '@/lib/secretManager';
import type { VisitSource } from '@/lib/visitSource';

const FORM_SOURCE_NAME = 'AIMT Website Contact Form';
const MAX_SOURCE_VALUE_LENGTH = 500;

// CRM contact fields for the visit source.
// overwrite_if_empty keeps the first source when a contact submits the form again.
const SOURCE_FIELD_IDS: Record<string, string> = {
  utm_source: 'standard__contact_utm_source',
  utm_medium: 'standard__contact_utm_medium',
  utm_campaign: 'standard__contact_utm_campaign',
  utm_content: 'standard__contact_utm_content',
};

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim().slice(0, MAX_SOURCE_VALUE_LENGTH) : '';
}

function sourceProperties(source: VisitSource | undefined) {
  const properties = [
    { id: 'standard__contact_source_name', value: FORM_SOURCE_NAME, operation: 'overwrite_if_empty' },
  ];
  for (const [key, id] of Object.entries(SOURCE_FIELD_IDS)) {
    const value = clean(source?.[key as keyof VisitSource]);
    if (value) properties.push({ id, value, operation: 'overwrite_if_empty' });
  }
  return properties;
}

// The CRM has no field for the referring page or the landing page.
// The contact message holds them. The form has no message field.
function sourceMessage(source: VisitSource | undefined): string {
  const lines = [`Submitted the ${FORM_SOURCE_NAME}.`];
  const landingPage = clean(source?.landing_page);
  const referrer = clean(source?.referrer);
  if (landingPage) lines.push(`Landing page: ${landingPage}`);
  if (referrer) lines.push(`Referred from: ${referrer}`);
  return lines.join('\n');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { turnstileToken, data, source } = body;

    // Verify Turnstile token
    if (!turnstileToken) {
      return NextResponse.json(
        { error: 'Security verification required' },
        { status: 400 }
      );
    }

    const isValidToken = await verifyTurnstileToken(turnstileToken);
    if (!isValidToken) {
      return NextResponse.json(
        { error: 'Security verification failed' },
        { status: 403 }
      );
    }

    // Get credentials from Secret Manager
    const secrets = await getSecrets();
    const crmApiUrl = secrets.CRM_API_URL;
    const crmApiToken = secrets.CRM_API_TOKEN;

    if (!crmApiUrl || !crmApiToken) {
      console.error('CRM API credentials not configured');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Forward the request to your CRM API
    const response = await fetch(`${crmApiUrl}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${crmApiToken}`
      },
      body: JSON.stringify({
        data: {
          ...data,
          message: sourceMessage(source),
          properties: sourceProperties(source),
        },
      })
    });

    const responseData = await response.json();

    if (response.ok) {
      return NextResponse.json(responseData, { status: 200 });
    } else {
      return NextResponse.json(
        { error: 'Failed to submit to CRM' }, 
        { status: response.status }
      );
    }
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}
