/**
 * The brand palette as CSS-variable references, for inline styles, gradients and SVG, where a
 * Tailwind utility cannot be used. The values live in globals.css (`@theme static`); in markup
 * use the matching utilities instead (bg-ink, text-aqua, from-tone-sky-from ...).
 */
export const palette = {
  ink: "var(--color-ink)",
  inkDeep: "var(--color-ink-deep)",
  inkNight: "var(--color-ink-night)",
  mist: "var(--color-mist)",
  aqua: "var(--color-aqua)",
  aquaSoft: "var(--color-aqua-soft)",
  // Glossy "marble" colours
  sky: "var(--color-marble-sky)",
  amber: "var(--color-marble-amber)",
  violet: "var(--color-marble-violet)",
  rose: "var(--color-marble-rose)",
  mint: "var(--color-marble-mint)",
} as const;

export type ToneName = "sky" | "blue" | "amber" | "violet" | "rose" | "teal";

/** A product / outcome tone: the strong colour and the two pastel stops of its stage. */
export const tone = (name: ToneName) => ({
  accent: `var(--color-tone-${name})`,
  stage: [`var(--color-tone-${name}-from)`, `var(--color-tone-${name}-to)`] as [string, string],
});

/** A see-through version of any colour, e.g. a soft background behind an icon in the same hue. */
export const tint = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;
