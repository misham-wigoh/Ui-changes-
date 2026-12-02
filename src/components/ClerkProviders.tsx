'use client';

import { ClerkProvider } from '@clerk/nextjs';
import type { ReactNode } from 'react';

// Client wrapper for ClerkProvider so we can pass RegExp allowedRedirectOrigins.
// RegExp cannot be serialized across the server→client boundary, so the patterns
// must be constructed here (client side), not in the server layout.
//
// These authorize the post-sign-in redirect back to our satellites. The string
// glob form ("https://*.wigoh.ai") did NOT match in clerk-js, so we use anchored
// RegExps. The (\/|$) boundary matches both the bare origin and origin+path
// (the redirect_url carries /admin?__clerk_synced=false) while still rejecting
// look-alikes like https://websites.wigoh.ai.evil.com.
const ALLOWED_REDIRECT_ORIGINS = [
  /^https:\/\/([a-z0-9-]+\.)*wigoh\.ai(\/|$)/,
  /^https:\/\/([a-z0-9-]+\.)*ck-wigoh\.com(\/|$)/,
  /^https:\/\/([a-z0-9-]+\.)*aimarketingtechnology\.com(\/|$)/,
  // Vendasta Service Gateway — post-sign-in target for the chatbot SSO (e.g. the
  // embedded Shopify app passes redirect_url=<gateway>). Pinned to the exact host.
  /^https:\/\/sso-api-prod\.apigateway\.co(\/|$)/,
];

export default function ClerkProviders({ children }: { children: ReactNode }) {
  // Local dev without Clerk keys (see middleware.ts).
  if (process.env.NEXT_PUBLIC_DISABLE_CLERK === 'true') return <>{children}</>;

  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      allowedRedirectOrigins={ALLOWED_REDIRECT_ORIGINS}
    >
      {children}
    </ClerkProvider>
  );
}
