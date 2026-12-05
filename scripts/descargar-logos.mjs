// Descarga los logos de las marcas (SVG) desde Wikimedia Commons.
// Uso:  npm run logos            (en PowerShell: npm.cmd run logos)
//       npm run logos -- --force (vuelve a descargarlos todos)
//
// Guarda los SVG en public/marcas/ y escribe src/data/brand-logos.json (la app lo lee sola).
// Las marcas sin logo se muestran con su nombre en texto. Los logos son marcas registradas
// de sus dueños; aquí se usan solo como referencia visual en un proyecto académico.
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'ProyectoAcademicoFrontend/1.0 (proyecto universitario; logos de marcas)';
const OUT_DIR = new URL('../public/marcas/', import.meta.url);
const MAP_FILE = new URL('../src/data/brand-logos.json', import.meta.url);
const FORCE = process.argv.includes('--force');
const PAUSE_MS = 1500;

// Marca → archivo en Commons (se prueban en orden; si ninguno existe se busca "<marca> logo").
const FILES = {
  Samsung: ['Samsung Logo.svg', 'Samsung wordmark.svg'],
  Apple: ['Apple logo black.svg'],
  Xiaomi: ['Xiaomi logo (2021-).svg'],
  Motorola: ['Motorola new logo.svg', 'Motorola Logo 2014.svg'],
  Honor: ['Honor Logo (2020).svg'],
  Lenovo: ['Lenovo logo 2015.svg'],
  ASUS: ['ASUS Logo.svg', 'Asus blue logo.svg'],
  Acer: ['Acer 2011.svg', 'Acer Logo.svg'],
  HP: ['HP logo 2012.svg'],
  LG: ['LG logo (2014).svg'],
  Sony: ['Sony logo.svg'],
  JBL: ['JBL logo.svg'],
  Microsoft: ['Microsoft logo (2012).svg'],
  Nintendo: ['Nintendo.svg', 'Nintendo logo.svg'],
  Amazon: ['Amazon logo.svg'],
  GoPro: ['GoPro logo.svg', 'GoPro Logo.svg'],
  Anker: ['Anker logo.svg', 'Anker Innovations logo.svg'],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
async function politeFetch(url) {
  for (let attempt = 0; ; attempt++) {
    const wait = last + PAUSE_MS - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res;
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      const delay = Number(res.headers.get('retry-after')) * 1000 || Math.min(60000, 5000 * 2 ** attempt);
      console.log(`  … Wikimedia pidió esperar (${res.status}). Reintento en ${Math.round(delay / 1000)} s`);
      await sleep(delay);
      continue;
    }
    throw new Error(`Commons respondió ${res.status}`);
  }
}
const api = async (params) =>
  (await politeFetch(`${API}?${new URLSearchParams({ format: 'json', formatversion: '2', origin: '*', ...params })}`)).json();
const strip = (html = '') => html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

/** Información de varios archivos en una sola petición. */
async function infoOf(titles) {
  const data = await api({ action: 'query', titles: titles.map((t) => `File:${t}`).join('|'), prop: 'imageinfo', iiprop: 'url|mime|extmetadata' });
  const out = new Map();
  for (const p of data.query?.pages ?? []) {
    const ii = p.imageinfo?.[0];
    if (ii?.mime === 'image/svg+xml') out.set(p.title.replace(/^File:/, ''), { url: ii.url, source: ii.descriptionurl, license: strip(ii.extmetadata?.LicenseShortName?.value) });
  }
  // Commons normaliza los nombres (mayúscula inicial, _ por espacio): se buscan ambos.
  const norm = (t) => t.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
  return (t) => out.get(norm(t));
}

async function searchLogo(brand) {
  const data = await api({ action: 'query', list: 'search', srnamespace: '6', srlimit: '10', srsearch: `${brand} logo filetype:drawing` });
  const hit = (data.query?.search ?? []).map((s) => s.title.replace(/^File:/, '')).find((t) => t.toLowerCase().includes(brand.toLowerCase()) && /logo/i.test(t));
  if (!hit) return null;
  const info = (await infoOf([hit]))(hit);
  return info ? { title: hit, ...info } : null;
}

await mkdir(OUT_DIR, { recursive: true });
const map = existsSync(MAP_FILE) ? JSON.parse(await readFile(MAP_FILE, 'utf8')) : {};
const lookup = await infoOf(Object.values(FILES).flat());
const missing = [];

for (const [brand, candidates] of Object.entries(FILES)) {
  if (map[brand] && !FORCE && existsSync(new URL(map[brand].file, OUT_DIR))) continue;
  try {
    const title = candidates.find((t) => lookup(t));
    const found = title ? { title, ...lookup(title) } : await searchLogo(brand);
    if (!found) { missing.push(brand); console.log(`– Sin logo: ${brand} (se mostrará el nombre)`); continue; }
    const file = `${brand.toLowerCase()}.svg`;
    await writeFile(new URL(file, OUT_DIR), Buffer.from(await (await politeFetch(found.url)).arrayBuffer()));
    map[brand] = { file, title: found.title, license: found.license, source: found.source };
    await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
    console.log(`✓ ${brand} ← ${found.title} (${found.license || 'ver Commons'})`);
  } catch (e) {
    missing.push(brand);
    console.log(`✗ ${brand}: ${e.message}`);
  }
}

await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
console.log(`\nListo: ${Object.keys(map).length} logos · ${missing.length} sin logo${missing.length ? ` (${missing.join(', ')})` : ''}.`);
