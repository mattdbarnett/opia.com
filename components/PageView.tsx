import type { Page } from "@/payload-types";
import { media } from "@/lib/media";
import { getGlobals } from "@/lib/payload";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSlider } from "./HeroSlider";
import { ScrollTop } from "./ScrollTop";
import { Approaches, Clients, ContactCta, FeatureGuide, Intro, LatestNews, Solutions, Stats } from "./blocks/Sections";

type Block = Page["layout"][number];

function Section({ block, asPageHeader }: { block: Block; asPageHeader?: boolean }) {
  switch (block.blockType) {
    case "heroSlider":
      return <HeroSlider block={block} images={block.slides.map((slide) => media(slide.background)?.src ?? "")} asPageHeader={asPageHeader} />;
    case "intro":
      return <Intro block={block} />;
    case "featureGuide":
      return <FeatureGuide block={block} />;
    case "stats":
      return <Stats block={block} />;
    case "clients":
      return <Clients block={block} />;
    case "approaches":
      return <Approaches block={block} />;
    case "solutions":
      return <Solutions block={block} />;
    case "latestNews":
      return <LatestNews block={block} />;
    case "contactCta":
      return <ContactCta block={block} />;
  }
}

/** Renders a page's sections inside the site header and footer. */
export async function PageView({ page }: { page: Page }) {
  const { header, footer } = await getGlobals();
  // A leading hero carousel sits above the article, as the page header.
  const [first, ...rest] = page.layout;
  const pageHeader = first?.blockType === "heroSlider" ? first : null;
  const sections = pageHeader ? rest : page.layout;

  return (
    <>
      <div className="box-wrapper">
        <div className="box-container">
          <Header
            logo={media(header.logo)?.src ?? ""}
            navItems={header.navItems ?? []}
            languages={(header.languages ?? []).map((language) => ({ label: language.label, link: language.link, flag: media(language.flag)?.src ?? "" }))}
          />
          <div className="main-wrapper">
            <div id="content" className="main-container">
              <div className="page-wrapper">
                <div className="sections-container">
                  {pageHeader && <Section block={pageHeader} asPageHeader />}
                  <article className="page-body style-light-bg page">
                    <div className="post-wrapper">
                      <div className="post-body">
                        <div className="post-content un-no-sidebar-layout">
                          {sections.map((block, i) => (
                            <Section key={block.id ?? i} block={block} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <Footer footer={footer} />
            </div>
          </div>
        </div>
      </div>
      <ScrollTop />
    </>
  );
}
