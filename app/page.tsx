// Home — migrada desde farmhouseco/index.html. SSG por defecto (no usa
// datos dinámicos ni por-request).

import SkipLink from './components/SkipLink';
import Header from './components/Header';
import Hero from './components/Hero';
import SobreNosotros from './components/SobreNosotros';
import Cabanas from './components/Cabanas';
import Actividades from './components/Actividades';
import Galeria from './components/Galeria';
import ComoLlegar from './components/ComoLlegar';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { getFaqJsonLd, getLodgingBusinessJsonLd, getWebSiteJsonLd } from '@/lib/jsonld';

// Los 3 bloques JSON-LD (LodgingBusiness, WebSite, FAQPage) viven solo en
// la home, igual que en index.html — reservar.html y el panel admin no
// tienen ninguno en el original.
export default function Home() {
  const lodgingJsonLd = getLodgingBusinessJsonLd();
  const websiteJsonLd = getWebSiteJsonLd();
  const faqJsonLd = getFaqJsonLd();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <SkipLink />
      <Header variant="home" />

      <main id="main-content">
        <Hero />
        <SobreNosotros />
        <Cabanas />
        <Actividades />
        <Galeria />
        <ComoLlegar />
        <Contacto />
      </main>

      <Footer variant="home" />
      <WhatsAppFloat />
    </>
  );
}
