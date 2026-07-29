// Datos reales de contacto/identidad de FarmHouseCo, migrados tal cual desde
// el proyecto vanilla (index.html, reservar.html, llms.txt, robots.txt).
// Centralizados aquí para que metadata, JSON-LD, sitemap y componentes usen
// siempre el mismo valor.

// CONFIRMAR: "www.farmhouseco.pe" es un dominio de ejemplo, no confirmado
// (ya señalado así en farmhouseco/index.html). El proyecto original es
// inconsistente entre sus propios archivos: index.html usa
// "https://farmhouseco.pe/" (sin www) mientras que reservar.html, llms.txt
// y robots.txt usan "https://www.farmhouseco.pe/" (con www). Se elige aquí
// la variante con "www" por ser la mayoritaria y la que declara robots.txt
// como Sitemap. Reemplazar por el dominio real antes de publicar.
export const SITE_URL = 'https://www.farmhouseco.pe';

export const WHATSAPP_NUMBER = '51950757848';
export const WHATSAPP_DISPLAY = '950 757 848';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_URL = 'https://www.instagram.com/farmhouseco_/';
export const INSTAGRAM_HANDLE = '@farmhouseco_';
export const UBICACION = 'Canta - Obrajillo, Lima, Perú';
