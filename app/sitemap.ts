import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { siteConfig } from '@/data/site';
import { artistas } from '@/data/artistas';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const artistasUrls = artistas.map((a) => ({
    url: `${base}/artistas/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/participacoes`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...artistasUrls,
  ];
}
