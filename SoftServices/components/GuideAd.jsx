'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { publisher, blogSlot } from '@/lib/ads';

export default function GuideAd() {
  const requested = useRef(false);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!publisher || !blogSlot) return;
    const sync = () => setEnabled(window.pdfSolutionAdsConsent === true);
    sync();
    window.addEventListener('pdfsolution:ads-consent', sync);
    return () => window.removeEventListener('pdfsolution:ads-consent', sync);
  }, []);
  if (!enabled) return null;
  return (
    <aside className="mt-16 min-h-[280px] border-t pt-6 text-center text-xs">
      Advertisement
      <ins className="adsbygoogle block" data-ad-client={publisher} data-ad-slot={blogSlot}
        data-ad-format="auto" data-full-width-responsive="true" />
      <Script crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
        onReady={() => {
          if (requested.current || window.pdfSolutionAdsConsent !== true) return;
          requested.current = true;
          (window.adsbygoogle ||= []).push({});
        }} />
    </aside>
  );
}
