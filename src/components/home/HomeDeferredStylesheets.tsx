import Script from "next/script";

/** Styles needed below the hero — load on mobile without blocking LCP paint. */
const DEFERRED_MOBILE_STYLES = [
  "/styles/style.css",
  "/styles/mobile-bundle.css",
  "/styles/testimonial-player.css",
] as const;

const MOBILE_MQ = "(max-width: 899px)";

/**
 * Home (mobile): defers ~190KB of legacy CSS until after first paint.
 * Desktop keeps blocking sheets via LegacyStyles.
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
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(mq,urls){for(var i=0;i<urls.length;i++){var l=document.createElement("link");l.rel="stylesheet";l.href=urls[i];l.media=mq;document.head.appendChild(l);}})(${JSON.stringify(MOBILE_MQ)},${JSON.stringify([...DEFERRED_MOBILE_STYLES])});`,
        }}
      />
    </>
  );
}