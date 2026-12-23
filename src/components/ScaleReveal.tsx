"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Grows a media frame from an inset card to full width as it scrolls toward the viewport centre. */
export default function ScaleReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const inset = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}% round ${v * 1.4}px)`);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { scale, clipPath }} className="origin-center will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
