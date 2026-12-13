// ============================================================
//  PROPUESTAS A POSIBLES CLIENTES — en 3 pasos:
//
//  1) npm run propuestas -- generar
//     Claude redacta un borrador para cada lead de data/leads.json
//     y los guarda en data/propuestas.json (estado: "borrador").
//
//  2) VOS revisás data/propuestas.json: corregí el texto si hace falta
//     y cambiá "estado" a "aprobada" en las que quieras mandar.
//
//  3) npm run propuestas -- enviar
//     Manda SOLO las aprobadas, de a una, con pausas largas y un tope.
//     ⚠️ Pará el bot (npm run dev) antes: no pueden estar los dos
//     conectados con la misma sesión al mismo tiempo.
// ============================================================
import { readFile, writeFile } from 'node:fs/promises';
import { generarPropuesta } from '../ia/claude.js';

const LEADS = new URL('../../data/leads.json', import.meta.url);
const PROPUESTAS = new URL('../../data/propuestas.json', import.meta.url);

const MAX_ENVIOS = Number(process.env.MAX_ENVIOS_POR_TANDA || 10);
const PAUSA_MIN_SEG = 45;
const PAUSA_MAX_SEG = 120;

const leerJson = async (url, porDefecto) => {
  try {
    return JSON.parse(await readFile(url, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return porDefecto;
    throw err;
  }
};
const guardar = (propuestas) => writeFile(PROPUESTAS, JSON.stringify(propuestas, null, 2));
const esperar = (seg) => new Promise((r) => setTimeout(r, seg * 1000));

async function generar() {
  const leads = await leerJson(LEADS, null);
  if (!leads) throw new Error('Falta data/leads.json (copiá data/leads.example.json)');
  const propuestas = await leerJson(PROPUESTAS, []);

  for (const lead of leads) {
    if (!lead.aceptoContacto) {
      console.log(`⏭️  ${lead.nombre}: no tiene aceptoContacto=true, se saltea`);
      continue;
    }
    if (propuestas.some((p) => p.numero === lead.numero)) {
      console.log(`⏭️  ${lead.nombre}: ya tiene propuesta`);
      continue;
    }

    console.log(`✍️  Redactando para ${lead.nombre}...`);
    try {
      const texto = await generarPropuesta(lead);
      propuestas.push({
        numero: lead.numero,
        nombre: lead.nombre,
        texto,
        estado: 'borrador',
        creada: new Date().toISOString(),
      });
      await guardar(propuestas); // guardamos de a una por si algo falla a la mitad
    } catch (err) {
      console.error(`❌ ${lead.nombre}: ${err.message}`);
    }
  }

  const borradores = propuestas.filter((p) => p.estado === 'borrador').length;
  console.log(`\n✅ Listo. ${borradores} borradores para revisar en data/propuestas.json`);
  console.log('   Cambiá "estado" a "aprobada" en las que quieras enviar.');
}

async function enviar() {
  const propuestas = await leerJson(PROPUESTAS, []);
  const aprobadas = propuestas.filter((p) => p.estado === 'aprobada').slice(0, MAX_ENVIOS);
  if (!aprobadas.length) {
    console.log('No hay propuestas con estado "aprobada".');
    return;
  }

  // Importamos acá para que "generar" no necesite conectarse a WhatsApp
  const { connectToWhatsApp } = await import('../whatsapp/connection.js');
  const { sendText } = await import('../services/sender.js');

  await connectToWhatsApp({
    onReady: async (sock) => {
      console.log(`📤 Enviando ${aprobadas.length} propuestas (tope por tanda: ${MAX_ENVIOS})`);

      for (const [i, propuesta] of aprobadas.entries()) {
        try {
          await sendText(sock, propuesta.numero, propuesta.texto);
          propuesta.estado = 'enviada';
          propuesta.enviada = new Date().toISOString();
          console.log(`✅ ${propuesta.nombre}`);
        } catch (err) {
          propuesta.estado = 'error';
          propuesta.error = err.message;
          console.error(`❌ ${propuesta.nombre}: ${err.message}`);
        }
        await guardar(propuestas);

        if (i < aprobadas.length - 1) {
          const pausa = PAUSA_MIN_SEG + Math.random() * (PAUSA_MAX_SEG - PAUSA_MIN_SEG);
          console.log(`   ⏳ esperando ${Math.round(pausa)}s...`);
          await esperar(pausa);
        }
      }

      console.log('\n🏁 Tanda terminada.');
      process.exit(0);
    },
  });
}

const accion = process.argv[2];
try {
  if (accion === 'generar') await generar();
  else if (accion === 'enviar') await enviar();
  else console.log('Uso: npm run propuestas -- generar | enviar');
} catch (err) {
  console.error(`❌ ${err.message}`);
  process.exit(1);
}
