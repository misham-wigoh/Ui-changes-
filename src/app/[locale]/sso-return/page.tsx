'use client';

import { useEffect, useState } from 'react';

// Same-domain bounce page. clerk-js refuses to redirect the prebuilt <SignIn/>
// to a cross-domain (satellite) URL — it validates the post-sign-in redirect
// against the primary's own origin only. So <SignIn/> sends the user here
// (same origin, always allowed), and we perform the cross-domain redirect to the
// satellite ourselves. We validate `return_to` against an allowlist so this is
// not an open redirect. The satellite's __clerk_synced=false param is preserved,
// so the satellite completes its session sync on arrival.
const ALLOWED = [
  /^https:\/\/([a-z0-9-]+\.)*wigoh\.ai(\/|$)/i,
  /^https:\/\/([a-z0-9-]+\.)*ck-wigoh\.com(\/|$)/i,
  /^https:\/\/([a-z0-9-]+\.)*aimarketingtechnology\.com(\/|$)/i,
  // Vendasta Service Gateway — chatbot SSO target (see ClerkProviders allowlist).
  /^https:\/\/sso-api-prod\.apigateway\.co(\/|$)/i,
];
const DASHBOARD = 'https://dashboard.aimarketingtechnology.com';

export default function SsoReturnPage() {
  const [dest, setDest] = useState<string | null>(null);

  useEffect(() => {
    const to = new URL(window.location.href).searchParams.get('return_to');
    const target = to && ALLOWED.some((re) => re.test(to)) ? to : DASHBOARD;
    setDest(target);
    window.location.replace(target);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white text-sm text-gray-500">
      Signing you in…
      {dest === null ? null : <span className="sr-only">{dest}</span>}
    </div>
  );
}
