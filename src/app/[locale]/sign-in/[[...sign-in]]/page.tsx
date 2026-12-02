import { SignIn } from '@clerk/nextjs';

// Primary-domain sign-in using Clerk's prebuilt <SignIn/>. clerk-js will not
// redirect the component to a cross-domain (satellite) URL — it validates the
// post-sign-in redirect against the primary's own origin. So when a satellite
// passes redirect_url, we send <SignIn/> to a SAME-DOMAIN bounce page
// (/sso-return), which performs the cross-domain redirect to the satellite
// itself (see sso-return/page.tsx). No cross-domain redirect ever reaches
// clerk-js, so nothing is rejected. Direct visits (no redirect_url) use the
// dashboard fallback.
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const raw = sp.redirect_url;
  const redirectUrl =
    typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : undefined;
  const forceRedirectUrl = redirectUrl
    ? `/sso-return?return_to=${encodeURIComponent(redirectUrl)}`
    : undefined;

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-12">
      <SignIn
        path="/sign-in"
        forceRedirectUrl={forceRedirectUrl}
        fallbackRedirectUrl="https://dashboard.aimarketingtechnology.com"
      />
    </div>
  );
}
