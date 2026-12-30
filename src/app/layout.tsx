import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { COMPANY_INFO } from '@/data/travelData';
import './globals.css';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://travel-orpin-omega.vercel.app';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Destination Packers — Hidden Offbeats of Darjeeling, Kalimpong, Sandakphu, Dooars, Sikkim & Meghalaya',
    template: '%s | Destination Packers',
  },
  description:
    'Explore hidden offbeat homestays, Sandakphu ridge treks, Sittong orange orchards, Kalimpong, Dooars, Sikkim & Meghalaya with Destination Packers. Direct local rates from our Siliguri basecamp.',
  keywords: [
    'Destination Packers',
    'Darjeeling offbeat homestays',
    'Sittong orange orchards',
    'Sandakphu Land Rover trek',
    'Kalimpong Charkhol Pabong',
    'Dooars Gorumara Jaldapara',
    'Gangtok Sikkim tours',
    'Majestic Meghalaya packages',
    'Siliguri travel agency',
    'Bijanbari Jogighat Lamahatta Risheerhat',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Destination Packers',
    title: 'Destination Packers — Hidden Offbeats of the Eastern Himalayas & Beyond',
    description:
      'Verified village homestays, Sandakphu ridge treks, Dooars safaris & soulful mountain journeys across Darjeeling, Kalimpong, Sikkim & Meghalaya.',
    images: [
      {
        url: '/images/places/place-11.jpg',
        width: 1200,
        height: 630,
        alt: 'Destination Packers — Kanchenjunga & Eastern Himalayas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Destination Packers — Hidden Offbeats of the Eastern Himalayas',
    description:
      'Verified village homestays, Sandakphu ridge treks, Dooars safaris & soulful mountain journeys.',
    images: ['/images/places/place-11.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/logo.png',
  },
  other: {
    'supported-color-schemes': 'light',
    'darkreader-lock': 'true',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: COMPANY_INFO.name,
    description: COMPANY_INFO.tagline,
    url: SITE_URL,
    telephone: COMPANY_INFO.phoneDisplay,
    email: COMPANY_INFO.email,
    image: `${SITE_URL}/images/places/place-11.jpg`,
    logo: `${SITE_URL}/images/logo.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shivmandir',
      addressLocality: 'Siliguri',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
    areaServed: COMPANY_INFO.regionsCovered,
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <meta name="color-scheme" content="light only" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FFFBF4] text-[#14231C] antialiased selection:bg-amber-200 selection:text-[#14231C]">
        {children}
      </body>
    </html>
  );
}
