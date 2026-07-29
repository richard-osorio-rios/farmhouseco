'use client';

// Migrado desde farmhouseco/admin/dashboard.html +
// farmhouseco/admin/js/dashboard.js. Misma lógica: resumen (stats),
// filtros combinables, tabla paginada (8/página), atajos desde las
// tarjetas de resumen, modal de detalle con cambio de estado, y logout
// que redirige a /admin/login. Sigue leyendo/escribiendo el mismo
// "backend" simulado en localStorage (lib/reservasStore.ts) que usa
// /reservar.

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CABANAS } from '@/lib/cabanas';
import {
  actualizarEstadoReserva,
  buscarConflictoFechas,
  crearReserva,
  CABANAS_LABEL,
  obtenerReservas,
  type EstadoReserva,
  type Reserva,
} from '@/lib/reservasStore';

const ESTADO_LABEL: Record<EstadoReserva, string> = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  cancelada: 'Cancelada',
};

type Filtros = {
  estado: string;
  cabana: string;
  fechaDesde: string;
  fechaHasta: string;
};

const FILTROS_VACIOS: Filtros = { estado: '', cabana: '', fechaDesde: '', fechaHasta: '' };
const PAGE_SIZE = 8;

function fechaISO(date: Date) {
  return date.toISOString().split('T')[0];
}

function rangoSemanaActual() {
  const hoy = new Date();
  const diaSemana = hoy.getDay();
  const offsetLunes = diaSemana === 0 ? -6 : 1 - diaSemana;
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() + offsetLunes);
  const domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 6);
  return { desde: fechaISO(lunes), hasta: fechaISO(domingo) };
}

function iniciales(nombre: string) {
  return (
    (nombre || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((parte) => parte.charAt(0).toUpperCase())
      .join('') || '?'
  );
}

export default function DashboardClient() {
  const router = useRouter();
  const [reservas, setReservas] = useState<Reserva[] | null>(null);
  const [resumen, setResumen] = useState({ pendientes: 0, proximos: 0, confirmadasSemana: 0 });
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS);
  const [filtroActivo, setFiltroActivo] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [detalleId, setDetalleId] = useState<string | null>(null);
  const [modalEstado, setModalEstado] = useState<EstadoReserva>('pendiente');
  const [modalFeedback, setModalFeedback] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [confirmandoId, setConfirmandoId] = useState<string | null>(null);

  // El resumen depende de la hora actual (Date.now()), así que se calcula
  // aquí -junto con la lectura de localStorage- en vez de en un useMemo:
  // useMemo debe ser puro y Date.now() no lo es.
  const refrescar = () => {
    const lista = obtenerReservas();
    const hoy = fechaISO(new Date());
    const en7dias = fechaISO(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
    const { desde, hasta } = rangoSemanaActual();

    setReservas(lista);
    setResumen({
      pendientes: lista.filter((r) => r.estado === 'pendiente').length,
      proximos: lista.filter((r) => r.fechaLlegada >= hoy && r.fechaLlegada <= en7dias).length,
      confirmadasSemana: lista.filter((r) => r.estado === 'confirmada' && r.fechaLlegada >= desde && r.fechaLlegada <= hasta)
        .length,
    });
  };

  useEffect(() => {
    // La primera carga debe ocurrir en un efecto: obtenerReservas() lee
    // localStorage, que no existe durante el render en servidor. Hacerlo
    // aquí (en vez de en el cuerpo del componente) evita tanto un crash en
    // SSR como un mismatch de hidratación.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refrescar();
  }, []);

  const filtradas = useMemo(() => {
    const lista = reservas ?? [];
    return lista.filter((r) => {
      if (filtros.estado && r.estado !== filtros.estado) return false;
      if (filtros.cabana && r.cabana !== filtros.cabana) return false;
      if (filtros.fechaDesde && r.fechaLlegada < filtros.fechaDesde) return false;
      if (filtros.fechaHasta && r.fechaLlegada > filtros.fechaHasta) return false;
      return true;
    });
  }, [reservas, filtros]);

  const totalPages = Math.max(1, Math.ceil(filtradas.length / PAGE_SIZE));
  const paginaActual = Math.min(page, totalPages);
  const pagina = filtradas.slice((paginaActual - 1) * PAGE_SIZE, paginaActual * PAGE_SIZE);

  const aplicarFiltros = (nuevos: Filtros, filtro: string | null) => {
    setFiltros(nuevos);
    setFiltroActivo(filtro);
    setPage(1);
  };

  const handleFormFiltrosSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>;
    aplicarFiltros(
      {
        estado: data.estado || '',
        cabana: data.cabana || '',
        fechaDesde: data.fechaDesde || '',
        fechaHasta: data.fechaHasta || '',
      },
      null,
    );
  };

  const handleLimpiarFiltros = (event: React.MouseEvent<HTMLButtonElement>) => {
    (event.currentTarget.closest('form') as HTMLFormElement | null)?.reset();
    aplicarFiltros(FILTROS_VACIOS, null);
  };

  const handleStatClick = (filtro: 'pendientes' | 'proximos' | 'confirmadas-semana') => {
    const hoy = fechaISO(new Date());
    if (filtro === 'pendientes') {
      aplicarFiltros({ estado: 'pendiente', cabana: '', fechaDesde: '', fechaHasta: '' }, filtro);
    } else if (filtro === 'proximos') {
      const en7dias = fechaISO(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
      aplicarFiltros({ estado: '', cabana: '', fechaDesde: hoy, fechaHasta: en7dias }, filtro);
    } else {
      const { desde, hasta } = rangoSemanaActual();
      aplicarFiltros({ estado: 'confirmada', cabana: '', fechaDesde: desde, fechaHasta: hasta }, filtro);
    }
  };

  const handleConfirmar = (id: string) => {
    setConfirmandoId(id);
    setTimeout(() => {
      actualizarEstadoReserva(id, 'confirmada');
      refrescar();
      setConfirmandoId(null);
    }, 300);
  };

  const detalle = (reservas ?? []).find((r) => r.id === detalleId) ?? null;

  const abrirModal = (id: string) => {
    const reserva = (reservas ?? []).find((r) => r.id === id);
    if (!reserva) return;
    setDetalleId(id);
    setModalEstado(reserva.estado);
    setModalFeedback(false);
  };

  const cerrarModal = () => setDetalleId(null);

  useEffect(() => {
    if (!detalleId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') cerrarModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [detalleId]);

  const handleGuardarModal = () => {
    if (!detalleId) return;
    setGuardando(true);
    setModalFeedback(false);
    setTimeout(() => {
      actualizarEstadoReserva(detalleId, modalEstado);
      refrescar();
      setModalFeedback(true);
      setGuardando(false);
    }, 300);
  };

  // --- Registro manual (reservas coordinadas por WhatsApp / fuera de línea) ---
  // Funcionalidad nueva, no presente en el proyecto vanilla original: el
  // personal necesita poder registrar aquí mismo una reserva que un
  // huésped coordinó directamente por WhatsApp, para que todo quede
  // centralizado en un solo lugar (esta misma "base de datos" en
  // localStorage) y no se dupliquen reservas entre WhatsApp y la web.
  const [registroAbierto, setRegistroAbierto] = useState(false);
  const [registroGuardando, setRegistroGuardando] = useState(false);
  const [registroFeedback, setRegistroFeedback] = useState<{ message: string; error: boolean } | null>(null);
  const registroFormRef = useRef<HTMLFormElement>(null);

  const abrirRegistro = () => {
    setRegistroFeedback(null);
    setRegistroAbierto(true);
  };

  const cerrarRegistro = () => {
    setRegistroAbierto(false);
    setRegistroFeedback(null);
    registroFormRef.current?.reset();
  };

  useEffect(() => {
    if (!registroAbierto) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') cerrarRegistro();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [registroAbierto]);

  const handleRegistroSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    if (data.fechaSalida < data.fechaLlegada) {
      setRegistroFeedback({ message: 'La fecha de salida no puede ser anterior a la de llegada.', error: true });
      return;
    }

    const conflicto = buscarConflictoFechas(data.cabana, data.fechaLlegada, data.fechaSalida);
    if (conflicto) {
      setRegistroFeedback({
        message:
          `Ya hay una reserva registrada para "${CABANAS_LABEL[data.cabana] || data.cabana}" que se cruza con esas ` +
          `fechas: ${conflicto.nombre}, del ${conflicto.fechaLlegada} al ${conflicto.fechaSalida}. Ajusta las fechas o ` +
          `cancela la reserva existente antes de registrar esta.`,
        error: true,
      });
      return;
    }

    setRegistroGuardando(true);
    setRegistroFeedback(null);

    setTimeout(() => {
      crearReserva({
        nombre: data.nombre,
        telefono: data.telefono,
        correo: data.correo,
        cabana: data.cabana,
        fechaLlegada: data.fechaLlegada,
        fechaSalida: data.fechaSalida,
        huespedes: Number(data.huespedes) || 1,
        comentarios: data.comentarios || '',
        estado: data.estado as EstadoReserva,
      });

      refrescar();
      setRegistroFeedback({ message: 'Reserva registrada correctamente.', error: false });
      form.reset();
      setRegistroGuardando(false);
    }, 300);
  };

  if (reservas === null) return null;

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-header__brand">
          <strong>FarmHouseCo</strong>
          <span>Panel interno</span>
        </div>
        <div className="admin-header__right">
          <button type="button" className="btn btn--outline" onClick={() => router.push('/admin/login')}>
            <i className="bi bi-box-arrow-right" aria-hidden="true"></i> Cerrar sesión
          </button>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-main__intro admin-main__intro--con-accion">
          <div>
            <p className="section-eyebrow">Panel interno</p>
            <h1 className="section-heading">Reservas</h1>
          </div>
          <button type="button" className="btn btn--primary" onClick={abrirRegistro}>
            <i className="bi bi-plus-lg" aria-hidden="true"></i> Registrar reserva manualmente
          </button>
        </div>

        <div className="admin-stats">
          <button
            type="button"
            className={`admin-stat-card${filtroActivo === 'pendientes' ? ' admin-stat-card--active' : ''}`}
            title="Ver reservas pendientes"
            onClick={() => handleStatClick('pendientes')}
          >
            <div className="icon-badge">
              <i className="bi bi-hourglass-split" aria-hidden="true"></i>
            </div>
            <div>
              <span className="admin-stat-card__value">{resumen.pendientes}</span>
              <span className="admin-stat-card__label">Pendientes por confirmar</span>
            </div>
          </button>
          <button
            type="button"
            className={`admin-stat-card${filtroActivo === 'proximos' ? ' admin-stat-card--active' : ''}`}
            title="Ver check-ins de los próximos 7 días"
            onClick={() => handleStatClick('proximos')}
          >
            <div className="icon-badge">
              <i className="bi bi-calendar2-week" aria-hidden="true"></i>
            </div>
            <div>
              <span className="admin-stat-card__value">{resumen.proximos}</span>
              <span className="admin-stat-card__label">Check-ins próximos 7 días</span>
            </div>
          </button>
          <button
            type="button"
            className={`admin-stat-card${filtroActivo === 'confirmadas-semana' ? ' admin-stat-card--active' : ''}`}
            title="Ver confirmadas de esta semana"
            onClick={() => handleStatClick('confirmadas-semana')}
          >
            <div className="icon-badge">
              <i className="bi bi-check2-circle" aria-hidden="true"></i>
            </div>
            <div>
              <span className="admin-stat-card__value">{resumen.confirmadasSemana}</span>
              <span className="admin-stat-card__label">Confirmadas esta semana</span>
            </div>
          </button>
        </div>

        <form className="admin-filters" onSubmit={handleFormFiltrosSubmit}>
          <div>
            <label className="form-label" htmlFor="filtroEstado">
              Estado
            </label>
            <select className="form-input" id="filtroEstado" name="estado" defaultValue={filtros.estado}>
              <option value="">Todos</option>
              <option value="pendiente">Pendiente</option>
              <option value="confirmada">Confirmada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="filtroCabana">
              Cabaña
            </label>
            <select className="form-input" id="filtroCabana" name="cabana" defaultValue={filtros.cabana}>
              <option value="">Todas</option>
              <option value="bosque">Cabaña del Bosque</option>
              <option value="rustica">Cabaña Rústica</option>
              <option value="chimenea">Cabaña con Chimenea</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="filtroDesde">
              Llegada desde
            </label>
            <input className="form-input" type="date" id="filtroDesde" name="fechaDesde" defaultValue={filtros.fechaDesde} />
          </div>

          <div>
            <label className="form-label" htmlFor="filtroHasta">
              Llegada hasta
            </label>
            <input className="form-input" type="date" id="filtroHasta" name="fechaHasta" defaultValue={filtros.fechaHasta} />
          </div>

          <div className="admin-filters__actions">
            <button type="submit" className="btn btn--primary">
              Filtrar
            </button>
            <button type="button" className="btn btn--outline" onClick={handleLimpiarFiltros}>
              Limpiar
            </button>
          </div>
        </form>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Huésped</th>
                <th>Cabaña</th>
                <th>Llegada</th>
                <th>Salida</th>
                <th>Huéspedes</th>
                <th>Estado</th>
                <th className="admin-table__col-acciones">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pagina.map((reserva) => (
                <tr key={reserva.id}>
                  <td data-label="Huésped">
                    <div className="admin-table__guest">
                      <span className="admin-avatar">{iniciales(reserva.nombre)}</span>
                      <span>{reserva.nombre}</span>
                    </div>
                  </td>
                  <td data-label="Cabaña">{CABANAS_LABEL[reserva.cabana] || reserva.cabana}</td>
                  <td data-label="Llegada">{reserva.fechaLlegada}</td>
                  <td data-label="Salida">{reserva.fechaSalida}</td>
                  <td data-label="Huéspedes">{reserva.huespedes}</td>
                  <td data-label="Estado">
                    <span className={`admin-badge admin-badge--${reserva.estado}`}>{ESTADO_LABEL[reserva.estado]}</span>
                  </td>
                  <td data-label="Acciones">
                    <div className="admin-table__acciones-cell">
                      {reserva.estado === 'pendiente' && (
                        <button
                          type="button"
                          className="admin-btn-sm admin-btn-sm--primary"
                          disabled={confirmandoId === reserva.id}
                          onClick={() => handleConfirmar(reserva.id)}
                        >
                          <i className="bi bi-check2" aria-hidden="true"></i>{' '}
                          {confirmandoId === reserva.id ? 'Confirmando...' : 'Confirmar'}
                        </button>
                      )}
                      <button type="button" className="admin-btn-sm" onClick={() => abrirModal(reserva.id)}>
                        <i className="bi bi-eye" aria-hidden="true"></i> Ver detalle
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {pagina.length === 0 && (
            <div className="admin-empty">
              <i className="bi bi-inbox" aria-hidden="true"></i>
              <p>No hay reservas que coincidan con los filtros seleccionados.</p>
            </div>
          )}
        </div>

        <div className="admin-pagination">
          {totalPages > 1 && (
            <>
              <button type="button" className="admin-btn-sm" disabled={paginaActual <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Anterior
              </button>
              <span>
                Página {paginaActual} de {totalPages}
              </span>
              <button
                type="button"
                className="admin-btn-sm"
                disabled={paginaActual >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Siguiente
              </button>
            </>
          )}
        </div>
      </main>

      <div className={`modal-overlay${detalle ? '' : ' d-none'}`} onClick={(e) => e.target === e.currentTarget && cerrarModal()}>
        {detalle && (
          <div className="modal-cabin admin-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitulo">
            <button type="button" className="modal-cabin__close" aria-label="Cerrar detalle" onClick={cerrarModal}>
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>

            <div className="modal-cabin__body">
              <h3 className="modal-cabin__title" id="modalTitulo">
                Detalle de la reserva
              </h3>

              <dl className="admin-modal__grid">
                <div>
                  <dt>Huésped</dt>
                  <dd>{detalle.nombre}</dd>
                </div>
                <div>
                  <dt>Teléfono</dt>
                  <dd>{detalle.telefono}</dd>
                </div>
                <div>
                  <dt>Correo</dt>
                  <dd>{detalle.correo}</dd>
                </div>
                <div>
                  <dt>Cabaña</dt>
                  <dd>{CABANAS_LABEL[detalle.cabana] || detalle.cabana}</dd>
                </div>
                <div>
                  <dt>Llegada</dt>
                  <dd>{detalle.fechaLlegada}</dd>
                </div>
                <div>
                  <dt>Salida</dt>
                  <dd>{detalle.fechaSalida}</dd>
                </div>
                <div>
                  <dt>Huéspedes</dt>
                  <dd>{detalle.huespedes}</dd>
                </div>
                <div>
                  <dt>Solicitada el</dt>
                  <dd>{detalle.creadaEn}</dd>
                </div>
                <div>
                  <dt>Comentarios</dt>
                  <dd className="admin-modal__full">{detalle.comentarios || 'Sin comentarios'}</dd>
                </div>
              </dl>

              <div className="admin-modal__field">
                <label className="form-label" htmlFor="modalEstado">
                  Estado
                </label>
                <select
                  className="form-input"
                  id="modalEstado"
                  value={modalEstado}
                  onChange={(e) => setModalEstado(e.target.value as EstadoReserva)}
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="confirmada">Confirmada</option>
                  <option value="cancelada">Cancelada</option>
                </select>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--lg admin-modal__save"
                disabled={guardando}
                onClick={handleGuardarModal}
              >
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </button>
              {modalFeedback && (
                <p className="form-feedback" role="status">
                  Cambios guardados.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <div
        className={`modal-overlay${registroAbierto ? '' : ' d-none'}`}
        onClick={(e) => e.target === e.currentTarget && cerrarRegistro()}
      >
        {registroAbierto && (
          <div className="modal-cabin admin-modal" role="dialog" aria-modal="true" aria-labelledby="registroTitulo">
            <button type="button" className="modal-cabin__close" aria-label="Cerrar" onClick={cerrarRegistro}>
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>

            <div className="modal-cabin__body">
              <h3 className="modal-cabin__title" id="registroTitulo">
                Registrar reserva manualmente
              </h3>
              <p className="modal-cabin__desc">
                Para reservas coordinadas directamente por WhatsApp. Se guarda en la misma lista que las reservas
                del formulario web, así todo queda centralizado aquí.
              </p>

              <form
                id="formRegistroManual"
                className="reservar-form"
                noValidate
                ref={registroFormRef}
                onSubmit={handleRegistroSubmit}
              >
                <div className="reservar-form__row">
                  <div className="reservar-form__field">
                    <label className="form-label" htmlFor="registroNombre">
                      Nombre completo
                    </label>
                    <input className="form-input" type="text" id="registroNombre" name="nombre" required />
                  </div>
                  <div className="reservar-form__field">
                    <label className="form-label" htmlFor="registroTelefono">
                      Teléfono / WhatsApp
                    </label>
                    <input
                      className="form-input"
                      type="tel"
                      id="registroTelefono"
                      name="telefono"
                      pattern="[0-9 +()-]{6,15}"
                      required
                    />
                  </div>
                </div>

                <div className="reservar-form__field">
                  <label className="form-label" htmlFor="registroCorreo">
                    Correo electrónico
                  </label>
                  <input className="form-input" type="email" id="registroCorreo" name="correo" required />
                </div>

                <div className="reservar-form__row">
                  <div className="reservar-form__field">
                    <label className="form-label" htmlFor="registroCabana">
                      Cabaña
                    </label>
                    <select className="form-input" id="registroCabana" name="cabana" required defaultValue="">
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
                  <div className="reservar-form__field">
                    <label className="form-label" htmlFor="registroEstado">
                      Estado
                    </label>
                    <select className="form-input" id="registroEstado" name="estado" required defaultValue="confirmada">
                      <option value="pendiente">Pendiente</option>
                      <option value="confirmada">Confirmada</option>
                    </select>
                  </div>
                </div>

                <div className="reservar-form__row">
                  <div className="reservar-form__field">
                    <label className="form-label" htmlFor="registroFechaLlegada">
                      Fecha de llegada
                    </label>
                    <input className="form-input" type="date" id="registroFechaLlegada" name="fechaLlegada" required />
                  </div>
                  <div className="reservar-form__field">
                    <label className="form-label" htmlFor="registroFechaSalida">
                      Fecha de salida
                    </label>
                    <input className="form-input" type="date" id="registroFechaSalida" name="fechaSalida" required />
                  </div>
                </div>

                <div className="reservar-form__field">
                  <label className="form-label" htmlFor="registroHuespedes">
                    Número de huéspedes
                  </label>
                  <input
                    className="form-input"
                    type="number"
                    id="registroHuespedes"
                    name="huespedes"
                    min={1}
                    max={20}
                    defaultValue={2}
                    required
                  />
                </div>

                <div className="reservar-form__field">
                  <label className="form-label" htmlFor="registroComentarios">
                    Comentarios (opcional)
                  </label>
                  <textarea className="form-input" id="registroComentarios" name="comentarios" rows={2}></textarea>
                </div>

                <button type="submit" className="btn btn--primary btn--lg reservar-form__submit" disabled={registroGuardando}>
                  <i className="bi bi-calendar-check" aria-hidden="true"></i>{' '}
                  {registroGuardando ? 'Registrando...' : 'Registrar reserva'}
                </button>

                {registroFeedback && (
                  <p className={`form-feedback${registroFeedback.error ? ' form-feedback--error' : ''}`} role="status">
                    {registroFeedback.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
