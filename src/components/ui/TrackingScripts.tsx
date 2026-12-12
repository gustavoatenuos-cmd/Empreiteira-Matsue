"use client";

import Script from "next/script";
import { useEffect } from "react";
import { analyticsConfig, hasTracking, usesGtm } from "@/config/analytics";
import { toGoogleConsent } from "@/lib/consent";
import { useConsent } from "./ConsentBanner";

/**
 * Carrega GTM / GA4 / Google Ads / Meta Pixel somente após o consentimento.
 * Com GTM configurado, GA4, Ads e Pixel devem ser configurados dentro do GTM
 * (os IDs diretos são ignorados para não duplicar eventos).
 */
export function TrackingScripts() {
  const consent = useConsent();
  const { gtmId, ga4Id, googleAdsId, metaPixelId } = analyticsConfig;
  const granted = Boolean(consent && (consent.analytics || consent.marketing));

  useEffect(() => {
    if (!consent || typeof window.gtag !== "function") return;
    window.gtag("consent", "update", toGoogleConsent(consent));
    if (window.fbq) window.fbq("consent", consent.marketing ? "grant" : "revoke");
  }, [consent]);

  if (!hasTracking || !consent || !granted) return null;

  const googleConsent = JSON.stringify(toGoogleConsent(consent));
  const directGoogle = !usesGtm && Boolean(ga4Id || googleAdsId);
  const loadPixel = !usesGtm && Boolean(metaPixelId) && consent.marketing;

  return (
    <>
      <Script id="consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
gtag('consent','update',${googleConsent});`}
      </Script>

      {usesGtm ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : null}

      {directGoogle ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id || googleAdsId}`} strategy="afterInteractive" />
          <Script id="gtag-config" strategy="afterInteractive">
            {`gtag('js',new Date());${ga4Id ? `gtag('config','${ga4Id}');` : ""}${googleAdsId ? `gtag('config','${googleAdsId}');` : ""}`}
          </Script>
        </>
      ) : null}

      {loadPixel ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      ) : null}
    </>
  );
}
