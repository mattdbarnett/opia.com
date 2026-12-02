/**
 * The original opia.com homepage content. Used by `npm run seed` (seed/index.ts) and by the
 * admin-only /api/seed endpoint, which seeds the deployed site using its own Blob token.
 */
import path from "path";
import type { Payload } from "payload";
import { p, richText, ul } from "./lexical";

// Resolved from the project root so it also works inside the bundled Next.js server (see next.config.ts).
const images = path.join(process.cwd(), "seed", "images");

/** Loads the homepage, header, footer and media. Does nothing if a homepage exists, unless `reset` is set. */
export async function seed(payload: Payload, { reset = false } = {}): Promise<string> {
  const existing = await payload.count({ collection: "pages", where: { slug: { equals: "home" } } });
  if (existing.totalDocs && !reset) return "A homepage already exists. Use reset to replace all pages and media.";
  if (reset) {
    await payload.delete({ collection: "pages", where: { id: { exists: true } } });
    await payload.delete({ collection: "media", where: { id: { exists: true } } });
  }

  const uploaded = new Map<string, number>();
  /** Uploads a file from seed/images once and returns its media id. */
  async function img(file: string, alt = "") {
    if (!uploaded.has(file)) {
      const doc = await payload.create({ collection: "media", data: { alt }, filePath: path.join(images, file) });
      uploaded.set(file, doc.id);
    }
    return uploaded.get(file)!;
  }

  // Header
  await payload.updateGlobal({
    slug: "header",
    data: {
      logo: await img("OPIA-logo-red.png", "Opia"),
      navItems: [
        {
          type: "mega",
          label: "Sales Promotion",
          columns: [
            {
              groups: [
                { label: "Build Trust", links: [{ label: "Buy & Try Promotions" }] },
                {
                  label: "Drive Sales",
                  links: [
                    { label: "Cashback Promotions" },
                    { label: "Trade-in Promotions" },
                    { label: "Trade-In-Program" },
                    { label: "Referral & Rewards Programs" },
                    { label: "Gift with Purchase" },
                  ],
                },
              ],
            },
            {
              groups: [
                { label: "Boost Brand Awareness", links: [{ label: "Reward Sourcing" }] },
                { label: "Increase Customer Loyaly", links: [{ label: "Instant Win" }] },
                { label: "Sales Promotion Management", links: [{ label: "Opia Cloud" }, { label: "End-to-end Sales Promotion Management" }] },
              ],
            },
            {
              groups: [
                {
                  label: "Learn About Sales Promotions",
                  links: [
                    { label: "Sales Promotion Services" },
                    { label: "Sales Promotion Guide" },
                    { label: "Sales Promotion Planning" },
                    { label: "Cashback Promotions Guide" },
                    { label: "Gift with Purchase (GWP) Guide" },
                    { label: "The Science of Sales Promotion" },
                  ],
                },
              ],
            },
          ],
        },
        { type: "dropdown", label: "BPO and Public Sector", children: [{ label: "BPO Services" }, { label: "Public Sector Services" }] },
        { type: "link", label: "Client Stories" },
        { type: "dropdown", label: "About Us", children: [{ label: "Insights" }, { label: "Careers" }] },
        { type: "link", label: "Contact Us" },
      ],
      languages: [
        { label: "English UK", flag: await img("en.svg", "English UK"), link: "/" },
        { label: "Français", flag: await img("fr.svg", "Français") },
        { label: "Italiano", flag: await img("it.svg", "Italiano") },
        { label: "English US", flag: await img("en-us.svg", "English US") },
        { label: "Deutsch", flag: await img("de.svg", "Deutsch") },
      ],
    },
  });

  // Footer
  await payload.updateGlobal({
    slug: "footer",
    data: {
      offices: [
        { name: "UK Office", address: "184 Shepherds Bush Road\nLondon\nW6 7NL", phone: "+44 (0) 333 888 4020", phoneNumber: "+4403338884020" },
        { name: "US Office", address: "2100 Westshore Drive\nAtlanta, Georgia\n30041, United States", phone: "+1 646 475 6456", phoneNumber: "+16464756456" },
        { name: "FR Office", phone: "+33 (0) 6 45 92 37 95", phoneNumber: "+33645923795" },
        { name: "DE Office", phone: "+49 171 6268088", phoneNumber: "+491716268088" },
      ].map((office) => ({ hours: "Mon-Fri 9am – 6pm", ...office })),
      linkedin: "https://www.linkedin.com/company/opia-ltd",
      legalLinks: [{ label: "Privacy Notice" }, { label: "Terms of use" }, { label: "Accessibility Statement" }],
      certifications: [
        { image: await img("Approachable_UKAS.webp", "UKAS"), text: "11286\nISO 9001, ISO 14001,\nISO 27001" },
        { image: await img("image.png", "ISO 22301"), text: "Certificate Number 27474\nISO 22301" },
      ],
      documents: [{ label: "Carbon Reduction Plan" }],
      copyright: "© 2026 Opia.",
    },
  });

  // Homepage
  const slides = [
    { image: "opia-20-website-carousel-banner-1440x375px.png", heading: "20 YEARS OF DELIVERING", title: "Exceptional Sales Promotions", buttonLabel: "Learn more" },
    {
      image: "11169-opia-fraud-cs-website-carousel-1440x375px-1.webp",
      heading: "Fraud Prevention ",
      text: "Opia is a creative sales promotion agency that creates, executes, and oversees innovative promotional campaigns for our clients, delivering maximum impact with minimal risk.",
      buttonLabel: "Learn more",
    },
    { image: "resource-1-carousel-banner-1.jpg", heading: "Unlock your FREE Sales Promotion Planning Guide", buttonLabel: "Download it here" },
    {
      image: "1440x375-website-carousel-1.webp",
      heading: "Try Tech with a ‘Human Touch’ to Transform your CX",
      text: "Revolutionise your Customer Experience by boosting satisfaction and loyalty – saving up to 40% on traditional customer and back-office operations.",
      buttonLabel: "FIND OUT MORE",
    },
    {
      image: "11165-bpo-opia-public-sector-website-carousel-image-1440x375px.webp",
      heading: "Drive Taxpayer Value - Bring Fraud Prevention & AI to Public Disbursement Schemes",
      buttonLabel: "FIND OUT MORE",
    },
    { image: "11393-digital-wallet-website-carousel-image.webp", darkOverlay: true, heading: "Your Digital Wallet Just Got Better", buttonLabel: "FIND OUT MORE" },
    {
      image: "dna-bg.webp",
      heading: "The Science of Sales Promotion",
      text: "Quota-beating strategies for selling electronics and white goods. Fill in the form to download your copy of our new report.",
      buttonLabel: "FIND OUT MORE",
    },
  ];

  const stats = [
    ["Claims-white.png", "", "8,000,000", "+", "We’ve handled over 8 million claims"],
    ["Globe-white.png", "", "40", "+", "Across 40+ countries"],
    ["Languages-White.png", "", "24", "+", "In 24+ languages"],
    ["Digital-promotion-sites-white.png", "", "45", "m+", "Our digital promotion sites have been viewed by over 45 million visitors"],
    ["Reward_White-uai-258x258-1.png", "£", "800", "m+", "Distributed over £800m of rewards via our sales promotions"],
    ["Clients-white.png", "", "150", "+", "For 150+ clients/ brands"],
    ["Sales-Promotion-white.png", "", "1800", "+", "Delivered over 1800 sales promotions"],
    ["Retail_resellers-white.png", "", "3500", "+", "Via 3500+ retailers and resellers"],
    ["RiskManaged_White-1.png", "", "38", "%", "Insured 38% of our campaigns"],
  ];

  const clients = [
    ["samsung.png", "Samsung"],
    ["dell-logo.jpg", "Dell"],
    ["microsoft.png", "Microsoft"],
    ["google.png", "Google"],
    ["Costco_300x200.png", "Costco"],
    ["hp.png", "HP"],
    ["unieuro-logo.jpg", "Unieuro"],
    ["lg.png", "LG"],
    ["asus-logo.jpg", "Asus"],
    ["intel.jpg", "Intel"],
    ["Lenovo_300x200.png", "Lenovo"],
  ];

  const solutions = [
    ["Cashback_Blue.png", "Cashback Promotions", "More cost-effective than traditional discounting strategies, cashback promotions increase the purchase incentive while giving greater control over the price position."],
    ["TradeIn_Blue.png", "Trade-In Promotions", "An innovative approach to trade-in promotions, where conditional cashbacks or gifts are offered alongside product upgrades to generate urgency and gain market share"],
    ["BuyAndTry_Blue.png", "Buy & Try Promotions", "Boost confidence in new product lines and remove barriers to purchase when extending a no-obligation trial period, using our Buy & Try sales promotion strategies."],
    ["Referral_Blue.png", "Referral & Rewards Programs", "Increase brand awareness and customer loyalty, while significantly driving up sales, with our innovative register and refer reward promotions."],
    ["GiftWithPurchase_Blue.png", "Gift with Purchase", "We use consumer insight to design gift promotions that increase the perceived value of your product and engage your most loyal and responsive customers."],
    ["Reward_Blue.png", "Instant Wins", "Instant win sales promotions create excitement around a product and are often highly visible, increasing the incentive to buy while maximising the impact of the offer on your sales uplift."],
  ];

  const articles = [
    ["11170-blog-21-cover-image-uai-1200x800.jpg", "2026-11-30", "Discounts vs Sales Promotions vs Offers: What Is the Difference?"],
    ["11170-blog-25-cover-image-uai-1200x800.jpg", "2026-11-30", "Instant Win Promotions Guide"],
    ["blog-37-us-0-cover-image-uai-1200x800.jpg", "2026-11-19", "Console Trade-In: The Launch-Window Upgrade"],
  ];

  await payload.create({
    collection: "pages",
    data: {
      title: "Home",
      slug: "home",
      meta: {
        title: "Sales Promotion Agency | Opia",
        description:
          "Opia, a leading sales promotion agency, offers strategic and tactical sales promotion solutions to boost sales, enhance brand loyalty, and drive long-term customer retention.",
      },
      layout: [
        {
          blockType: "heroSlider",
          slides: await Promise.all(slides.map(async ({ image, ...slide }) => ({ ...slide, background: await img(image) }))),
        },
        {
          blockType: "intro",
          body: richText(
            p(
              "Providing a smart alternative to costly price discounts, our innovative ",
              { bold: "sales promotions" },
              " deliver greater volume at a lower cost, while our lifecycle solutions harness the potential from your customer relationships to generate lifetime value.",
            ),
            p(
              "With twenty years’ experience in delivering sales promotions, we partner with world-leading brands to design creative sales promotion solutions that drive sales, increase brand loyalty and grow their market share.",
            ),
          ),
          buttons: [{ label: "Our Solutions" }, { label: "Get in touch" }],
        },
        {
          blockType: "featureGuide",
          image: await img("opia-cashback-website-800x800px.webp", "Cashback guide"),
          heading: "All you need to know, Cashback guide",
          body: richText(
            p("As cautious consumers create drops in sales, your brand needs to work harder to drive conversions."),
            p("Using our significant experience delivering these promotions, we’ve created an all-you-need-to-know Cashback guide."),
            ul(
              "How Cashback works",
              "What planning is required",
              "How to create compelling offers",
              "How to choose the right promotional channels",
              "How to measure success",
              "And much more!",
            ),
          ),
          buttonLabel: "Download Now",
        },
        {
          blockType: "stats",
          heading: "We’re trusted in providing the smart alternative in sales promotions",
          body: richText(
            p(
              "As your sales promotion partner, we use market insights to create high-impact sales campaigns that engage the market, increase sales and upsells, and gain a better share of the wallet.",
            ),
            p(
              "Supporting your long-term profitability, we design strategic lifecycle solutions that motivate brand loyalty and peer recommendation and accelerate early refresh and renewals, while still taking care of your margins.",
            ),
          ),
          stats: await Promise.all(
            stats.map(async ([icon, prefix, value, suffix, description]) => ({ icon: await img(icon), prefix, value, suffix, description })),
          ),
        },
        {
          blockType: "clients",
          heading: "Our Clients",
          intro:
            "Our clients are leaders in their field, and trust us to deliver unique and imaginative, global campaigns that showcase their brand while creating a sales uplift, extending their reach and strengthening their customer relationships.",
          logos: await Promise.all(clients.map(async ([file, name]) => ({ logo: await img(file, name), name }))),
        },
        {
          blockType: "approaches",
          cards: [
            {
              title: "Tactical Sales Promotions as alternatives to costly price drops",
              text: "Our cutting-edge sales promotions use proven redemption mechanics to remove purchase barriers and increase sales, attachment and upsell, without a costly impact on your bottom line.",
            },
            {
              title: "Strategic Solutions to drive lifetime value from your customers",
              text: "We use market insights and customer-driven solutions to deliver cost-effective sales promotions that accelerate product refresh, drive referral and reviews, and optimise your customer relationships for long-term brand loyalty.",
            },
            {
              title: "Managing promotional risk",
              text: "As your strategic promotional partners, we support you every step of the sales promotion process, including financial risks from over-redemption. We use our promotional experience and insurance partners to shoulder the risk, so your campaign costs are capped, and your profits locked in.",
            },
          ].map((card) => ({ ...card, buttonLabel: "Find out more" })),
        },
        {
          blockType: "solutions",
          heading: "A bespoke approach to your brand’s requirements",
          body: richText(
            p(
              "Whatever commercial goals your business has, Opia will tailor a promotional idea to be unique to your needs and innovative to drive action from your target market. By working closely with our clients, we design bespoke promotional solutions that offer the best value for you and your customers.",
            ),
            p("Discover more about how we can increase your sales revenue with our different types of disruptive promotion campaigns."),
          ),
          items: await Promise.all(solutions.map(async ([icon, title, text]) => ({ icon: await img(icon), title, text, linkLabel: "Click here" }))),
        },
        {
          blockType: "latestNews",
          heading: "Latest news and insights",
          articles: await Promise.all(articles.map(async ([image, date, title]) => ({ image: await img(image), date: `${date}T00:00:00.000Z`, title }))),
        },
        {
          blockType: "contactCta",
          heading: "Get in touch today to find out how we can build your customised campaign",
          buttonLabel: "Contact Us",
        },
      ],
    },
  });

  return `Seeded the homepage, header, footer and ${uploaded.size} media files.`;
}
