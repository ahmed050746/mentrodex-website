import Script from "next/script";
import {
  META_PIXEL_ID,
  resolveMetaBrowserTestEventCode,
} from "@/lib/metaTracking";

export function MetaPixel() {
  if (!META_PIXEL_ID) return null;

  const testEventCode = resolveMetaBrowserTestEventCode();
  const pixelInit = testEventCode
    ? `fbq('init', '${META_PIXEL_ID}', {}, {testEventCode: '${testEventCode}'});`
    : `fbq('init', '${META_PIXEL_ID}');`;

  return (
    <>
      <Script id="meta-pixel-init" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('set', 'autoConfig', false, '${META_PIXEL_ID}');
          ${pixelInit}
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}