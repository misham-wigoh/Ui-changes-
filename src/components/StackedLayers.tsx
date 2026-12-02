"use client";

import { Children, createRef, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";

/**
 * Stacks its children as layers while scrolling. Each one pins near the top of the screen, the
 * next slides up over it, and the layer underneath shrinks and darkens a little as it is
 * covered, so the panels build up one on top of another.
 *
 * Large screens that allow motion only (see the `.stack-layer*` rules in globals.css);
 * elsewhere the children are just a normal vertical list.
 */

/** How far a covered layer shrinks, and how dark it ends up (1 = unchanged). */
const MIN_SCALE = 0.92;
const MIN_BRIGHTNESS = 0.5;

const Layer = ({
  wrapRef,
  nextRef,
  children,
}: {
  wrapRef: RefObject<HTMLDivElement | null>;
  nextRef: RefObject<HTMLDivElement | null> | null;
  children: ReactNode;
}) => {
  const innerRef = useRef<HTMLDivElement>(null);

  // 0 when the next layer's top reaches the bottom of the screen, 1 when it reaches the top.
  // The last layer has nothing covering it, so it just follows its own scroll and goes unused.
  const { scrollYProgress } = useScroll({
    target: nextRef ?? wrapRef,
    offset: ["start end", "start start"],
  });
  const covered = nextRef ? scrollYProgress : undefined;
  const scale = useTransform(scrollYProgress, [0, 1], [1, MIN_SCALE]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, MIN_BRIGHTNESS]);

  // The sticky offset depends on how tall the layer is (see globals.css).
  useEffect(() => {
    const inner = innerRef.current;
    const wrap = wrapRef.current;
    if (!inner || !wrap) return;
    const measure = () => wrap.style.setProperty("--layer-h", `${inner.offsetHeight}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [wrapRef]);

  const style = covered
    ? ({ "--layer-scale": scale, "--layer-brightness": brightness } as MotionStyle)
    : undefined;

  return (
    <div ref={wrapRef as RefObject<HTMLDivElement>} className="stack-layer">
      <motion.div ref={innerRef} className="stack-layer-inner" style={style}>
        {children}
      </motion.div>
    </div>
  );
};

const StackedLayers = ({ children }: { children: ReactNode }) => {
  const items = Children.toArray(children);
  const refs = useMemo(() => items.map(() => createRef<HTMLDivElement>()), [items.length]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {items.map((child, i) => (
        <Layer key={i} wrapRef={refs[i]} nextRef={i < items.length - 1 ? refs[i + 1] : null}>
          {child}
        </Layer>
      ))}
    </>
  );
};

export default StackedLayers;
