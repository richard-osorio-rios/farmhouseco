// Migrado desde farmhouseco/robots.txt a app/robots.ts (MetadataRoute.Robots),
// manteniendo exactamente los mismos user-agents y reglas ya definidas:
// bots de buscadores tradicionales + bots de IA de recuperación en
// vivo/citación (GEO/AEO) + bots de entrenamiento, todos con Allow: /,
// y Disallow: /admin/ solo para el user-agent comodín (igual que el
// original).

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const AI_BOTS = [
  'Googlebot',
  'Bingbot',
  // Bots de IA — recuperación en vivo / citación (GEO/AEO)
  'ChatGPT-User',
  'OAI-SearchBot',
  'Claude-Web',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  // Bots de IA — entrenamiento de modelos
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'CCBot',
  'Bytespider',
  'FacebookBot',
  'Meta-ExternalAgent',
  'Applebot-Extended',
  'cohere-ai',
  'Diffbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/admin/' },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
