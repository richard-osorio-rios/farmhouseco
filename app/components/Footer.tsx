// Migrado 1:1 desde el <footer> de farmhouseco/index.html y reservar.html
// (ambos eran idénticos salvo por los hrefs de "Enlaces", que en
// reservar.html apuntaban de vuelta a la home).

import Link from 'next/link';
import { INSTAGRAM_URL, UBICACION, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/site';

type FooterProps = {
  variant?: 'home' | 'reservar';
};

const FOOTER_LINKS = [
  { label: 'Nosotros', hash: '#sobre' },
  { label: 'Cabañas', hash: '#cabanas' },
  { label: 'Actividades', hash: '#actividades' },
  { label: 'Experiencias', hash: '#galeria' },
];

export default function Footer({ variant = 'home' }: FooterProps) {
  const sectionPrefix = variant === 'home' ? '' : '/';

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <span className="footer__logo">FarmHouseCo</span>
          <p className="footer__text">
            Cabaña rural en Canta - Obrajillo, a 3 horas de Lima. Tu próxima
            experiencia en las montañas comienza aquí.
          </p>
          <div className="footer__socials">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="bi bi-instagram" aria-hidden="true"></i>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="bi bi-whatsapp" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <nav aria-label="Enlaces del sitio">
          <h3 className="footer__heading">Enlaces</h3>
          <ul className="footer__links">
            {FOOTER_LINKS.map((link) => (
              <li key={link.hash}>
                <Link href={`${sectionPrefix}${link.hash}`}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="footer__heading">Contacto</h3>
          <p className="footer__text">
            <i className="bi bi-geo-alt" aria-hidden="true"></i> {UBICACION}
            <br />
            <i className="bi bi-whatsapp" aria-hidden="true"></i> {WHATSAPP_DISPLAY}
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>Copyright &copy; 2026 FarmHouseCo. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
