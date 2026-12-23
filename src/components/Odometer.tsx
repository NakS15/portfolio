"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const DIGITS = "0123456789".split("");

/**
 * Rolls each digit of a value like "2M+" or "85%" into place when it scrolls into view.
 * Without JS the strips sit on their final digit (see .odo-strip in globals.css).
 */
export default function Odometer({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (inView) setRun(true);
  }, [inView]);

  let digitIndex = 0;

  return (
    <span ref={ref} className={`odo inline-flex ${run ? "odo-run" : ""} ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex leading-none">
        {value.split("").map((ch, i) => {
          if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
          const delay = digitIndex++ * 90;
          return (
            <span key={i} className="inline-block h-[1em] overflow-hidden">
              <span
                className="odo-strip flex flex-col"
                style={{ "--digit": Number(ch), "--delay": `${delay}ms` } as React.CSSProperties}
              >
                {DIGITS.map((d) => (
                  <span key={d} className="block h-[1em]">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
