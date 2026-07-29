'use client';

// Migrado desde farmhouseco/js/modules/HeroSlider.js. A diferencia del
// paquete declarativo `swiper/react` (que en SSR genera clases/atributos
// internos de Swiper que no coinciden con los que la librería calcula al
// inicializarse en el cliente, causando un mismatch de hidratación), aquí
// se usa la misma API imperativa que el proyecto vanilla original: el
// marcado (swiper-wrapper/swiper-slide) es HTML plano e idéntico en
// servidor y cliente, y Swiper solo lo mejora después de montar, dentro
// de un useEffect — igual que el original inicializaba Swiper después de
// DOMContentLoaded sobre HTML ya presente.
//
// Misma configuración que el original: rewind (no loop, por el mismo
// motivo ya documentado ahí: con effect:'fade' el modo loop rompe por el
// manejo de clones), fade con crossFade, autoplay de 6s, navegación,
// paginación, teclado, a11y y respeto a prefers-reduced-motion. Misma
// versión mayor (swiper@12 → swiper 12.2.0 instalado).

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Swiper from 'swiper';
import { A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination } from 'swiper/modules';

const HERO_SLIDES = [
  { src: '/img/hero/hero-01.jpg', alt: 'Cabaña de madera rodeada de montañas', priority: true },
  { src: '/img/hero/hero-02.jpg', alt: 'Montaña de colores en los Andes peruanos', priority: false },
  { src: '/img/hero/hero-03.jpg', alt: 'Río de montaña rodeado de bosque', priority: false },
  { src: '/img/hero/hero-04.jpg', alt: 'Laguna andina entre montañas con neblina', priority: false },
  { src: '/img/hero/hero-05.jpg', alt: 'Fogata encendida de noche en el bosque', priority: false },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const swiper = new Swiper(containerRef.current, {
      modules: [EffectFade, Autoplay, Navigation, Pagination, Keyboard, A11y],
      rewind: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: prefersReducedMotion ? 0 : 900,
      autoplay: prefersReducedMotion ? false : { delay: 6000, disableOnInteraction: false },
      navigation: { prevEl: '.hero-swiper__prev', nextEl: '.hero-swiper__next' },
      pagination: { el: '.hero-swiper__pagination', clickable: true },
      keyboard: { enabled: true },
      a11y: {
        prevSlideMessage: 'Diapositiva anterior',
        nextSlideMessage: 'Siguiente diapositiva',
        paginationBulletMessage: 'Ir a la diapositiva {{index}}',
      },
      grabCursor: true,
    });

    return () => swiper.destroy(true, true);
  }, []);

  return (
    <section className="hero" id="inicio">
      <h1 className="sr-visually-hidden">FarmHouseCo — Cabaña rural en Canta - Obrajillo</h1>

      <div className="swiper hero-swiper" ref={containerRef} role="region" aria-label="Imágenes de FarmHouseCo">
        <div className="swiper-wrapper">
          {HERO_SLIDES.map((slide) => (
            <div className="swiper-slide hero-slide" key={slide.src}>
              <Image
                className="hero-slide__img"
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={slide.priority}
                loading={slide.priority ? undefined : 'lazy'}
              />
              <div className="hero-slide__overlay"></div>
            </div>
          ))}
        </div>

        <button type="button" className="swiper-button-prev hero-swiper__prev" aria-label="Diapositiva anterior"></button>
        <button type="button" className="swiper-button-next hero-swiper__next" aria-label="Siguiente diapositiva"></button>
        <div className="swiper-pagination hero-swiper__pagination"></div>
      </div>

      <div className="hero__content">
        <p className="section-eyebrow hero__eyebrow">FarmHouseCo · Canta - Obrajillo</p>
        <h2 className="hero__title">Tu próxima experiencia en las montañas comienza aquí</h2>
        <p className="hero__lead">
          Desconecta en una cabaña rural rodeada de montaña, río y aire puro — a solo 3 horas de Lima.
        </p>
        <div className="hero__actions">
          <Link href="/reservar" className="btn btn--primary btn--lg">
            <i className="bi bi-calendar-check" aria-hidden="true"></i> Reservar ahora
          </Link>
          <Link href="#sobre" className="btn btn--outline-light btn--lg">
            Conoce FarmHouseCo
          </Link>
        </div>
      </div>
    </section>
  );
}
