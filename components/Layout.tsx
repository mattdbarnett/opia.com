import type { ReactNode } from "react";
import type { Media as MediaDoc } from "@/payload-types";
import { Img } from "./Img";

/* Thin wrappers for the Uncode theme's grid markup, so the theme CSS applies unchanged. */

export function Row({ id, bg = "", className, children }: { id?: string; bg?: string; className: string; children: ReactNode }) {
  return (
    <div id={id} className={`vc_row ${bg} row-container`}>
      <div className={`row loaded-split-word ${className} limit-width row-parent`}>
        <div className="wpb_row row-inner">{children}</div>
      </div>
    </div>
  );
}

export function InnerRow({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`vc_row ${className} row-internal row-container`}>
      <div className="row row-child">
        <div className="wpb_row row-inner">{children}</div>
      </div>
    </div>
  );
}

/** Contents of a column: the theme's uncol > uncoltable > uncell > uncont nesting. */
export function Cell({ className = "no-block-padding", minHeight, children }: { className?: string; minHeight?: number; children?: ReactNode }) {
  return (
    <div className="uncoltable" style={minHeight ? { minHeight } : undefined}>
      <div className={`uncell ${className}`}>
        <div className="uncont">{children}</div>
      </div>
    </div>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <div className="vc_custom_heading_wrap">
      {children}
      <div className="clear" />
    </div>
  );
}

export function Media({ value, maxWidth, align = "center" }: { value: number | MediaDoc | null | undefined; maxWidth: number | string; align?: string }) {
  return (
    <div className={`uncode-single-media text-${align}`}>
      <div className="single-wrapper" style={{ maxWidth }}>
        <div className="tmb tmb-light tmb-media-first tmb-media-last tmb-content-overlay tmb-no-bg">
          <div className="t-inside">
            <div className="t-entry-visual">
              <div className="t-entry-visual-tc">
                <div className="uncode-single-media-wrapper">
                  <Img value={value} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
