// sitemap.ts nativo — reemplaza el farmhouseco/sitemap.xml estático
// (mismas prioridades: 1.0 home, 0.9 reservar). /admin/* queda fuera por
// Disallow en robots.ts.

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/reservar`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];
}
