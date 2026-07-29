// Migrado 1:1 desde la sección #actividades de farmhouseco/index.html.

const ACTIVIDADES = [
  {
    icon: 'bi-signpost-split',
    title: 'Trekking',
    text: 'Recorre senderos de montaña entre paisajes andinos, quebradas y miradores naturales. Ideal para caminatas cortas en familia o rutas más largas para quienes buscan un reto mayor, siempre rodeado del silencio y la altura de la sierra limeña.',
  },
  {
    icon: 'bi-water',
    title: 'Río',
    text: 'El río de la zona es un punto de encuentro perfecto para refrescarte, sentarte a conversar o simplemente escuchar el agua correr entre las piedras — un descanso natural después de un día de caminata.',
  },
  {
    icon: 'bi-fire',
    title: 'Fogata',
    text: 'Al caer la noche, reúnete alrededor del fuego para conversar, compartir una buena comida y disfrutar del cielo estrellado, lejos de la contaminación lumínica de la ciudad.',
  },
  {
    icon: 'bi-moon-stars',
    title: 'Desconexión',
    text: 'Sin el ruido ni el ritmo acelerado de Lima, en FarmHouseCo el tiempo corre distinto: aire puro y mucho espacio para simplemente estar — leer, descansar o no hacer nada en absoluto.',
  },
];

export default function Actividades() {
  return (
    <section className="actividades texture-paper" id="actividades">
      <div className="container">
        <p className="section-eyebrow">Actividades</p>
        <h2 className="section-heading">Vive la experiencia Canta - Obrajillo</h2>
        <p className="section-lead">Todo lo que puedes disfrutar en la zona durante tu estadía.</p>

        <div className="actividades__grid">
          {ACTIVIDADES.map((a) => (
            <div className="actividad" key={a.title}>
              <span className="icon-badge">
                <i className={`bi ${a.icon}`} aria-hidden="true"></i>
              </span>
              <h3 className="actividad__title">{a.title}</h3>
              <p className="actividad__text">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
