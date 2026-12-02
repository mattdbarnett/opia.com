"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/** Inside the carousel, animations follow the active slide instead of scroll position. */
export const SlideActive = createContext<boolean | null>(null);

/** True once the element has scrolled into view (or its slide is active), after `delay` ms. */
export function useStarted<T extends Element>(delay: number) {
  const ref = useRef<T>(null);
  const slideActive = useContext(SlideActive);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(() => setStarted(true), delay);
    };
    if (slideActive === true) start();
    else if (slideActive === false) setStarted(false);
    else {
      const observer = new IntersectionObserver(([entry]) => {
        // Also start when already scrolled past, so content is never left hidden above the fold.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          observer.disconnect();
          start();
        }
      });
      if (ref.current) observer.observe(ref.current);
      return () => {
        observer.disconnect();
        clearTimeout(timer);
      };
    }
    return () => clearTimeout(timer);
  }, [slideActive, delay]);

  return [ref, started] as const;
}

type RevealProps = {
  as?: "div" | "span";
  /** Theme animation: bottom-t-top, zoom-in or alpha-anim. */
  effect: string;
  className?: string;
  delay?: number;
  children: ReactNode;
};

export function Reveal({ as: Tag = "div", effect, className = "", delay = 100, children }: RevealProps) {
  const [ref, started] = useStarted<HTMLDivElement>(delay);
  return (
    <Tag ref={ref} className={`${className} ${effect} animate_when_almost_visible ${started ? "start_animation" : ""}`}>
      {children}
    </Tag>
  );
}
