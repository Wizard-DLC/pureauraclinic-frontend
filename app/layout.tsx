import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pure Aura Clinic - Premium Beauty Treatments in Almere',
  description: 'Experience luxury beauty treatments at Pure Aura Clinic. Professional skincare, advanced treatments, and personalized care in Almere Centrum.',
  keywords: 'beauty clinic, skincare, facial treatments, Almere, anti-aging, hydrafacial, chemical peels',
  authors: [{ name: 'Pure Aura Clinic' }],
  openGraph: {
    title: 'Pure Aura Clinic - Premium Beauty Treatments',
    description: 'Experience luxury beauty treatments at Pure Aura Clinic in Almere Centrum',
    url: 'https://pureauraclinic.nl',
    siteName: 'Pure Aura Clinic',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pure Aura Clinic',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pure Aura Clinic - Premium Beauty Treatments',
    description: 'Experience luxury beauty treatments at Pure Aura Clinic in Almere Centrum',
    images: ['/og-image.jpg'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon and Icons */}
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/Logo-1.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme and Brand Colors */}
        <meta name="theme-color" content="#EC4899" />
        <meta name="msapplication-TileColor" content="#EC4899" />
      </head>
      <body className={inter.className}>
        <div id="__next">
          {children}
        </div>
      </body>
    </html>
  )
}