'use client';

// Migrado desde la sección #cabanas de index.html + el modal de detalle
// (#cabinModalOverlay) + farmhouseco/js/modules/CabinGallery.js. Se
// mantiene el mismo comportamiento: abrir modal por cabaña, thumbs con
// estado activo, cierre con click en overlay/Escape/botón, bloqueo de
// scroll del body mientras está abierto, y link "Reservar esta cabaña"
// con ?cabana=<id>.

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CABANAS } from '@/lib/cabanas';

export default function Cabanas() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const cabana = CABANAS.find((c) => c.id === openId) ?? null;

  const abrirModal = (id: string) => {
    setOpenId(id);
    setActiveImage(0);
  };

  const cerrarModal = () => setOpenId(null);

  useEffect(() => {
    document.body.style.overflow = openId ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [openId]);

  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') cerrarModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [openId]);

  return (
    <section className="cabanas" id="cabanas">
      <div className="container">
        <p className="section-eyebrow">Alojamiento</p>
        <h2 className="section-heading">Nuestras cabañas</h2>
        <p className="section-lead">
          Espacios rústicos pensados para tu descanso.
          <span className="confirmar">
            <i className="bi bi-info-circle" aria-hidden="true"></i> CONFIRMAR: cantidad de cabañas, capacidad y tarifas
          </span>
        </p>

        <div className="cabanas__grid">
          {CABANAS.map((c) => (
            <article className="card" key={c.id}>
              <Image className="card__img" src={c.cardImg} alt={c.cardImgAlt} width={640} height={480} loading="lazy" />
              <div className="card__body">
                <h3 className="card__title">{c.nombre}</h3>
                <p className="card__text">{c.cardText}</p>
                <div className="sr-visually-hidden">{c.srDescripcion}</div>
                <div className="card__meta">
                  <span>
                    <i className="bi bi-people" aria-hidden="true"></i> <span className="confirmar">CONFIRMAR: capacidad</span>
                  </span>
                </div>
                <div className="card__meta">
                  <span>
                    <i className="bi bi-tag" aria-hidden="true"></i> <span className="confirmar">CONFIRMAR: tarifa</span>
                  </span>
                </div>
                <button type="button" className="btn btn--outline" onClick={() => abrirModal(c.id)}>
                  <i className="bi bi-images" aria-hidden="true"></i> Ver fotos y detalles
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={`modal-overlay${cabana ? '' : ' d-none'}`} onClick={(e) => e.target === e.currentTarget && cerrarModal()}>
        {cabana && (
          <div className="modal-cabin" role="dialog" aria-modal="true" aria-labelledby="cabinModalTitle">
            <button type="button" className="modal-cabin__close" aria-label="Cerrar" onClick={cerrarModal}>
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>

            <div className="modal-cabin__gallery">
              <Image
                className="modal-cabin__main-img"
                src={cabana.imagenes[activeImage].src}
                alt={cabana.imagenes[activeImage].alt}
                width={780}
                height={488}
              />
              <div className="modal-cabin__thumbs">
                {cabana.imagenes.map((imagen, index) => (
                  <button
                    key={imagen.src}
                    type="button"
                    className={`modal-cabin__thumb${index === activeImage ? ' modal-cabin__thumb--active' : ''}`}
                    aria-label={`Ver foto ${index + 1}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <Image src={imagen.src} alt="" width={72} height={54} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-cabin__body">
              <h3 className="modal-cabin__title" id="cabinModalTitle">
                {cabana.nombre}
              </h3>
              <p className="modal-cabin__desc">{cabana.descripcion}</p>

              <h4>Experiencias en este espacio</h4>
              <ul className="modal-cabin__experiencias">
                {cabana.experiencias.map((item) => (
                  <li key={item}>
                    <i className="bi bi-check-circle" aria-hidden="true"></i> {item}
                  </li>
                ))}
              </ul>

              <Link href={`/reservar?cabana=${encodeURIComponent(cabana.id)}`} className="btn btn--primary btn--lg">
                <i className="bi bi-calendar-check" aria-hidden="true"></i> Reservar esta cabaña
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
