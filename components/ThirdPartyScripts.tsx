import Script from "next/script";

/**
 * Analytics, cookie consent and marketing tags.
 * The original page's tags are off unless NEXT_PUBLIC_ENABLE_TRACKING=true, so local runs don't send data to
 * Opia's live accounts. Clarity is separate: it loads whenever NEXT_PUBLIC_CLARITY_PROJECT_ID is set.
 */
export function ThirdPartyScripts() {
  const trackingEnabled = process.env.NEXT_PUBLIC_ENABLE_TRACKING === "true";
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
  return (
    <>
      {trackingEnabled && (
        <>
          <Script id="consent-defaults" strategy="beforeInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag() { dataLayer.push(arguments); }
            gtag("consent", "default", {
              ad_storage: "denied", analytics_storage: "denied", functionality_storage: "denied",
              personalization_storage: "denied", security_storage: "granted", wait_for_update: 2000,
            });
            gtag("set", "ads_data_redaction", true);
            gtag("set", "url_passthrough", true);
            dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
            window._linkedin_data_partner_ids = ["4278002"];
            window._hsq = [["setContentType", "standard-page"]];
          `}</Script>
          <Script id="cookieyes" src="https://cdn-cookieyes.com/client_data/2a4b7d3d7592b9d6299a4e6d4658562e/script.js" strategy="beforeInteractive" />
          <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-KP9VTHX5" />
          <Script id="hs-script-loader" src="https://js.hs-scripts.com/5153250.js" />
          <Script src="https://snap.licdn.com/li.lms-analytics/insight.min.js" />
        </>
      )}
      {clarityId && (
        // Microsoft Clarity loader snippet
        <Script id="microsoft-clarity">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", ${JSON.stringify(clarityId)});
        `}</Script>
      )}
    </>
  );
}
