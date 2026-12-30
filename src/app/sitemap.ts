import type { MetadataRoute } from 'next';
import { TRAVEL_PACKAGES } from '@/data/travelData';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://travel-orpin-omega.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const destinationUrls: MetadataRoute.Sitemap = TRAVEL_PACKAGES.map((pkg) => ({
    url: `${SITE_URL}/destinations/${pkg.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...destinationUrls,
  ];
}
