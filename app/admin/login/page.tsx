// Migrado desde farmhouseco/admin/login.html. noindex/nofollow como en el
// original (panel interno).

import type { Metadata } from 'next';
import Link from 'next/link';
import LoginForm from './LoginForm';

export const metadata: Metadata = {
  title: 'Iniciar sesión | Panel FarmHouseCo',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="admin-auth">
      <div className="admin-auth__card">
        <Link href="/" className="admin-auth__logo">
          FarmHouseCo
        </Link>
        <p className="section-eyebrow">Panel interno</p>
        <h1 className="admin-auth__title">Iniciar sesión</h1>
        <p className="admin-auth__hint">Acceso exclusivo para personal de FarmHouseCo.</p>

        <LoginForm />

        <Link href="/" className="admin-auth__back">
          <i className="bi bi-arrow-left" aria-hidden="true"></i> Volver al sitio
        </Link>
      </div>
    </main>
  );
}
