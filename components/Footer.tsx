import { Fragment } from "react";
import type { Footer as FooterData } from "@/payload-types";
import { Cell, Heading, Media, Row } from "./Layout";
import { Lines } from "./Lines";

const column = "wpb_column pos-top pos-center align_center column_parent col-lg-2 half-internal-gutter";

export function Footer({ footer }: { footer: FooterData }) {
  const certifications = footer.certifications ?? [];
  return (
    <footer id="colophon" className="site-footer">
      <Row bg="de-blue" className="col-one-gutter triple-top-padding no-bottom-padding single-h-padding">
        {footer.offices?.map((office) => (
          <div key={office.id ?? office.name} className={column}>
            <div className="uncol style-dark">
              <Cell>
                {office.hours && (
                  <div className="uncode_text_column">
                    <p>{office.hours}</p>
                  </div>
                )}
                <Heading>
                  <div className="heading-text el-text">
                    <h4 className="h3 text-color-xsdn-color">
                      <span>{office.name}</span>
                    </h4>
                  </div>
                </Heading>
                <div className="uncode_text_column">
                  {office.address && (
                    <p>
                      <Lines text={office.address} />
                    </p>
                  )}
                  <p>
                    <a href={`tel:${office.phoneNumber}`}>{office.phone}</a>
                  </p>
                </div>
              </Cell>
            </div>
          </div>
        ))}
        <div className={column}>
          <div className="uncol style-dark">
            <Cell>
              {footer.linkedin && (
                <div className="icon-box icon-box-top">
                  <div className="icon-box-icon fa-container social-footer" style={{ marginBottom: 0 }}>
                    <a href={footer.linkedin} target="_blank" rel="noopener" aria-label="Opia on LinkedIn" className="text-default-color custom-link">
                      <i className="fa fa-linkedin fa-2x fa-fw" />
                    </a>
                  </div>
                </div>
              )}
              {!!footer.legalLinks?.length && (
                <div className="uncode_text_column">
                  <p>
                    {footer.legalLinks.map((link, i) => (
                      <Fragment key={link.id ?? i}>
                        {i > 0 && <br />}
                        <a href={link.link || undefined}>{link.label}</a>
                      </Fragment>
                    ))}
                  </p>
                </div>
              )}
              {certifications.map((certification, i) => (
                <Fragment key={certification.id ?? i}>
                  <Media value={certification.image} maxWidth={100} />
                  <div className="uncode_text_column iso">
                    {certification.text && (
                      <p>
                        <Lines text={certification.text} />
                      </p>
                    )}
                    {i === certifications.length - 1 &&
                      footer.documents?.map((document) => (
                        <p key={document.id ?? document.label}>
                          <a href={document.link || undefined} {...(document.link && { target: "_blank", rel: "noopener" })}>
                            {document.label}
                          </a>
                        </p>
                      ))}
                  </div>
                </Fragment>
              ))}
              {footer.copyright && (
                <div className="uncode-vc-social">
                  <p>
                    {footer.copyright} <span style={{ whiteSpace: "nowrap" }}>All rights reserved</span>
                  </p>
                </div>
              )}
            </Cell>
          </div>
        </div>
        <div className="wpb_column pos-top pos-center align_left column_parent col-lg-2 single-internal-gutter">
          <div className="uncol style-light">
            <Cell />
          </div>
        </div>
      </Row>
    </footer>
  );
}
