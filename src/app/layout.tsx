import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'ASINOX | Excellence in Steel & Stainless Steel Fabrication',
  description: 'ASINOX specializes in premium stainless steel fabrication, black steel fabrication, industrial welding, and custom metal manufacturing. Custom metal solutions for industry, construction, and architecture.',
  keywords: ['stainless steel fabrication', 'black steel', 'industrial welding', 'metal structures', 'custom metal manufacturing', 'gates', 'railings', 'industrial equipment', 'metal construction'],
  authors: [{ name: 'ASINOX' }],
  creator: 'ASINOX',
  publisher: 'ASINOX',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://asinox.com',
    siteName: 'ASINOX',
    title: 'ASINOX | Excellence in Steel & Stainless Steel Fabrication',
    description: 'Custom Metal Solutions for Industry, Construction, and Architecture.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ASINOX Steel Fabrication',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ASINOX | Excellence in Steel & Stainless Steel Fabrication',
    description: 'Custom Metal Solutions for Industry, Construction, and Architecture.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ASINOX',
  description: 'Premium steel and stainless steel fabrication company',
  url: 'https://asinox.com',
  logo: 'https://asinox.com/logo.png',
  sameAs: [],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-XXX-XXX-XXXX',
    contactType: 'customer service',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
