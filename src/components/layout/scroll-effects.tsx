"use client";

import {
  type MotionValue,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { type ReactNode, useEffect, useRef } from "react";

/**
 * Smooth Scroll Controller:
 * Gently dampens fast wheel impulses on desktop so the page glides
 * instead of jumping past scroll-driven animations.
 */
export function SmoothScrollController() {
  useEffect(() => {
    // Only intercept mouse-wheel on fine-pointer devices (keep native touch inertia on mobile)
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId: number | null = null;
    let isRunning = false;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isRunning = false;
        return;
      }
      // Smooth lerp factor (0.095 gives silky inertia and prevents hyper-fast jumps)
      currentY += diff * 0.095;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      // Allow pinch-zoom or scrollable inner containers
      if (e.ctrlKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-slot='sheet-content'], [data-slot='dialog-content']")) {
        return;
      }

      e.preventDefault();
      if (!isRunning) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      // Clamp maximum per-wheel impulse so fast flicks stay controlled
      const clampedDelta = Math.max(-140, Math.min(140, e.deltaY * 0.78));
      targetY = Math.max(0, Math.min(maxScroll(), targetY + clampedDelta));

      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!isRunning) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}

/** Thin red progress line pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  return (
    <>
      <SmoothScrollController />
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "#D71921",
          transformOrigin: "0% 50%",
          scaleX,
          zIndex: 60,
        }}
      />
    </>
  );
}

/** Fades, lifts and un-blurs content as it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Moves children at a different speed than the scroll for depth, smoothed with a spring. */
export function Parallax({
  children,
  distance = 60,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
  });
  const y: MotionValue<number> = useTransform(
    smooth,
    [0, 1],
    [distance, -distance],
  );
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
