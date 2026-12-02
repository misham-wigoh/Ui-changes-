import { NextResponse } from 'next/server';
import { getSecrets } from '@/lib/secretManager';

export async function GET() {
  try {
    const secrets = await getSecrets();

    if (!secrets.TURNSTILE_SITE_KEY) {
      return NextResponse.json(
        { error: 'Turnstile configuration not found' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      siteKey: secrets.TURNSTILE_SITE_KEY,
    });
  } catch (error) {
    console.error('Error fetching Turnstile config:', error);
    return NextResponse.json(
      { error: 'Failed to load configuration' },
      { status: 500 }
    );
  }
}
