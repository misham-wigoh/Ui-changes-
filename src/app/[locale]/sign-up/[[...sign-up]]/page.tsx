import { SignUp } from '@clerk/nextjs';

// See sign-in/page.tsx. Same cross-domain workaround: route the post-sign-up
// redirect through the same-domain /sso-return bounce page, which then performs
// the cross-domain redirect to the satellite.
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
      <SignUp
        path="/sign-up"
        forceRedirectUrl={forceRedirectUrl}
        fallbackRedirectUrl="https://dashboard.aimarketingtechnology.com"
      />
    </div>
  );
}
