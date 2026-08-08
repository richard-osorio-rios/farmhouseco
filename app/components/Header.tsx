'use client';

// Migrado desde farmhouseco/index.html (header) + farmhouseco/js/modules/Nav.js.
// `sectionPrefix` reusa el mismo header en la home (anclas directas, #sobre)
// y en /reservar (anclas hacia la home, /#sobre) — igual que el original
// alternaba entre "#sobre" (index.html) y "./index.html#sobre" (reservar.html).

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { WHATSAPP_URL } from '@/lib/site';

type HeaderProps = {
  variant?: 'home' | 'reservar';
};

const NAV_LINKS = [
  { label: 'Nosotros', hash: '#sobre' },
  { label: 'Cabañas', hash: '#cabanas' },
  { label: 'Actividades', hash: '#actividades' },
  { label: 'Experiencias', hash: '#galeria' },
  { label: 'Cómo llegar', hash: '#como-llegar' },
];

export default function Header({ variant = 'home' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sectionPrefix = variant === 'home' ? '' : '/';
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Filete inferior del header: solo cuando la página se ha despegado del
  // inicio. Sobre la foto del hero un borde recortaría la imagen.
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 8);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);

  return (
    <header
      className={`header${menuOpen ? ' header--menu-open' : ''}${scrolled ? ' header--scrolled' : ''}`}
      id="header"
    >
      <div className="container header__inner">
        <Link href="/" className="header__logo">
          FarmHouseCo
        </Link>

        <nav className="nav" id="nav">
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.hash}>
                <Link href={`${sectionPrefix}${link.hash}`} className="nav__link" onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/reservar"
                className="nav__link"
                aria-current={variant === 'reservar' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Reservar
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header__right">
          {variant === 'home' ? (
            <Link href="/reservar" className="btn btn--primary header__cta">
              <i className="bi bi-calendar-check" aria-hidden="true"></i> Reservar
            </Link>
          ) : (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp header__cta">
              <i className="bi bi-whatsapp" aria-hidden="true"></i> WhatsApp
            </a>
          )}
          <Link
            href="/admin/login"
            className="header__staff-login"
            aria-label="Acceso para personal"
            title="Acceso para personal"
          >
            <i className="bi bi-person-circle" aria-hidden="true"></i>
          </Link>
          <button
            ref={menuToggleRef}
            type="button"
            className="header__menu-toggle"
            id="menuToggle"
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen((abierto) => !abierto)}
          >
            <i className="bi bi-list" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="header__menu-close"
        id="menuClose"
        aria-label="Cerrar menú de navegación"
        onClick={closeMenu}
      >
        <i className="bi bi-x-lg" aria-hidden="true"></i>
      </button>
    </header>
  );
}
