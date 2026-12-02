'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/**
 * Renders the marketing chrome (header/footer/widgets) on every page except the
 * Clerk auth routes, where we want a clean, standalone centered card that
 * mirrors the hosted Account Portal. The header/footer are passed in as props
 * (already rendered by the server layout) so this client component can stay
 * agnostic about whether they are server or client components.
 *
 * The regex matches `/sign-in`, `/sign-up` and any sub-route, and is
 * locale-prefix agnostic (`/en/sign-in` matches too) so SSR and client agree
 * regardless of the next-intl rewrite — no hydration mismatch.
 */
const AUTH_ROUTE = /(^|\/)(sign-in|sign-up|sso-return)(\/|$)/;

export default function SiteChrome({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname() || '';
  if (AUTH_ROUTE.test(pathname)) return <>{children}</>;

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
