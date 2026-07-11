import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const siteUrl = 'https://mushfiq-muntasir.vercel.app'

export const metadata: Metadata = {verification: {
  google: "HHrsKYhcounK9S1Aw0oGSxBreB-RgshHrW7qtt32DBU",
},
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mushfiq Muntasir — Digital Marketer & Meta Ads Specialist',
    template: '%s | Mushfiq Muntasir',
  },
  description:
    'Mushfiq Muntasir helps businesses grow through high-converting Facebook Ads, Instagram Marketing, Google Ads, and data-driven digital strategies.',
  keywords: [
    'Digital Marketer',
    'Meta Ads Specialist',
    'Facebook Ads',
    'Instagram Marketing',
    'Google Ads',
    'SEO',
    'Social Media Strategist',
    'Mushfiq Muntasir',
  ],
  authors: [{ name: 'Mushfiq Muntasir' }],
  creator: 'Mushfiq Muntasir',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Mushfiq Muntasir — Digital Marketer & Meta Ads Specialist',
    description:
      'High-converting Facebook Ads, Instagram Marketing, Google Ads, and data-driven digital strategies that grow businesses.',
    siteName: 'Mushfiq Muntasir',
    images: [{ url: '/profile.png', width: 1200, height: 1200, alt: 'Mushfiq Muntasir' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mushfiq Muntasir — Digital Marketer & Meta Ads Specialist',
    description:
      'High-converting Facebook Ads, Instagram Marketing, Google Ads, and data-driven digital strategies.',
    images: ['/profile.png'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0A0A0A',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mushfiq Muntasir',
  jobTitle: 'Digital Marketer & Meta Ads Specialist',
  url: siteUrl,
  image: `${siteUrl}/profile.png`,
  sameAs: [
    'https://facebook.com',
    'https://linkedin.com',
  ],
  knowsAbout: [
    'Facebook Ads',
    'Instagram Marketing',
    'Google Ads',
    'SEO',
    'Content Marketing',
    'Social Media Management',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
