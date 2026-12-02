"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { HeroSliderBlock } from "@/payload-types";
import { Cell, Heading } from "./Layout";
import { Reveal, SlideActive, useStarted } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

const AUTOPLAY = 5000;
const SPEED = 700;
const SWIPE_THRESHOLD = 50;

type Slide = HeroSliderBlock["slides"][number];

function FadeHeading({ text }: { text: string }) {
  const [ref, started] = useStarted<HTMLDivElement>(100);
  return (
    <div ref={ref} className={`heading-text el-text single-curtain animate_inner_when_almost_visible ${started ? "start_animation" : ""}`}>
      <h2>
        <strong>
          <span className="font-raceway">{text}</span>
        </strong>
      </h2>
    </div>
  );
}

function SlideView({ slide, image }: { slide: Slide; image: string }) {
  return (
    <div className="vc_row row-internal row-container">
      <div className="row-background background-element">
        <div className="background-wrapper">
          <div
            className="background-inner"
            style={{ backgroundImage: `url(${image})`, backgroundRepeat: "no-repeat", backgroundPosition: "center center", backgroundSize: "cover" }}
          />
          {slide.darkOverlay && <div className="block-bg-overlay style-color-jevc-bg" style={{ opacity: 0.5 }} />}
        </div>
      </div>
      <div className="row single-top-padding single-bottom-padding single-h-padding row-child limit-width loaded-split-word">
        <div className="wpb_row row-inner">
          <div className={`wpb_column pos-middle pos-center align_left column_child col-lg-8 ${slide.title ? "no" : "single"}-internal-gutter`}>
            <div className="uncol style-dark">
              <Cell>
                <Heading>
                  <FadeHeading text={slide.heading} />
                </Heading>
                {slide.title && (
                  <Heading>
                    <SplitHeading as="h1" className="font-freight fontsize-123170 font-obs" text={slide.title} italic />
                  </Heading>
                )}
                {slide.text && (
                  <Heading>
                    <Reveal className="heading-text el-text heading-bigtext" effect="bottom-t-top" delay={400}>
                      <h2 className="font-raceway bigtext">
                        <span>{slide.text}</span>
                      </h2>
                    </Reveal>
                  </Heading>
                )}
                <Reveal as="span" className="btn-container" effect="bottom-t-top">
                  <a
                    href={slide.buttonLink || undefined}
                    className="custom-link btn border-width-0 btn-color-red btn-icon-left"
                    {...(slide.buttonLink && slide.openInNewTab && { target: "_blank", rel: "noopener" })}
                  >
                    {slide.buttonLabel}
                  </a>
                </Reveal>
              </Cell>
            </div>
          </div>
          <div className="wpb_column pos-top pos-center align_left column_child col-lg-4 single-internal-gutter">
            <div className="uncol style-light">
              <Cell />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Makes the theme's div-based controls behave like buttons. */
const asButton = (label: string, onPress: () => void) => ({
  role: "button",
  tabIndex: 0,
  "aria-label": label,
  onClick: onPress,
  onKeyDown: (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    onPress();
  },
});

/** `asPageHeader` marks the carousel as the page's header, as when it is the first section. */
export function HeroSlider({ block, images, asPageHeader }: { block: HeroSliderBlock; images: string[]; asPageHeader?: boolean }) {
  const { slides } = block;
  const LAST = slides.length - 1;
  const [index, setIndex] = useState(0);
  // The slide whose content is animated in: follows `index` once the transition has finished.
  const [settled, setSettled] = useState(0);
  const [dragX, setDragX] = useState(0);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const go = (to: number) => setIndex(Math.max(0, Math.min(LAST, to)));

  useEffect(() => {
    const timer = setTimeout(() => setSettled(index), SPEED);
    return () => clearTimeout(timer);
  }, [index]);

  const dragging = dragX !== 0;
  useEffect(() => {
    // The carousel does not loop: autoplay stops on the last slide.
    if (index === LAST || dragging) return;
    const timer = setTimeout(() => setIndex(index + 1), AUTOPLAY + (index ? SPEED : 0));
    return () => clearTimeout(timer);
  }, [index, dragging]);

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    dragStart.current = e.clientX;
    dragged.current = false;
  };
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    if (!dragged.current && Math.abs(dx) < 5) return;
    if (!dragged.current) {
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  };
  const onPointerEnd = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    if (Math.abs(dragX) > SWIPE_THRESHOLD) go(index + (dragX < 0 ? 1 : -1));
    setDragX(0);
  };

  return (
    <div id={asPageHeader ? "page-header" : undefined} className="header-style-dark" data-imgready="true">
      <div className="header-wrapper header-uncode-block">
        <div className="vc_row row-container">
          <div className="row no-top-padding no-bottom-padding no-h-padding row-slider row-parent row-header">
            <div className="owl-carousel-wrapper">
              <div className="home-banner uncode-slider owl-carousel-container owl-dots-inside owl-dots-align-center slider-loaded">
                <div
                  className="owl-carousel owl-element owl-dots-inside owl-height-forced owl-loaded owl-drag showControls"
                  data-nav="true"
                  data-dots="true"
                  data-dotsmobile="true"
                >
                  <div className={`owl-prev ${index === 0 ? "disabled" : ""}`} {...asButton("Previous slide", () => go(index - 1))}>
                    <div className="owl-nav-container btn-default btn-hover-nobg">
                      <i className="fa fa-fw fa-angle-left" />
                    </div>
                  </div>
                  <div
                    className="owl-stage-outer"
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerEnd}
                    onPointerCancel={onPointerEnd}
                    onDragStart={(e) => e.preventDefault()}
                    onClickCapture={(e) => {
                      if (!dragged.current) return;
                      // A drag that ends over a link must not follow it.
                      e.preventDefault();
                      dragged.current = false;
                    }}
                  >
                    <div
                      className="owl-stage"
                      style={{
                        width: `${slides.length * 100}%`,
                        transform: `translate3d(calc(${(-index * 100) / slides.length}% + ${dragX}px), 0, 0)`,
                        transition: dragging ? "none" : `transform ${SPEED}ms`,
                      }}
                    >
                      {slides.map((slide, i) => (
                        <div
                          key={slide.id ?? i}
                          className={`owl-item ${i === index ? "active index-active" : ""}`}
                          style={{ width: `${100 / slides.length}%` }}
                          inert={i !== index}
                        >
                          <SlideActive.Provider value={i === settled}>
                            <SlideView slide={slide} image={images[i]} />
                          </SlideActive.Provider>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`owl-next ${index === LAST ? "disabled" : ""}`} {...asButton("Next slide", () => go(index + 1))}>
                    <div className="owl-nav-container btn-default btn-hover-nobg">
                      <i className="fa fa-fw fa-angle-right" />
                    </div>
                  </div>
                  <div className="owl-dots uncode_slider-dot_classes single-h-padding owl-dots-classes">
                    {slides.map((slide, i) => (
                      <div key={slide.id ?? i} className={`owl-dot ${i === index ? "active" : ""}`} {...asButton(`Go to slide ${i + 1}`, () => go(i))}>
                        <span />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
