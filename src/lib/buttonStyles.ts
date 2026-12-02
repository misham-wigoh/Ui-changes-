/**
 * The site's call-to-action buttons, defined once. The home page hero and every services page use
 * these, so a button looks and behaves the same wherever it appears: 48px tall, 10px corners,
 * a soft lift on hover and a visible keyboard focus ring.
 *
 *   primary     dark navy fill, for the main action on a light surface
 *   secondary   white fill, for the second action on a light surface
 *   onDark      white fill, for the main action on a dark surface
 *   ghostOnDark outlined, for the second action on a dark surface
 *
 * Spread onto a <button> or a <Link>; add `className` overrides through `cn` (e.g. `w-full`).
 */
const base =
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] px-6 text-[16px] font-medium transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export const button = {
  primary: `${base} bg-ink text-white shadow-[0_16px_40px_rgba(7,20,46,0.12)] focus-visible:outline-ink`,
  secondary: `${base} bg-white text-ink shadow-[0_16px_40px_rgba(7,20,46,0.08)] ring-1 ring-ui-200 focus-visible:outline-ink`,
  onDark: `${base} bg-white text-ink shadow-[0_16px_40px_rgba(0,0,0,0.3)] focus-visible:outline-white`,
  ghostOnDark: `${base} border border-white/30 text-white hover:bg-white/10 focus-visible:outline-white`,
} as const;
