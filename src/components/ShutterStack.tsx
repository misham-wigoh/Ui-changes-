"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Scroll transition between two sections.
 *
 * The `from` section pins in place while the `to` section slides up over it. As it does:
 *  - `from` blurs a little more the further `to` has risen, and
 *  - a stack of solid horizontal bands (in the colour of `to`) closes over it from the bottom
 *    up, like a shutter, so `from` is sliced away rather than simply covered.
 *
 * The pinning, overlay and blur only run on large screens that allow motion (see the
 * `.shutter-*` rules in globals.css). Everywhere else the two sections just stack normally.
 *
 * How it is driven: browsers with CSS scroll-driven animations tie the bands' `transform` and
 * the blur to the scroll position in CSS, so they run on the compositor, in step with the scroll
 * itself, and cost the main thread nothing. Elsewhere a small script writes the same progress to
 * one CSS variable (`--shutter-p`) once per frame and the same rules read it.
 */

/** How much of the scroll range each band's close is staggered over (0 = all at once). */
const SPREAD = 0.45;
/** Target height of one band; the band count follows the viewport height. */
const BAND_PX = 90;
/** Same condition as the `.shutter-*` rules in globals.css. */
const ACTIVE = "(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)";

const ShutterStack = ({
  from,
  to,
  fromBg,
  bandColor,
}: {
  from: ReactNode;
  to: ReactNode;
  /** Background of the pinned section, used to fill the screen when it is shorter than it. */
  fromBg: string;
  /** Colour of the bands: the background of the incoming section. */
  bandColor: string;
}) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(10);

  useEffect(() => {
    const stack = stackRef.current;
    const pin = pinRef.current;
    const incoming = toRef.current;
    if (!stack || !pin || !incoming) return;

    const measure = () => {
      // The track needs to be as tall as the pinned section plus one screen of scroll.
      stack.style.setProperty("--shutter-from-h", `${pin.offsetHeight}px`);
      setCount(Math.max(6, Math.min(16, Math.round(window.innerHeight / BAND_PX))));
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(pin);
    window.addEventListener("resize", measure);

    // Without scroll-driven animations, feed the progress in by hand. 0 when the top of `to`
    // reaches the bottom of the screen, 1 when it reaches the top.
    const native =
      CSS.supports("animation-timeline: view()") && CSS.supports("timeline-scope: --shutter-progress");
    let raf = 0;
    let onScroll: (() => void) | undefined;
    if (!native) {
      const mql = window.matchMedia(ACTIVE);
      const update = () => {
        raf = 0;
        if (!mql.matches) return;
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh - incoming.getBoundingClientRect().top) / vh));
        stack.style.setProperty("--shutter-p", p.toFixed(4));
      };
      onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    }

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      if (onScroll) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={stackRef} className="shutter-stack">
      <div className="shutter-track">
        <div ref={pinRef} className="shutter-pin" style={{ backgroundColor: fromBg }}>
          <div className="shutter-from">{from}</div>

          <div className="shutter-overlay" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => {
              // Bottom bands start first, so the shutter closes upward, following the edge of `to`.
              const delay = (SPREAD * (count - 1 - i)) / Math.max(1, count - 1);
              return (
                <div
                  key={`${count}-${i}`}
                  className="shutter-band"
                  style={
                    {
                      top: `${(i / count) * 100}%`,
                      height: `calc(${100 / count}% + 0.5px)`,
                      backgroundColor: bandColor,
                      "--d": delay.toFixed(4),
                    } as CSSProperties
                  }
                />
              );
            })}
          </div>
        </div>
      </div>

      <div ref={toRef} className="shutter-incoming">
        {/* One screen tall at the top of `to`: its scroll timeline is the transition's progress */}
        <span className="shutter-sentinel" aria-hidden="true" />
        {to}
      </div>
    </div>
  );
};

export default ShutterStack;
