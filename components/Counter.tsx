"use client";

import { useEffect, useState } from "react";
import { useStarted } from "./Reveal";

const DURATION = 1500;

/** Counts up from zero the first time it scrolls into view. */
export function Counter({ value }: { value: string }) {
  const [ref, started] = useStarted<HTMLSpanElement>(0);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!started) return;
    const target = Number(value.replace(/,/g, ""));
    const format = (n: number) => (value.includes(",") ? n.toLocaleString("en-GB") : String(n));
    const from = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.max(0, Math.min((now - from) / DURATION, 1));
      setShown(format(Math.round(target * progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [started, value]);

  return (
    <span ref={ref} className={`counter ${started ? "started" : ""}`}>
      {shown}
    </span>
  );
}
