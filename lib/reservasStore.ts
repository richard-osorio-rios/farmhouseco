// =============================================================================
// MODO PANTALLA (sin backend): las reservas se guardan en localStorage, en
// el navegador. El formulario público (/reservar) y el panel admin
// (/admin/dashboard) leen y escriben sobre la misma "base de datos" local —
// así el flujo completo se puede probar sin servidor.
//
// Migrado 1:1 desde farmhouseco/js/modules/ReservasStore.js. Cuando exista
// un backend real (.NET Core u otro), reemplaza las funciones de este
// archivo por llamadas fetch a la API; el resto del código (formulario,
// dashboard) no necesita cambiar porque ya consume estas mismas funciones.
// =============================================================================

export { CABANAS_LABEL } from './cabanas';

const STORAGE_KEY = 'farmhouseco_reservas';

export type EstadoReserva = 'pendiente' | 'confirmada' | 'cancelada';

export type Reserva = {
  id: string;
  nombre: string;
  telefono: string;
  correo: string;
  cabana: string;
  fechaLlegada: string;
  fechaSalida: string;
  huespedes: number;
  comentarios: string;
  estado: EstadoReserva;
  creadaEn: string;
};

export type NuevaReserva = Omit<Reserva, 'id' | 'estado' | 'creadaEn'> & {
  // Opcional: el registro manual desde el panel admin (reservas coordinadas
  // por WhatsApp) permite fijar el estado directamente (p. ej. "confirmada"
  // porque ya se coordinó con el huésped). El formulario público no lo
  // envía, así que sigue quedando "pendiente" como antes.
  estado?: EstadoReserva;
};

function generarId(): string {
  return `res-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function leerReservas(): Reserva[] {
  try {
    const datos = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

function guardarTodas(reservas: Reserva[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
  } catch {
    // localStorage no disponible (modo privado estricto, cuota llena) —
    // los datos simplemente no persisten entre recargas.
  }
}

// Sembramos un par de reservas de ejemplo la primera vez, para que el
// dashboard no se vea vacío al probarlo.
function inicializarDatosEjemplo() {
  if (localStorage.getItem(STORAGE_KEY) !== null) return;

  const hoy = new Date();
  const sumarDias = (dias: number) => {
    const d = new Date(hoy);
    d.setDate(d.getDate() + dias);
    return d.toISOString().split('T')[0];
  };

  guardarTodas([
    {
      id: generarId(),
      nombre: 'Diego Salazar',
      telefono: '987 111 222',
      correo: 'diego.salazar@example.com',
      cabana: 'bosque',
      fechaLlegada: sumarDias(5),
      fechaSalida: sumarDias(7),
      huespedes: 4,
      comentarios: 'Llegaríamos el viernes en la noche, ¿hay problema?',
      estado: 'pendiente',
      creadaEn: sumarDias(-2),
    },
    {
      id: generarId(),
      nombre: 'Camila Ríos',
      telefono: '944 555 666',
      correo: 'camila.rios@example.com',
      cabana: 'chimenea',
      fechaLlegada: sumarDias(1),
      fechaSalida: sumarDias(3),
      huespedes: 2,
      comentarios: '',
      estado: 'confirmada',
      creadaEn: sumarDias(-4),
    },
  ]);
}

export function obtenerReservas(): Reserva[] {
  inicializarDatosEjemplo();
  return leerReservas().sort((a, b) => a.fechaLlegada.localeCompare(b.fechaLlegada));
}

export function obtenerReserva(id: string): Reserva | null {
  return leerReservas().find((r) => r.id === id) ?? null;
}

// Detecta si ya existe una reserva no cancelada para la misma cabaña con
// fechas que se cruzan (dos rangos [llegada, salida) se cruzan si
// llegadaA < salidaB && llegadaB < salidaA). Se usa al registrar una
// reserva manualmente desde el panel admin, para evitar doble reserva de
// la misma cabaña en fechas que ya están tomadas — el formulario público
// no necesita este chequeo porque no permite fijar el estado ni se usa
// para coordinar disponibilidad fuera de línea.
export function buscarConflictoFechas(
  cabana: string,
  fechaLlegada: string,
  fechaSalida: string,
  excluirId?: string,
): Reserva | null {
  const reservas = leerReservas();
  return (
    reservas.find(
      (r) =>
        r.id !== excluirId &&
        r.cabana === cabana &&
        r.estado !== 'cancelada' &&
        fechaLlegada < r.fechaSalida &&
        r.fechaLlegada < fechaSalida,
    ) ?? null
  );
}

export function crearReserva(datos: NuevaReserva): Reserva {
  const reservas = leerReservas();
  const nueva: Reserva = {
    id: generarId(),
    estado: 'pendiente',
    creadaEn: new Date().toISOString().split('T')[0],
    ...datos,
  };
  reservas.push(nueva);
  guardarTodas(reservas);
  return nueva;
}

export function actualizarEstadoReserva(id: string, nuevoEstado: EstadoReserva): Reserva | null {
  const reservas = leerReservas();
  const reserva = reservas.find((r) => r.id === id);
  if (!reserva) return null;
  reserva.estado = nuevoEstado;
  guardarTodas(reservas);
  return reserva;
}
