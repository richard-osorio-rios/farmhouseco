// Migrado 1:1 desde la sección #como-llegar de farmhouseco/index.html.

export default function ComoLlegar() {
  return (
    <section className="mapa texture-paper" id="como-llegar">
      <div className="container mapa__grid">
        <div>
          <p className="section-eyebrow">Cómo llegar</p>
          <h2 className="section-heading">Te esperamos en Canta - Obrajillo</h2>
          <p className="section-lead">
            Ubicados en Canta - Obrajillo, a 3 horas de Lima.
            <span className="confirmar">
              <i className="bi bi-info-circle" aria-hidden="true"></i> CONFIRMAR: dirección exacta / referencia de acceso
            </span>
          </p>

          <div className="mapa__info-card">
            <span className="icon-badge">
              <i className="bi bi-signpost-2" aria-hidden="true"></i>
            </span>
            <div>
              <h3>A 3 horas de Lima</h3>
              <p className="card__text">Ideal para una escapada de fin de semana.</p>
            </div>
          </div>
        </div>

        <iframe
          className="mapa__frame"
          src="https://www.google.com/maps?q=Canta+-+Obrajillo,+Lima,+Peru&output=embed"
          title="Ubicación de FarmHouseCo en Canta - Obrajillo"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}
