"use client";

import { Fragment, useEffect, useState } from "react";
import { useStarted } from "./Reveal";

const CHAR_STAGGER = 20;
const CHAR_DURATION = 400;

type Props = {
  as?: "h1" | "h2";
  className?: string;
  text: string;
  italic?: boolean;
  raleway?: boolean;
  separator?: boolean;
};

/** Heading whose letters rise into place one after another. */
export function SplitHeading({ as: Tag = "h2", className, text, italic, raleway, separator }: Props) {
  const [ref, started] = useStarted<HTMLDivElement>(100);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!started) return setDone(false);
    const timer = setTimeout(() => setDone(true), text.length * CHAR_STAGGER + CHAR_DURATION);
    return () => clearTimeout(timer);
  }, [started, text]);

  let index = 0;
  const words = text.split(" ").map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span className="split-word">
        <span className="split-word-flow">
          <span className="split-word-inner">
            {[...word].map((char, c) => (
              <span
                key={c}
                className={`split-char animate_when_parent_almost_visible text-bottom-t-top ${started ? "start_animation" : ""}`}
                style={{
                  animationDelay: `${index++ * CHAR_STAGGER}ms`,
                  animationDuration: `${CHAR_DURATION}ms`,
                  animationFillMode: "both",
                }}
              >
                {char}
              </span>
            ))}
          </span>
        </span>
      </span>
    </Fragment>
  ));

  const inner = <span className="heading-text-inner">{raleway ? <span className="font-raceway">{words}</span> : words}</span>;

  return (
    <div
      ref={ref}
      className={`heading-text el-text single-curtain animate_inner_when_almost_visible el-text-split ${started ? "start_animation" : ""} ${done ? "already-animated" : ""}`}
    >
      <Tag className={className} aria-label={text}>
        {italic ? <i>{inner}</i> : inner}
      </Tag>
      {separator && <hr className="separator-break" />}
    </div>
  );
}
