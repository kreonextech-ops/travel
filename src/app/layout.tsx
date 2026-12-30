import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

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

export const viewport: Viewport = {
  colorScheme: 'light',
};

export const metadata: Metadata = {
  title: {
    default: 'Destination Packers — Hidden Offbeats of Darjeeling, Kalimpong, Sandakphu, Dooars, Sikkim & Meghalaya',
    template: '%s | Destination Packers',
  },
  description:
    'Explore hidden offbeat homestays, Sandakphu ridge treks, Sittong orange orchards, Kalimpong, Sikkim & Meghalaya with Destination Packers. Direct local rates from our Siliguri & Chopra basecamps.',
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
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <meta name="color-scheme" content="light only" />
      </head>
      <body className="bg-[#FFFBF4] text-[#14231C] antialiased selection:bg-amber-200 selection:text-[#14231C]">
        {children}
      </body>
    </html>
  );
}
