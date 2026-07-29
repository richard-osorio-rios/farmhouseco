'use client';

// Migrado desde farmhouseco/reservar.html (formulario) +
// farmhouseco/js/reservar.js. Mismo comportamiento: `novalidate` +
// checkValidity()/reportValidity() manual, min de fechas dinámico,
// preselección de cabaña vía ?cabana=, y "envío" simulado (setTimeout)
// contra el mismo ReservasStore en localStorage que usa el panel admin.

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CABANAS } from '@/lib/cabanas';
import { crearReserva, CABANAS_LABEL } from '@/lib/reservasStore';

function hoyISO() {
  return new Date().toISOString().split('T')[0];
}

export default function ReservarForm() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const fechaLlegadaRef = useRef<HTMLInputElement>(null);
  const fechaSalidaRef = useRef<HTMLInputElement>(null);
  const cabanaRef = useRef<HTMLSelectElement>(null);

  const [feedback, setFeedback] = useState<{ message: string; error: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  // Ref, no state: es un valor de referencia para el min de los inputs de
  // fecha (equivalente al `const hoyISO = ...` de una sola vez del
  // original), no algo que deba disparar un re-render.
  const minDateRef = useRef('');

  useEffect(() => {
    const hoy = hoyISO();
    minDateRef.current = hoy;
    if (fechaLlegadaRef.current) fechaLlegadaRef.current.min = hoy;
    if (fechaSalidaRef.current) fechaSalidaRef.current.min = hoy;

    const cabanaParam = searchParams.get('cabana');
    const opcionValida = cabanaParam && CABANAS.some((c) => c.id === cabanaParam);
    if (opcionValida && cabanaRef.current) cabanaRef.current.value = cabanaParam as string;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFechaLlegadaChange = () => {
    const llegada = fechaLlegadaRef.current?.value || minDateRef.current;
    if (fechaSalidaRef.current) {
      fechaSalidaRef.current.min = llegada;
      if (fechaSalidaRef.current.value && fechaSalidaRef.current.value < llegada) {
        fechaSalidaRef.current.value = llegada;
      }
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    setSubmitting(true);
    setFeedback(null);

    setTimeout(() => {
      const reserva = crearReserva({
        nombre: data.nombre,
        telefono: data.telefono,
        correo: data.correo,
        cabana: data.cabana,
        fechaLlegada: data.fechaLlegada,
        fechaSalida: data.fechaSalida,
        huespedes: Number(data.huespedes) || 1,
        comentarios: data.comentarios || '',
      });

      setFeedback({
        message:
          `¡Listo, ${reserva.nombre}! Registramos tu solicitud para "${CABANAS_LABEL[reserva.cabana]}" ` +
          `del ${reserva.fechaLlegada} al ${reserva.fechaSalida}. Te contactaremos al ${reserva.telefono} para confirmar.`,
        error: false,
      });

      form.reset();
      const hoy = hoyISO();
      if (fechaLlegadaRef.current) fechaLlegadaRef.current.min = hoy;
      if (fechaSalidaRef.current) fechaSalidaRef.current.min = hoy;

      setSubmitting(false);
    }, 500);
  };

  return (
    <form id="formReservar" className="reservar-form" noValidate ref={formRef} onSubmit={handleSubmit}>
      <div className="reservar-form__row">
        <div className="reservar-form__field">
          <label className="form-label" htmlFor="nombre">
            Nombre completo
          </label>
          <input className="form-input" type="text" id="nombre" name="nombre" placeholder="Ej. María Gómez" required />
        </div>

        <div className="reservar-form__field">
          <label className="form-label" htmlFor="telefono">
            Teléfono / WhatsApp
          </label>
          <input
            className="form-input"
            type="tel"
            id="telefono"
            name="telefono"
            placeholder="Ej. 987 654 321"
            pattern="[0-9 +()-]{6,15}"
            required
          />
        </div>
      </div>

      <div className="reservar-form__field">
        <label className="form-label" htmlFor="correo">
          Correo electrónico
        </label>
        <input className="form-input" type="email" id="correo" name="correo" placeholder="tucorreo@ejemplo.com" required />
      </div>

      <div className="reservar-form__field">
        <label className="form-label" htmlFor="cabana">
          Cabaña
        </label>
        <select className="form-input" id="cabana" name="cabana" required ref={cabanaRef} defaultValue="">
          <option value="" disabled>
            Selecciona una cabaña
          </option>
          {CABANAS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="reservar-form__row">
        <div className="reservar-form__field">
          <label className="form-label" htmlFor="fechaLlegada">
            Fecha de llegada
          </label>
          <input
            className="form-input"
            type="date"
            id="fechaLlegada"
            name="fechaLlegada"
            required
            ref={fechaLlegadaRef}
            onChange={handleFechaLlegadaChange}
          />
        </div>

        <div className="reservar-form__field">
          <label className="form-label" htmlFor="fechaSalida">
            Fecha de salida
          </label>
          <input className="form-input" type="date" id="fechaSalida" name="fechaSalida" required ref={fechaSalidaRef} />
        </div>
      </div>

      <div className="reservar-form__field">
        <label className="form-label" htmlFor="huespedes">
          Número de huéspedes
        </label>
        <input className="form-input" type="number" id="huespedes" name="huespedes" min={1} max={20} defaultValue={2} required />
      </div>

      <div className="reservar-form__field">
        <label className="form-label" htmlFor="comentarios">
          Comentarios (opcional)
        </label>
        <textarea className="form-input" id="comentarios" name="comentarios" rows={3} placeholder="Cuéntanos algo más sobre tu visita"></textarea>
      </div>

      <button type="submit" className="btn btn--primary btn--lg reservar-form__submit" disabled={submitting}>
        <i className="bi bi-calendar-check" aria-hidden="true"></i> {submitting ? 'Enviando...' : 'Enviar solicitud de reserva'}
      </button>

      {feedback && (
        <p className={`form-feedback${feedback.error ? ' form-feedback--error' : ''}`} role="status">
          {feedback.message}
        </p>
      )}
    </form>
  );
}
