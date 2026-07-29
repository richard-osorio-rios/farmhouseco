// Migrado 1:1 desde la sección #contacto de farmhouseco/index.html.

import Link from 'next/link';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/site';

export default function Contacto() {
  return (
    <section className="contacto" id="contacto">
      <div className="container">
        <p className="section-eyebrow">Reservas</p>
        <h2 className="section-heading">Reserva tu próxima escapada</h2>
        <p className="contacto__lead">
          Completa el formulario de reserva y coordinamos contigo la fecha de tu estadía en FarmHouseCo. ¿Dudas
          rápidas antes de reservar? Escríbenos por WhatsApp.
        </p>

        <Link href="/reservar" className="btn btn--primary btn--lg">
          <i className="bi bi-calendar-check" aria-hidden="true"></i> Reservar ahora
        </Link>

        <div className="contacto__methods">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contacto__method">
            <i className="bi bi-whatsapp" aria-hidden="true"></i> {WHATSAPP_DISPLAY}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contacto__method">
            <i className="bi bi-instagram" aria-hidden="true"></i> {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
    </section>
  );
}
