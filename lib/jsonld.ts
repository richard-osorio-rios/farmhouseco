// JSON-LD, migrado 1:1 desde los <script type="application/ld+json"> de
// farmhouseco/index.html: LodgingBusiness (con amenityFeature), WebSite y
// FAQPage — los tres bloques reales que tiene el proyecto original.

import { SITE_URL, WHATSAPP_NUMBER, INSTAGRAM_URL } from './site';

export function getLodgingBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: 'FarmHouseCo',
    description:
      'Alquiler de cabaña rural en Canta - Obrajillo, a 3 horas de Lima. Tu próxima experiencia en las montañas comienza aquí.',
    url: SITE_URL + '/',
    telephone: `+${WHATSAPP_NUMBER}`,
    sameAs: [INSTAGRAM_URL],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Canta - Obrajillo',
      addressRegion: 'Lima',
      addressCountry: 'PE',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Alquiler de cabaña rural' },
      { '@type': 'LocationFeatureSpecification', name: 'Entorno de montaña y naturaleza' },
    ],
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FarmHouseCo',
    url: SITE_URL + '/',
    inLanguage: 'es-PE',
  };
}

export function getFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Dónde está ubicado FarmHouseCo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'FarmHouseCo está ubicado en Canta - Obrajillo, Lima, Perú, a 3 horas de la ciudad de Lima.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cómo reservo una cabaña en FarmHouseCo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Las reservas se hacen a través del formulario de reserva en el sitio web de FarmHouseCo, o coordinando directamente por WhatsApp al +51 950 757 848.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cuánto tiempo toma llegar a FarmHouseCo desde Lima?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El trayecto desde Lima hasta Canta - Obrajillo toma aproximadamente 3 horas en auto.',
        },
      },
    ],
  };
}
