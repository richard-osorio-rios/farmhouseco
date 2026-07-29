import type { Metadata } from 'next';
import { Fraunces, Nunito_Sans } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/site';

// next/font — reemplaza los <link> a Google Fonts por CDN del proyecto
// original (Fraunces:opsz,wght@9..144,600;9..144,700;9..144,900 +
// Nunito+Sans:wght@400;600;700;800). Ambas son fuentes variables, así que
// se cargan sin `weight` fijo para conservar el mismo rango de pesos.
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-nunito-sans',
  display: 'swap',
});

// Metadata de la home (index.html). Las demás páginas (reservar, admin)
// exportan su propio `metadata` que sobreescribe title/description/robots.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'FarmHouseCo | Cabaña rural en Canta - Obrajillo, a 3 horas de Lima',
  description:
    'FarmHouseCo: alquiler de cabaña rural en Canta - Obrajillo, a solo 3 horas de Lima. Montaña, río y desconexión. Reserva por WhatsApp.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL + '/',
    title: 'FarmHouseCo | Cabaña rural en Canta - Obrajillo',
    description: 'Tu próxima experiencia en las montañas comienza aquí. Cabaña rural en Canta - Obrajillo, a 3 horas de Lima.',
    images: [`${SITE_URL}/img/hero/hero-01.jpg`],
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FarmHouseCo | Cabaña rural en Canta - Obrajillo',
    description: 'Tu próxima experiencia en las montañas comienza aquí. A 3 horas de Lima.',
    images: [`${SITE_URL}/img/hero/hero-01.jpg`],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8F%94%EF%B8%8F%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${nunitoSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
