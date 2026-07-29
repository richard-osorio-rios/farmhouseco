// Datos de las cabañas, migrados 1:1 desde
// farmhouseco/js/modules/CabinGallery.js. Se usan tanto para las tarjetas +
// modal de detalle de la home como para preseleccionar la cabaña en el
// formulario de reserva (?cabana=bosque).

export type CabinImage = {
  src: string;
  alt: string;
};

export type Cabana = {
  id: string;
  nombre: string;
  descripcion: string;
  imagenes: CabinImage[];
  experiencias: string[];
  cardImg: string;
  cardImgAlt: string;
  cardText: string;
  // Texto extendido solo para lectores de pantalla / SEO (sr-visually-hidden
  // en la tarjeta), migrado desde index.html.
  srDescripcion: string;
};

export const CABANAS: Cabana[] = [
  {
    id: 'bosque',
    nombre: 'Cabaña del Bosque',
    descripcion:
      'Ubicada entre árboles y con vista a las montañas de Canta - Obrajillo, ' +
      'la Cabaña del Bosque es ideal para quienes buscan silencio y contacto ' +
      'directo con la naturaleza. Su interior conserva la calidez de la ' +
      'madera en cada rincón, con grandes ventanales para disfrutar del ' +
      'paisaje desde la cama.',
    cardImg: '/img/cabanas/cabana-01.jpg',
    cardImgAlt: 'Cabaña rústica rodeada de montaña',
    cardText: 'Un espacio cálido de madera, rodeado de naturaleza y silencio.',
    srDescripcion:
      'Ubicada entre árboles y con vista a las montañas de Canta - Obrajillo, la Cabaña del Bosque es ideal ' +
      'para quienes buscan silencio y contacto directo con la naturaleza. Su interior conserva la calidez de ' +
      'la madera en cada rincón, con grandes ventanales para disfrutar del paisaje desde la cama. Incluye ' +
      'vista a las montañas desde la habitación principal, ambiente silencioso ideal para desconectar, y ' +
      'cercanía a senderos de trekking.',
    imagenes: [
      { src: '/img/cabanas/cabana-01.jpg', alt: 'Cabaña del Bosque, vista exterior entre montañas' },
      { src: '/img/cabanas/cabana-01-detalle-1.jpg', alt: 'Dormitorio con vista panorámica a la montaña' },
      { src: '/img/cabanas/cabana-01-detalle-2.jpg', alt: 'Paisaje de montaña alrededor de la cabaña' },
    ],
    experiencias: [
      'Vista a las montañas desde la habitación principal',
      'Ambiente silencioso, ideal para desconectar',
      'Cercanía a senderos de trekking',
    ],
  },
  {
    id: 'rustica',
    nombre: 'Cabaña Rústica',
    descripcion:
      'Madera, piedra y el paisaje de la sierra como vecino. La Cabaña ' +
      'Rústica conserva el carácter original del campo, con espacios ' +
      'cálidos de madera natural y pequeños detalles artesanales en cada ' +
      'ambiente.',
    cardImg: '/img/cabanas/cabana-02.jpg',
    cardImgAlt: 'Cabaña rústica en medio del bosque',
    cardText: 'Madera, piedra y el paisaje de la sierra como vecino.',
    srDescripcion:
      'Madera, piedra y el paisaje de la sierra como vecino. La Cabaña Rústica conserva el carácter original ' +
      'del campo, con espacios cálidos de madera natural y pequeños detalles artesanales en cada ambiente. ' +
      'Cuenta con espacios de madera con detalles artesanales, está rodeada de bosque y vegetación natural, ' +
      'y ofrece un ambiente tranquilo para desconectar en pareja o familia.',
    imagenes: [
      { src: '/img/cabanas/cabana-02.jpg', alt: 'Cabaña Rústica en medio del bosque' },
      { src: '/img/cabanas/cabana-02-detalle-1.jpg', alt: 'Detalle de puerta de madera artesanal' },
      { src: '/img/cabanas/cabana-02-detalle-2.jpg', alt: 'Dormitorio de madera con balcón al bosque' },
    ],
    experiencias: [
      'Espacios de madera con detalles artesanales',
      'Rodeada de bosque y vegetación natural',
      'Ambiente tranquilo para desconectar en pareja o familia',
    ],
  },
  {
    id: 'chimenea',
    nombre: 'Cabaña con Chimenea',
    descripcion:
      'Para las noches frías de la sierra, la Cabaña con Chimenea ofrece ' +
      'calidez junto al fuego. Perfecta para cerrar el día conversando ' +
      'frente a la chimenea después de una jornada de trekking o una tarde ' +
      'junto al río.',
    cardImg: '/img/cabanas/cabana-03.jpg',
    cardImgAlt: 'Interior cálido con chimenea encendida',
    cardText: 'Para las noches frías de la sierra, calidez junto al fuego.',
    srDescripcion:
      'Para las noches frías de la sierra, la Cabaña con Chimenea ofrece calidez junto al fuego. Perfecta ' +
      'para cerrar el día conversando frente a la chimenea después de una jornada de trekking o una tarde ' +
      'junto al río. Cuenta con chimenea propia para las noches frías, cercanía al río y zonas de fogata, y ' +
      'un ambiente acogedor para el after de tus caminatas.',
    imagenes: [
      { src: '/img/cabanas/cabana-03.jpg', alt: 'Interior cálido con chimenea encendida' },
      { src: '/img/galeria/galeria-07.jpg', alt: 'Fogata encendida de noche' },
      { src: '/img/galeria/galeria-05.jpg', alt: 'Río rodeado de bosque cerca de la cabaña' },
    ],
    experiencias: [
      'Chimenea propia para las noches frías',
      'Cercanía al río y zonas de fogata',
      'Ambiente acogedor para el after de tus caminatas',
    ],
  },
];

export const CABANAS_LABEL: Record<string, string> = {
  bosque: 'Cabaña del Bosque',
  rustica: 'Cabaña Rústica',
  chimenea: 'Cabaña con Chimenea',
};
