'use client'

import { useEffect } from 'react'
import Script from 'next/script'

type Gtag = (command: 'event', name: string, params: Record<string, string>) => void

/** Counts taps on WhatsApp, phone and email links as "contact_click" events. */
function trackContactClick(e: MouseEvent) {
  const href = (e.target as Element).closest?.('a')?.getAttribute('href') ?? ''
  const method = href.startsWith('https://wa.me/')
    ? 'whatsapp'
    : href.startsWith('tel:')
      ? 'phone'
      : href.startsWith('mailto:')
        ? 'email'
        : null
  if (!method) return
  const { gtag } = window as unknown as { gtag?: Gtag }
  gtag?.('event', 'contact_click', { method, page: window.location.pathname })
}

export default function GoogleAnalytics() {
  useEffect(() => {
    document.addEventListener('click', trackContactClick)
    return () => document.removeEventListener('click', trackContactClick)
  }, [])

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-VBLXLQJX8C"
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-VBLXLQJX8C');
        `}
      </Script>
    </>
  )
}