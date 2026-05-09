import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

const SITE_URL = 'https://tristateslateandtile.com';
const SITE_TITLE = 'Tri-State Slate & Tile Roofing | Cleveland, OH Roofing Experts';
const SITE_DESCRIPTION =
  'Family-owned roofing repair specialists serving Cleveland and the Tri-State area. Fast repairs, leak resolution, all roof types. Call (937) 527-1907 for a free estimate.';

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'roofing Cleveland OH',
    'roof repair Cleveland',
    'slate tile roofing',
    'Tri-State roofing',
    'leak repair Cleveland',
    'family roofing contractor',
  ] as unknown as string,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Tri-State Slate & Tile Roofing',
    type: 'website',
    images: [{ url: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    name: 'Tri-State Slate & Tile Roofing',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: '+19375271907',
    email: 'info@tristateslateandtile.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cleveland',
      addressRegion: 'OH',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'State', name: 'Ohio' },
      { '@type': 'State', name: 'Pennsylvania' },
      { '@type': 'State', name: 'West Virginia' },
    ],
    openingHours: 'Mo-Fr 07:00-18:00',
    priceRange: '$$',
  };

  return (
    <html lang="en">
      <head>
        {/* Schema.org LocalBusiness structured data for Google SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
