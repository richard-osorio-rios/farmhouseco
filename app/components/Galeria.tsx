// Migrado 1:1 desde la sección #galeria de farmhouseco/index.html.

import Image from 'next/image';

const GALERIA = [
  { src: '/img/galeria/galeria-01.jpg', alt: 'Laguna andina entre montañas' },
  { src: '/img/galeria/galeria-02.jpg', alt: 'Cabaña de madera en la montaña' },
  { src: '/img/galeria/galeria-03.jpg', alt: 'Laguna con neblina en los Andes' },
  { src: '/img/galeria/galeria-04.jpg', alt: 'Montaña de colores en los Andes' },
  { src: '/img/galeria/galeria-05.jpg', alt: 'Río rodeado de bosque de pinos' },
  { src: '/img/galeria/galeria-06.jpg', alt: 'Río de montaña con rocas' },
  { src: '/img/galeria/galeria-07.jpg', alt: 'Fogata encendida de noche' },
  { src: '/img/galeria/galeria-08.jpg', alt: 'Cabaña rústica en valle verde con montañas nevadas' },
];

export default function Galeria() {
  return (
    <section className="galeria" id="galeria">
      <div className="container">
        <p className="section-eyebrow">Galería</p>
        <h2 className="section-heading">Un vistazo a FarmHouseCo</h2>

        <div className="galeria__grid">
          {GALERIA.map((img) => (
            <div className="galeria__item" key={img.src}>
              <Image className="galeria__img" src={img.src} alt={img.alt} width={480} height={480} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
