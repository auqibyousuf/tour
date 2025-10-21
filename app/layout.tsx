import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TourApp - Your Ultimate Travel Companion',
  description: 'Discover amazing destinations, book hotels, cabs, and create unforgettable travel experiences with our comprehensive travel platform.',
  keywords: 'travel, tourism, hotel booking, cab booking, travel packages, destinations, accessibility, WCAG 3.0',
  authors: [{ name: 'TourApp Team' }],
  robots: 'index, follow',
  openGraph: {
    title: 'TourApp - Your Ultimate Travel Companion',
    description: 'Discover amazing destinations, book hotels, cabs, and create unforgettable travel experiences.',
    type: 'website',
    locale: 'en_US',
    siteName: 'TourApp',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TourApp - Your Ultimate Travel Companion',
    description: 'Discover amazing destinations, book hotels, cabs, and create unforgettable travel experiences.',
  },
  alternates: {
    canonical: 'https://tourapp.com',
  },
  other: {
    'theme-color': '#3b82f6',
    'color-scheme': 'light dark',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
