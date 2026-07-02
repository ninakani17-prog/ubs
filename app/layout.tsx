import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })

const CANONICAL_LOGIN_URL = 'https://www.ubs-alight-worklife.com/'
const SITE_DOMAIN = 'www.ubs-alight-worklife.com'
const SITE_BRAND = 'UBS Alight WorkLife'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://www.ubs-alight-worklife.com'),
  title: {
    default: 'Log On | UBS Financial Services Inc. | Alight WorkLife',
    template: '%s | UBS Alight WorkLife',
  },
  description:
    `${SITE_BRAND} – ${SITE_DOMAIN}. Access your UBS Financial Services employee benefits and HR services in the United States. Sign in to manage benefits, view pay information, and access company resources. Official log on portal.`,
  authors: [{ name: 'Alight Solutions' }, { name: 'UBS Financial Services' }],
  creator: 'Alight Solutions',
  publisher: 'Alight Solutions',
  applicationName: SITE_BRAND,
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: `${SITE_BRAND} – Log On | UBS Financial Services Inc.`,
    description:
      `${SITE_BRAND} at ${SITE_DOMAIN}. Access UBS Financial Services employee benefits and HR services in the United States. Sign in to manage benefits and pay.`,
    siteName: SITE_BRAND,
    url: CANONICAL_LOGIN_URL,
    images: [
      {
        url: '/favicon-32x32.png',
        width: 32,
        height: 32,
        alt: `${SITE_BRAND} – Alight WorkLife`,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: `${SITE_BRAND} – Log On | UBS Financial Services Inc.`,
    description:
      `${SITE_BRAND} at ${SITE_DOMAIN}. Access UBS employee benefits and HR services. Sign in to manage benefits and pay.`,
    images: ['/favicon-32x32.png'],
  },
  icons: {
    icon: '/favicon-32x32.png',
    shortcut: '/favicon-32x32.png',
    apple: '/favicon-32x32.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#254650',
  category: 'Business',
  alternates: {
    canonical: CANONICAL_LOGIN_URL,
    languages: {
      'en-US': CANONICAL_LOGIN_URL,
    },
  },
  other: {
    'geo.region': 'US',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_BRAND,
  url: CANONICAL_LOGIN_URL,
  description: 'UBS Financial Services employee benefits and HR portal – Alight WorkLife. Log on to manage benefits, pay, and company resources.',
  publisher: {
    '@type': 'Organization',
    name: 'Alight Solutions',
  },
  inLanguage: 'en-US',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', url: CANONICAL_LOGIN_URL },
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-US">
      <body className={`${geist.className} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
