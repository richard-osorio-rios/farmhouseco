// Sección de experiencias en rejilla editorial de dos columnas.
// El id sigue siendo "galeria": lo referencian los enlaces de Header y Footer.
// Componente de servidor — no hay estado ni eventos, así que no lleva
// 'use client' y se renderiza en el servidor.

import Image from 'next/image';

type Experiencia = {
  src: string;
  alt: string;
  titulo: string;
  descripcion: string;
};

const EXPERIENCIAS: Experiencia[] = [
  {
    src: '/img/galeria/galeria-01.jpg',
    alt: 'Laguna andina entre montañas',
    titulo: 'Senderos de montaña',
    descripcion:
      'Rutas que atraviesan quebradas y miradores naturales, con caminatas cortas para hacer en familia y trayectos más largos para quienes buscan altura. Siempre con el silencio de la sierra limeña de fondo.',
  },
  {
    src: '/img/galeria/galeria-06.jpg',
    alt: 'Río de montaña con rocas',
    titulo: 'El río',
    descripcion:
      'El río de la zona marca el ritmo de la tarde: un sitio para refrescarse, sentarse a conversar o simplemente escuchar el agua correr entre las piedras después de una caminata.',
  },
  {
    src: '/img/galeria/galeria-07.jpg',
    alt: 'Fogata encendida de noche',
    titulo: 'Fogata bajo las estrellas',
    descripcion:
      'Al caer la noche el fuego se convierte en el punto de reunión. Lejos de la contaminación lumínica de Lima, el cielo estrellado se ve como pocas veces.',
  },
  {
    src: '/img/galeria/galeria-03.jpg',
    alt: 'Laguna con neblina en los Andes',
    titulo: 'Desconexión',
    descripcion:
      'Sin el ruido ni las prisas de la ciudad, aquí el tiempo corre distinto: aire puro y espacio de sobra para leer, descansar o no hacer nada en absoluto.',
  },
];

export default function Galeria() {
  return (
    <section className="experiences-section" id="galeria">
      <div className="container">
        <p className="section-eyebrow">Experiencias</p>
        <h2 className="section-heading">Un vistazo a FarmHouseCo</h2>
      </div>

      <div className="container experiences-container">
        {EXPERIENCIAS.map((exp) => (
          <article className="experience-card" key={exp.src}>
            <div className="experience-image">
              <Image src={exp.src} alt={exp.alt} width={800} height={450} loading="lazy" />
            </div>
            <div className="experience-content">
              <h3 className="experience-title">{exp.titulo}</h3>
              <p className="experience-location">Canta &middot; Obrajillo</p>
              <p className="experience-description">{exp.descripcion}</p>
              <a href="/reservar" className="experience-cta">
                Consultar
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
