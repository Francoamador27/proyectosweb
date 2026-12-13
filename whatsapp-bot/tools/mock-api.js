// ============================================================
//  API DE TURNOS DE MENTIRA, para probar el bot sin tener la real.
//  Cumple el contrato de docs/API-TURNOS.md. Los datos viven en memoria.
//
//  Uso: npm run mock-api
//  Poné tu número en MOCK_TELEFONO (.env) para recibir el recordatorio vos.
//  También sirve de ejemplo para armar tu API de verdad.
// ============================================================
import { createServer } from 'node:http';
import { fechaISO, sumarDias } from '../src/utils/fechas.js';

const PUERTO = Number(process.env.MOCK_PORT || 3001);
const API_KEY = process.env.TURNOS_API_KEY || 'clave-de-prueba';
const manana = fechaISO(sumarDias(new Date(), 1));

const turnos = [
  {
    id: '1',
    fecha: manana,
    hora: '16:30',
    profesional: 'Dra. López',
    estado: 'pendiente',
    paciente: { nombre: 'Paciente de prueba', telefono: process.env.MOCK_TELEFONO || '5491100000000' },
  },
];

// Agenda: lunes a viernes, de 9 a 17, cada 30 minutos
function horariosLibres(desde, dias, profesional = 'Dra. López') {
  const libres = [];
  const [a, m, d] = desde.split('-').map(Number);
  for (let i = 0; i < dias; i++) {
    const dia = sumarDias(new Date(a, m - 1, d), i);
    if (dia.getDay() === 0 || dia.getDay() === 6) continue;
    const fecha = fechaISO(dia);
    for (let min = 9 * 60; min < 17 * 60; min += 30) {
      const hora = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
      const ocupado = turnos.some((t) => t.fecha === fecha && t.hora === hora && t.estado !== 'cancelado');
      if (!ocupado) libres.push({ fecha, hora, profesional });
    }
  }
  return libres;
}

const leerBody = async (req) => {
  let body = '';
  for await (const parte of req) body += parte;
  return body ? JSON.parse(body) : {};
};

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const enviar = (status, datos) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(datos));
  };
  console.log(`${req.method} ${url.pathname}${url.search}`);

  if (req.headers['x-api-key'] !== API_KEY) return enviar(401, { error: 'API key inválida' });

  if (req.method === 'GET' && url.pathname === '/turnos') {
    return enviar(200, turnos.filter((t) => t.fecha === url.searchParams.get('fecha')));
  }

  if (req.method === 'GET' && url.pathname === '/disponibilidad') {
    const p = url.searchParams;
    return enviar(200, horariosLibres(p.get('desde'), Number(p.get('dias') || 7), p.get('profesional') ?? undefined));
  }

  const coincide = url.pathname.match(/^\/turnos\/([^/]+)\/(confirmar|cancelar|reprogramar)$/);
  if (req.method === 'POST' && coincide) {
    const [, id, accion] = coincide;
    const turno = turnos.find((t) => t.id === id);
    if (!turno) return enviar(404, { error: 'Turno no encontrado' });

    if (accion === 'confirmar') turno.estado = 'confirmado';
    if (accion === 'cancelar') turno.estado = 'cancelado';
    if (accion === 'reprogramar') {
      const { fecha, hora } = await leerBody(req);
      const libre = horariosLibres(fecha, 1).some((h) => h.hora === hora);
      if (!libre) return enviar(409, { error: 'Ese horario ya no está libre' });
      Object.assign(turno, { fecha, hora, estado: 'confirmado' });
    }
    console.log('   →', turno);
    return enviar(200, turno);
  }

  enviar(404, { error: 'Ruta no encontrada' });
}).listen(PUERTO, () => console.log(`🧪 API de turnos de prueba en http://localhost:${PUERTO}`));
