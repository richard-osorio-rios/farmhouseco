'use client';

// MODO PANTALLA (sin backend): migrado 1:1 desde
// farmhouseco/admin/js/login.js — el formulario solo navega al dashboard,
// no valida credenciales ni llama a ninguna API. Cuando se conecte un
// backend real, reemplazar esto por una llamada al endpoint de login.

import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push('/admin/dashboard');
  };

  return (
    <form id="formLogin" noValidate onSubmit={handleSubmit}>
      <div className="admin-auth__field">
        <label className="form-label" htmlFor="email">
          Correo electrónico
        </label>
        <input className="form-input" type="email" id="email" name="email" autoComplete="username" required />
      </div>

      <div className="admin-auth__field">
        <label className="form-label" htmlFor="password">
          Contraseña
        </label>
        <input className="form-input" type="password" id="password" name="password" autoComplete="current-password" required />
      </div>

      <button type="submit" className="btn btn--primary btn--lg admin-auth__submit">
        Ingresar
      </button>
    </form>
  );
}
