import '@/app/globals.css'
import Script from 'next/script'
import { Metadata } from 'next'
import { Inter } from 'next/font/google'
import clsx from 'clsx'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const siteUrl = 'https://mindfultrading.co'
const siteName = 'MindfulTrading'
const defaultTitle = 'MindfulTrading — Journaling That Finally Sticks'
const defaultDescription =
  'MindfulTrading is the AI-powered trading journal that does the logging for you, gives one plain-English lesson after every session, and keeps you consistent with gentle weekly nudges.'
const ogImage = `${siteUrl}/images/og-mindfultrading.png`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`
  },
  description: defaultDescription,
  keywords: [
    'trading journal',
    'ai trading coach',
    'trading habit',
    'risk management',
    'options trading journal',
    'day trading planner',
    'swing trading review'
  ],
  applicationName: siteName,
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName,
    images: [{ url: ogImage, width: 1200, height: 630, alt: defaultTitle }]
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage]
  },
  alternates: {
    canonical: siteUrl
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  }
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteName,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: siteUrl,
  description: defaultDescription,
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/PreOrder',
    price: '0',
    priceCurrency: 'USD'
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-white">
      <body
        className={clsx(
          inter.variable,
          'font-sans text-slate-900 bg-slate-50',
          "[background:radial-gradient(circle_at_top_left,_rgba(99,102,241,0.12),_rgba(255,255,255,0)_45%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.12),_rgba(255,255,255,0)_40%)]"
        )}
      >
        <Script id="structured-data" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(structuredData)}
        </Script>
        {children}
      </body>
    </html>
  )
}

