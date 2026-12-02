"use client";

import { useEffect } from "react";

/** Back-to-top button; the theme shows it while <body> has `window-scrolled`. */
export function ScrollTop() {
  useEffect(() => {
    const onScroll = () => {
      const { scrollY, innerHeight } = window;
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight;
      document.body.classList.toggle("window-scrolled", scrollY > innerHeight || atEnd);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="style-light footer-scroll-top">
      <a
        href="#"
        className="scroll-top"
        aria-label="Back to top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <i className="fa fa-angle-up fa-stack fa-rounded btn-default btn-hover-nobg" />
      </a>
    </div>
  );
}
