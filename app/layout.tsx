import './globals.css'
import { Outfit } from 'next/font/google'
import profData from '@/data/prof.json'
import Providers from '@/components/Providers'

const outfit = Outfit({ subsets: ['latin'] })

// Must match public/app-image.png: the platforms lay the preview out from these
// numbers before the image itself arrives
const ogImage = {
  url: profData.ogImage,
  width: 2016,
  height: 1176,
  alt: profData.ogImageAlt,
}

export const metadata = {
  metadataBase: new URL(profData.siteUrl),
  // Tab and search results, where the budget is generous
  title: profData.siteTitle,
  description: profData.description,
  keywords: profData.keywords,
  alternates: {
    canonical: profData.siteUrl,
  },
  // Shared links get their own, shorter wording: messaging apps cut the title
  // near 60 characters and the description near 110
  openGraph: {
    title: profData.ogTitle,
    description: profData.ogDescription,
    url: profData.siteUrl,
    siteName: profData.siteName,
    images: [ogImage],
    locale: 'fr_BE',
    alternateLocale: ['en_GB', 'nl_BE'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: profData.ogTitle,
    description: profData.ogDescription,
    images: [ogImage],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#059669',
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={outfit.className}>
        {/* Scroll reveal is applied by JS; without it the sections must stay visible */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: '.reveal{opacity:1 !important;transform:none !important}',
            }}
          />
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
