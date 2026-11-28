/* Guarda los datos de la temporada en dist/api/season para la versión estática de la web
   (GitHub Pages), que los sirve en /api/season igual que la función de Cloudflare.
   Si la API de MotoGP falla, conserva los últimos datos publicados; si tampoco hay,
   no escribe nada y la web usa js/snapshot.js. Uso: node scripts/write-season.mjs */
import { mkdir, writeFile } from 'node:fs/promises';
import { buildSeason } from '../lib/motogp.mjs';

const PUBLISHED = 'https://redline.cristiancorroto.com/api/season';
const out = new URL('../dist/api/', import.meta.url);
const complete = (d) => d?.calendar?.length && d?.standings?.motogp?.riders?.length;

let data = null;
try {
  data = await buildSeason();
} catch (err) {
  console.warn(`API de MotoGP no disponible: ${err.message}`);
}
if (!complete(data)) {
  try {
    const res = await fetch(PUBLISHED, { signal: AbortSignal.timeout(10000) });
    data = res.ok ? await res.json() : null;
    if (complete(data)) console.log('Se conservan los últimos datos publicados');
  } catch {
    data = null;
  }
}
if (!complete(data)) {
  console.warn('Sin datos de temporada: la web usará js/snapshot.js');
  process.exit(0);
}

await mkdir(out, { recursive: true });
await writeFile(new URL('season', out), JSON.stringify(data));
console.log(`dist/api/season: ronda ${data.completedRounds}/${data.totalRounds} · ${data.generatedAt}`);
