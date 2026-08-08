import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/site';

// next/font auto-hospeda las fuentes: no hay petición a Google en tiempo de
// ejecución ni FOUT. Ambas son variables, así que se cargan sin `weight`
// fijo y conservan todo el rango que usa el sistema (400-700 / 300-700).
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
