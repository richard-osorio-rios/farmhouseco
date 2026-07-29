// Migrado desde farmhouseco/reservar.html. Metadata propia (title/description
// /canonical) sobreescribe la de la home vía la Metadata API.

import { Suspense } from 'react';
import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SkipLink from '../components/SkipLink';
import WhatsAppFloat from '../components/WhatsAppFloat';
import ReservarForm from './ReservarForm';
import { WHATSAPP_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Reservar | FarmHouseCo',
  description:
    'Reserva tu cabaña en FarmHouseCo, Canta - Obrajillo, a 3 horas de Lima. Completa el formulario y te contactaremos para confirmar tu estadía.',
  alternates: {
    canonical: '/reservar',
  },
};

export default function ReservarPage() {
  return (
    <>
      <SkipLink />
      <Header variant="reservar" />

      <main id="main-content">
        <section className="reservar-hero">
          <div className="container text-center">
            <p className="section-eyebrow">Reservas</p>
            <h1 className="section-heading">Reserva tu cabaña</h1>
            <p className="section-lead mx-auto">
              Completa el formulario y coordinamos contigo la fecha de tu estadía en FarmHouseCo. Todas las reservas
              quedan centralizadas aquí, sin necesidad de escribir por separado.
            </p>
          </div>
        </section>

        <section className="reservar-form-section">
          <div className="container reservar-form-section__grid">
            <Suspense>
              <ReservarForm />
            </Suspense>

            <aside className="reservar-aside">
              <div className="mapa__info-card">
                <span className="icon-badge">
                  <i className="bi bi-geo-alt" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Canta - Obrajillo, Lima</h3>
                  <p className="card__text">A 3 horas de Lima.</p>
                </div>
              </div>

              <div className="mapa__info-card">
                <span className="icon-badge">
                  <i className="bi bi-whatsapp" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>¿Dudas antes de reservar?</h3>
                  <p className="card__text">
                    Escríbenos por{' '}
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                    .
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer variant="reservar" />
      <WhatsAppFloat />
    </>
  );
}
