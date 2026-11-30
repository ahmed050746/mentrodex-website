import Script from "next/script";

/** Below-the-fold / full legacy rules — not needed for hero LCP on mobile. */
const DEFERRED_MOBILE_STYLES = [
  "/styles/design-system.css",
  "/styles/style.css",
  "/styles/mobile-bundle.css",
  "/styles/testimonial-player.css",
] as const;

const MOBILE_MQ = "(max-width: 899px)";

/**
 * Mobile home: inject heavy legacy CSS after first paint (desktop stays blocking via LegacyStyles).
 */
export function HomeDeferredStylesheets() {
  return (
    <>
      {DEFERRED_MOBILE_STYLES.map((href) => (
        <link
          key={`preload-${href}`}
          rel="preload"
          href={href}
          as="style"
          media={MOBILE_MQ}
        />
      ))}
      <noscript>
        {DEFERRED_MOBILE_STYLES.map((href) => (
          <link
            key={`noscript-${href}`}
            rel="stylesheet"
            href={href}
            media={MOBILE_MQ}
          />
        ))}
      </noscript>
      <Script
        id="home-deferred-mobile-styles"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(mq,urls){function load(){for(var i=0;i<urls.length;i++){var l=document.createElement("link");l.rel="stylesheet";l.href=urls[i];l.media=mq;document.head.appendChild(l);}}if("requestAnimationFrame"in window){requestAnimationFrame(function(){requestAnimationFrame(load);});}else{load();}})(${JSON.stringify(MOBILE_MQ)},${JSON.stringify([...DEFERRED_MOBILE_STYLES])});`,
        }}
      />
    </>
  );
}