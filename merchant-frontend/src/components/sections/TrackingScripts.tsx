interface TrackingConfig {
  facebookPixelId?: string;
  googleAnalyticsId?: string;
  googleTagManagerId?: string;
  lineTagId?: string;
}

interface Props {
  tracking?: TrackingConfig | null;
}

export function TrackingScripts({ tracking }: Props) {
  if (!tracking) return null;

  const { facebookPixelId, googleAnalyticsId, googleTagManagerId, lineTagId } = tracking;

  return (
    <>
      {/* Google Tag Manager — must be first */}
      {googleTagManagerId && (
        <>
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');`,
            }}
          />
        </>
      )}

      {/* Google Analytics GA4 — skip if GTM already handles it */}
      {googleAnalyticsId && !googleTagManagerId && (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`} />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${googleAnalyticsId}');`,
            }}
          />
        </>
      )}

      {/* Facebook Pixel */}
      {facebookPixelId && (
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${facebookPixelId}');fbq('track','PageView');`,
          }}
        />
      )}

      {/* LINE Tag */}
      {lineTagId && (
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(g,d,o){g._ltq=g._ltq||[];g._lt=g._lt||function(){g._ltq.push(arguments)};var h=location.protocol==='https:'?'https://d.line-scdn.net':'http://d.line-scdn.net';var s=d.createElement('script');s.async=1;s.src=o||h+'/n/line_tag/public/release/v1/lt.min.js';var t=d.getElementsByTagName('script')[0];t.parentNode.insertBefore(s,t)})(window,document);_lt('init',{customerType:'lap',tagId:'${lineTagId}'});_lt('send','pv',['${lineTagId}']);`,
          }}
        />
      )}
    </>
  );
}
