import { RichText } from "@payloadcms/richtext-lexical/react";
import type {
  ApproachesBlock,
  ClientsBlock,
  ContactCtaBlock,
  FeatureGuideBlock,
  IntroBlock,
  LatestNewsBlock,
  SolutionsBlock,
  StatsBlock,
} from "@/payload-types";
import { formatDate, rows } from "@/lib/media";
import { Counter } from "../Counter";
import { Img } from "../Img";
import { Cell, Heading, InnerRow, Media, Row } from "../Layout";
import { Reveal } from "../Reveal";
import { SplitHeading } from "../SplitHeading";

const fullColumn = "wpb_column pos-top pos-center align_center column_parent col-lg-12 single-internal-gutter";
const childColumn = "wpb_column pos-top pos-center align_center column_child col-lg-4";
const outlineButton = "custom-link btn border-width-0 btn-default btn-outline btn-top-margin btn-icon-left";

const zoomDelay = (column: number) => 400 + column * 300;
const href = (link?: string | null) => link || undefined;

function SectionHeading({ text, accent }: { text: string; accent?: boolean }) {
  return (
    <Heading>
      <div className="heading-text el-text">
        <h2 className="h2">
          <span>{text}</span>
        </h2>
        <hr className={`separator-break ${accent ? "separator-accent" : ""}`} />
      </div>
    </Heading>
  );
}

export function Intro({ block }: { block: IntroBlock }) {
  return (
    <Row className="unequal col-no-gutter single-top-padding single-bottom-padding single-h-padding">
      <div className={fullColumn}>
        <div className="uncol style-light">
          <Cell className="single-block-padding style-color-xsdn-bg" minHeight={340}>
            <Reveal className="uncode_text_column text-lead" effect="bottom-t-top" delay={300}>
              <RichText data={block.body} disableContainer />
            </Reveal>
            <div className="empty-space empty-half">
              <span className="empty-space-inner" />
            </div>
            {block.buttons?.map((button) => (
              <Reveal key={button.id ?? button.label} as="span" className="btn-container btn-inline" effect="zoom-in" delay={400}>
                <a href={href(button.link)} className={outlineButton}>
                  {button.label}
                </a>
              </Reveal>
            ))}
          </Cell>
        </div>
      </div>
    </Row>
  );
}

export function FeatureGuide({ block }: { block: FeatureGuideBlock }) {
  return (
    <Row className="unequal col-no-gutter no-top-padding double-bottom-padding single-h-padding">
      <div className="wpb_column pos-top pos-center align_left column_parent col-lg-6 single-internal-gutter">
        <div className="uncol style-light">
          <Cell>
            <a className="single-media-link" href={href(block.buttonLink)}>
              <Media value={block.image} maxWidth="100%" align="left" />
            </a>
          </Cell>
        </div>
      </div>
      <div className="wpb_column pos-middle pos-center align_left column_parent col-lg-6 single-internal-gutter">
        <div className="uncol style-light">
          <Cell className="single-block-padding style-color-xsdn-bg" minHeight={340}>
            <Heading>
              <SplitHeading as="h1" className="h2 font-obs" text={block.heading} raleway />
            </Heading>
            <Reveal className="uncode_text_column text-lead" effect="bottom-t-top" delay={300}>
              <RichText data={block.body} disableContainer />
            </Reveal>
            <Reveal as="span" className="btn-container btn-inline" effect="zoom-in" delay={400}>
              <a href={href(block.buttonLink)} className="custom-link btn border-width-0 btn-accent btn-top-margin btn-icon-left">
                {block.buttonLabel}
              </a>
            </Reveal>
          </Cell>
        </div>
      </div>
    </Row>
  );
}

export function Stats({ block }: { block: StatsBlock }) {
  return (
    <Row bg="style-color-blue-bg" className="unequal col-no-gutter double-top-padding double-bottom-padding single-h-padding">
      <div className={`${fullColumn} z_index_10`}>
        <div className="uncol style-dark">
          <Cell minHeight={340}>
            <Heading>
              <SplitHeading className="h2 font-obs" text={block.heading} separator />
            </Heading>
            {block.body && (
              <Reveal className="uncode_text_column" effect="bottom-t-top" delay={200}>
                <RichText data={block.body} disableContainer />
              </Reveal>
            )}
            {rows(block.stats ?? []).map((row, r) => (
              <InnerRow key={r} className="counters">
                {row.map((stat, c) => (
                  <div key={stat.id ?? c} className={`${childColumn} ${c === 0 ? "no" : "single"}-internal-gutter`}>
                    <Reveal className="uncol style-dark" effect="zoom-in" delay={zoomDelay(c)}>
                      <Cell>
                        <Media value={stat.icon} maxWidth={200} />
                        <div className="uncode-wrapper uncode-counter">
                          <p className="font-raceway h1 font-weight-700">
                            {stat.prefix && <span className="counter-prefix">{stat.prefix}</span>}
                            <Counter value={stat.value} />
                            {stat.suffix && <span className="counter-suffix">{stat.suffix}</span>}
                          </p>
                          <hr className="separator-break separator-accent" />
                          <div className="counter-text">
                            <p>{stat.description}</p>
                          </div>
                        </div>
                      </Cell>
                    </Reveal>
                  </div>
                ))}
              </InnerRow>
            ))}
          </Cell>
        </div>
      </div>
    </Row>
  );
}

export function Clients({ block }: { block: ClientsBlock }) {
  return (
    <Row bg="style-color-xsdn-bg" className="unequal col-no-gutter double-top-padding double-bottom-padding double-h-padding">
      <div className={fullColumn}>
        <div className="uncol style-light">
          <Cell>
            <SectionHeading text={block.heading} accent />
            {block.intro && (
              <div className="uncode_text_column text-lead">
                <p>{block.intro}</p>
              </div>
            )}
            <InnerRow>
              <div className="wpb_column pos-top pos-center align_left column_child col-lg-12 single-internal-gutter">
                <div className="uncol style-light">
                  <Cell>
                    <div className="isotope-system">
                      <div className="isotope-wrapper half-gutter">
                        <div className="isotope-container isotope-layout style-masonry">
                          {block.logos?.map((logo, i) => (
                            <div
                              key={logo.id ?? i}
                              className="tmb tmb-iso-w3 tmb-iso-h4 tmb-light tmb-overlay-text-anim tmb-overlay-anim tmb-overlay-middle tmb-overlay-text-left tmb-desaturated tmb-image-color-anim tmb-image-anim tmb-media-first tmb-media-last tmb-content-overlay tmb-no-bg"
                            >
                              <Reveal className="t-inside" effect="alpha-anim" delay={300 * (i % 4)}>
                                <div className="t-entry-visual">
                                  <div className="t-entry-visual-tc">
                                    <div className="t-entry-visual-cont">
                                      <div className="dummy" style={{ paddingTop: "66.7%" }} />
                                      <span className="inactive-link pushed">
                                        <div className="t-entry-visual-overlay">
                                          <div className="t-entry-visual-overlay-in style-dark-bg" style={{ opacity: 0.5 }} />
                                        </div>
                                        <Img value={logo.logo} alt={logo.name} />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </Reveal>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Cell>
                </div>
              </div>
            </InnerRow>
          </Cell>
        </div>
      </div>
    </Row>
  );
}

export function Approaches({ block }: { block: ApproachesBlock }) {
  return (
    <Row bg="style-color-uydo-bg" className="unequal double-top-padding double-bottom-padding single-h-padding">
      {block.cards?.map((card, i) => (
        <div key={card.id ?? i} className="wpb_column pos-top pos-center align_center column_parent col-lg-4 single-internal-gutter">
          <Reveal className="uncol style-light" effect="bottom-t-top" delay={300 * ((i % 3) + 1)}>
            <Cell className="single-block-padding style-color-xsdn-bg">
              <Heading>
                <div className="heading-text el-text">
                  <h3 className="h3">
                    <span>{card.title}</span>
                  </h3>
                  <hr className="separator-break" />
                </div>
              </Heading>
              <div className="uncode_text_column">
                <p>{card.text}</p>
              </div>
              <span className="btn-container btn-inline">
                <a href={href(card.link)} className={outlineButton}>
                  {card.buttonLabel}
                </a>
              </span>
            </Cell>
          </Reveal>
        </div>
      ))}
    </Row>
  );
}

export function Solutions({ block }: { block: SolutionsBlock }) {
  return (
    <>
      <Row id="work" className="unequal col-no-gutter double-top-padding single-bottom-padding single-h-padding">
        <div className={fullColumn}>
          <div className="uncol style-light">
            <Cell minHeight={340}>
              <SectionHeading text={block.heading} accent />
              {block.body && (
                <div className="uncode_text_column">
                  <RichText data={block.body} disableContainer />
                </div>
              )}
            </Cell>
          </div>
        </div>
      </Row>
      <Row className="unequal no-top-padding single-bottom-padding single-h-padding">
        <div className={fullColumn}>
          <div className="uncol style-light">
            <Cell minHeight={340}>
              {rows(block.items ?? []).map((row, r) => (
                <InnerRow key={r}>
                  {row.map((item, c) => (
                    <div key={item.id ?? c} className={`${childColumn} single-internal-gutter`}>
                      <Reveal className="uncol style-light" effect="zoom-in" delay={zoomDelay(c)}>
                        <Cell>
                          <div className="icon-box icon-box-top icon-media-image">
                            <div className="icon-box-icon fa-container" style={{ width: 200 }}>
                              <a href={href(item.link)} title={item.title} className="text-default-color custom-link">
                                <Img value={item.icon} alt="" />
                              </a>
                            </div>
                            <div className="icon-box-content">
                              <div className="icon-box-heading icon-box-fa-1x">
                                <h2 className="h3">{item.title}</h2>
                              </div>
                              <p>{item.text}</p>
                              <p className="text-bold">
                                <a className="btn btn-link" href={href(item.link)} title={item.title}>
                                  {item.linkLabel}
                                </a>
                              </p>
                            </div>
                          </div>
                        </Cell>
                      </Reveal>
                    </div>
                  ))}
                </InnerRow>
              ))}
            </Cell>
          </div>
        </div>
      </Row>
    </>
  );
}

export function LatestNews({ block }: { block: LatestNewsBlock }) {
  return (
    <Row bg="style-color-rbgr-bg" className="unequal col-no-gutter double-top-padding double-bottom-padding double-h-padding">
      <div className={fullColumn}>
        <div className="uncol style-dark">
          <Cell>
            <SectionHeading text={block.heading} />
            <InnerRow>
              <div className="wpb_column pos-top pos-center align_left column_child col-lg-12 single-internal-gutter">
                <div className="uncol style-light">
                  <Cell>
                    <div className="isotope-system isotope-general-light">
                      <div className="isotope-wrapper single-gutter">
                        <div className="isotope-container isotope-layout style-masonry isotope-pagination articles">
                          {block.articles?.map((article, i) => (
                            <div
                              key={article.id ?? i}
                              className="tmb tmb-iso-w4 tmb-iso-h4 tmb-round img-round-xs tmb-light tmb-overlay-text-anim tmb-overlay-anim tmb-content-left tmb-image-anim tmb-img-ratio tmb-content-under tmb-media-first"
                            >
                              <div className="t-inside style-color-xsdn-bg">
                                <div className="t-entry-visual">
                                  <div className="t-entry-visual-tc">
                                    <div className="t-entry-visual-cont">
                                      <div className="dummy" style={{ paddingTop: "66.7%" }} />
                                      <a tabIndex={-1} href={href(article.link)} className="pushed" aria-hidden="true">
                                        <div className="t-entry-visual-overlay">
                                          <div className="t-entry-visual-overlay-in style-dark-bg" style={{ opacity: 0.5 }} />
                                        </div>
                                        <Img value={article.image} alt="" loading="lazy" />
                                      </a>
                                    </div>
                                  </div>
                                </div>
                                <div className="t-entry-text">
                                  <div className="t-entry-text-tc double-block-padding">
                                    <div className="t-entry">
                                      <p className="t-entry-meta">
                                        <span className="t-entry-date">{formatDate(article.date)}</span>
                                      </p>
                                      <h2 className="t-entry-title h3">
                                        <a href={href(article.link)}>{article.title}</a>
                                      </h2>
                                      <div className="t-entry-excerpt" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Cell>
                </div>
              </div>
            </InnerRow>
          </Cell>
        </div>
      </div>
    </Row>
  );
}

export function ContactCta({ block }: { block: ContactCtaBlock }) {
  return (
    <Row bg="style-color-blue-bg" className="unequal col-no-gutter double-top-padding double-bottom-padding penta-h-padding">
      <div className={fullColumn}>
        <Reveal className="uncol style-dark" effect="alpha-anim" delay={400}>
          <Cell>
            <Heading>
              <div className="heading-text el-text">
                <h2 className="h2 text-color-xsdn-color">
                  <span>{block.heading}</span>
                </h2>
              </div>
            </Heading>
            <div className="empty-space empty-half">
              <span className="empty-space-inner" />
            </div>
            <span className="btn-container btn-inline">
              <a href={href(block.buttonLink)} className={outlineButton}>
                {block.buttonLabel}
              </a>
            </span>
          </Cell>
        </Reveal>
      </div>
    </Row>
  );
}
