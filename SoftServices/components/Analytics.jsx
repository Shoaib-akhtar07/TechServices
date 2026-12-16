'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const configured = /^G-[A-Z0-9]+$/.test(id || '');
const preferenceKey = 'softservices-analytics';

export function trackToolEvent(event, slug) {
  if (!configured || window[`ga-disable-${id}`] !== false) return;
  window.gtag?.('event', event, { tool_slug: slug, send_to: id });
}

export default function Analytics() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  const initialized = useRef(false);
  const lastPage = useRef('');

  useEffect(() => {
    if (!configured) return;
    try {
      setAllowed(localStorage.getItem(preferenceKey) === 'yes');
    } catch {}
  }, []);

  useEffect(() => {
    if (!configured) return;
    window[`ga-disable-${id}`] = !allowed;
    if (!allowed) {
      lastPage.current = '';
      return;
    }
    if (!initialized.current) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', id, {
        send_page_view: false,
        page_location: location.origin,
        page_referrer: '',
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      initialized.current = true;
    }
    if (pathname === lastPage.current) return;
    const previousPage = lastPage.current;
    lastPage.current = '';
    if (!pathname || /^\/(?:admin|account|search|api|login|signup|uploads|pricing\/manual)(?:\/|$)/.test(pathname)) return;
    lastPage.current = pathname;
    let referrer = previousPage ? `${location.origin}${previousPage}` : '';
    if (!previousPage && document.referrer) referrer = new URL(document.referrer).origin;
    window.gtag('event', 'page_view', {
      page_location: `${location.origin}${pathname}`,
      page_referrer: referrer,
      send_to: id,
    });
  }, [allowed, pathname]);

  if (!configured) return null;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-4 text-center text-sm text-slate-600 dark:text-slate-400">
      <button
        type="button"
        className="underline"
        aria-pressed={allowed}
        onClick={() => {
          const next = !allowed;
          window[`ga-disable-${id}`] = !next;
          try {
            localStorage.setItem(preferenceKey, next ? 'yes' : 'no');
          } catch {}
          setAllowed(next);
        }}
      >
        {allowed ? 'Stop sharing usage analytics with Google' : 'Share usage analytics with Google'}
      </button>
      {allowed && <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />}
    </div>
  );
}
