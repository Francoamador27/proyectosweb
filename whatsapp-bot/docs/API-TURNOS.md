# API de turnos — contrato que tiene que cumplir tu API

El bot habla con tu API por HTTP y JSON. Mientras respete esto, la API puede estar
hecha con lo que quieras (Express, Next.js, otra cosa) y con la base de datos que quieras.

**Autenticación:** el bot manda el header `x-api-key: <TURNOS_API_KEY>`. Tu API tiene que
rechazar con `401` si no coincide.

**Formatos:** fechas `YYYY-MM-DD`, horas `HH:MM` (24 hs), teléfonos con código de país y sin `+`
(ej: `5491112345678`).

---

## `GET /turnos?fecha=2026-12-14`
Turnos de ese día. El bot lo usa para mandar los recordatorios del día siguiente.

```json
[
  {
    "id": "123",
    "fecha": "2026-12-14",
    "hora": "16:30",
    "profesional": "Dra. López",
    "estado": "pendiente",
    "paciente": { "nombre": "María", "telefono": "5491112345678" }
  }
]
```
`estado`: `pendiente` | `confirmado` | `cancelado`. El bot solo manda recordatorio a los `pendiente`.

## `POST /turnos/:id/confirmar`
Marca el turno como confirmado. Respuesta: `200` con el turno actualizado.

## `POST /turnos/:id/cancelar`
Cancela el turno (y libera el horario). Respuesta: `200` con el turno actualizado.

## `GET /disponibilidad?desde=2026-12-14&dias=7&profesional=Dra.%20López`
Horarios libres. `profesional` es opcional.

```json
[
  { "fecha": "2026-12-15", "hora": "10:00", "profesional": "Dra. López" },
  { "fecha": "2026-12-15", "hora": "11:30", "profesional": "Dra. López" }
]
```
Ordenados del más cercano al más lejano. El bot muestra los primeros 6.

## `POST /turnos/:id/reprogramar`
Body: `{ "fecha": "2026-12-15", "hora": "10:00" }`
Mueve el turno a ese horario (el turno vuelve a quedar `confirmado`).
Si el horario ya no está libre, respondé `409`.

---

Errores: cualquier respuesta que no sea `2xx` el bot la toma como error, le avisa al paciente
que lo va a contactar una persona y pausa el bot en ese chat (modo humano).

Para probar sin tener la API: `npm run mock-api` levanta una de mentira (`tools/mock-api.js`).
