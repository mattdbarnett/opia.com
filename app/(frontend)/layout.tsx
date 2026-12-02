import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThirdPartyScripts } from "@/components/ThirdPartyScripts";

// Served from public/ unmodified: the theme CSS has legacy selectors that Next's CSS parser rejects.
// Order matters: same cascade as the original page, with our overrides last.
const stylesheets = ["css/style.css", "css/uncode-icons.css", "css/style-custom.css", "inline.css", "custom.css", "additional.css", "overrides.css"];

const title = "Sales Promotion Agency | Opia";
const description =
  "Opia, a leading sales promotion agency, offers strategic and tactical sales promotion solutions to boost sales, enhance brand loyalty, and drive long-term customer retention.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["fr_FR", "it_IT", "en_US", "de_DE"],
    title,
    description,
    siteName: "Opia",
  },
  twitter: { card: "summary_large_image", site: "@weareopia" },
  icons: {
    icon: [
      { url: "/favicon/cropped-opia-fav-32x32.png", sizes: "32x32" },
      { url: "/favicon/cropped-opia-fav-192x192.png", sizes: "192x192" },
    ],
    apple: "/favicon/cropped-opia-fav-180x180.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className="no-touch">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Raleway:100,100italic,200,200italic,300,300italic,regular,italic,500,500italic,600,600italic,700,700italic,800,800italic,900,900italic&subset=latin-ext,latin"
        />
        {/* Freight Display Pro, from Opia's Adobe Fonts kit */}
        <link rel="stylesheet" href="https://use.typekit.net/xrc3wim.css" />
        {stylesheets.map((file) => (
          <link key={file} rel="stylesheet" href={`/theme/${file}`} />
        ))}
        <noscript>
          <style>{`.animate_when_almost_visible, .animate_inner_when_almost_visible, .animate_when_parent_almost_visible { opacity: 1 !important; }`}</style>
        </noscript>
      </head>
      <body
        className="home page-template-default page hormenu-position-left hmenu hmenu-position-right header-full-width main-center-align textual-accent-color mobile-parallax-not-allowed ilb-no-bounce unreg vc_responsive"
        data-border="0"
      >
        {children}
        <ThirdPartyScripts />
      </body>
    </html>
  );
}
