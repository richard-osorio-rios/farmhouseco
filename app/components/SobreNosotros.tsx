// Migrado 1:1 desde la sección #sobre de farmhouseco/index.html.

import Image from 'next/image';

export default function SobreNosotros() {
  return (
    <section className="sobre texture-paper" id="sobre">
      <div className="container sobre__grid">
        <div>
          <p className="section-eyebrow">Sobre nosotros</p>
          <h2 className="section-heading">Bienvenido a FarmHouseCo</h2>
          <p className="section-lead">
            FarmHouseCo es un refugio rural en Canta - Obrajillo, en la sierra de Lima, pensado para quienes buscan
            desconectar de la ciudad y reconectar con la naturaleza. Entre montañas, aire puro y el ritmo tranquilo
            del campo, te espera un espacio cálido para descansar de verdad.
          </p>

          <div className="sobre__info">
            <span className="sobre__info-item">
              <i className="bi bi-geo-alt" aria-hidden="true"></i> Canta - Obrajillo, Lima, Perú
            </span>
            <span className="sobre__info-item">
              <i className="bi bi-signpost-2" aria-hidden="true"></i> A 3 horas de Lima
            </span>
          </div>
        </div>

        <div className="card">
          <Image
            className="card__img"
            src="/img/cabanas/cabana-01.jpg"
            alt="Cabaña de FarmHouseCo entre montañas verdes"
            width={640}
            height={480}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
