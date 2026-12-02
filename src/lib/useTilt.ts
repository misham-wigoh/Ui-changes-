import { useEffect, useState, type PointerEvent } from "react";
import { useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/**
 * `useReducedMotion` that is `false` until mounted. The server can't know the preference, so a
 * value read during the first client render would not match the server HTML and React would
 * report a hydration mismatch for visitors who prefer reduced motion.
 */
export function usePrefersReducedMotion() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefers;
}

/**
 * Pointer-driven tilt for client components. Returns spring-smoothed rotateX/rotateY motion
 * values (±`range` degrees) and the handlers to spread on the element that should track the
 * pointer. Touch and reduced-motion users get no tilt.
 */
export function useTilt(range: number, spring = { stiffness: 150, damping: 18 }) {
  const reduce = usePrefersReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-range, range]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [range, -range]), spring);

  const handlers = {
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (reduce || e.pointerType === "touch") return;
      const r = e.currentTarget.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    },
    onPointerLeave: () => {
      mx.set(0);
      my.set(0);
    },
  };

  return { rotateX, rotateY, handlers, reduce };
}
