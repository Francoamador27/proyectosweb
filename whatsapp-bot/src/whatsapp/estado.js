// ============================================================
//  ESTADO DE LA CONEXIÓN
//  connection.js lo va actualizando y la página web (src/web.js)
//  lo muestra: si está conectado, esperando el QR o reconectando.
// ============================================================

export const estado = {
  /** 'iniciando' | 'esperando-qr' | 'conectado' | 'reconectando' */
  conexion: 'iniciando',
  /** Texto del QR actual (cambia cada ~20 s mientras nadie lo escanea). */
  qr: null,
  /** Número con el que quedó conectado. */
  numero: null,
  /** Cuándo cambió por última vez (ms). */
  desde: Date.now(),
};

export function cambiarEstado(conexion, datos = {}) {
  Object.assign(estado, { conexion, qr: null, desde: Date.now() }, datos);
}
