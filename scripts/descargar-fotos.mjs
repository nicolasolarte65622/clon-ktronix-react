// Descarga fotos de productos con licencia libre desde Wikimedia Commons.
// Uso:  npm run fotos                 (en PowerShell: npm.cmd run fotos)
//       npm run fotos -- --force      (vuelve a buscar todas, aunque ya tengan foto)
//       npm run fotos -- --relaxed    (acepta fotos aunque el título no nombre el modelo exacto)
//
// - Respeta el límite de Wikimedia: espera entre peticiones y reintenta ante el error 429.
// - Solo acepta una foto si su título nombra el modelo (evita, p. ej., un A34 para el A55).
//   Las fotos ya guardadas que no pasen esa validación se vuelven a buscar.
// - Para fijar una foto a mano, agrega el nombre del archivo de Commons en scripts/fotos-manual.json.
//
// Guarda las imágenes en public/productos/, escribe src/data/product-images.json
// (que la app lee automáticamente) y CREDITOS-FOTOS.md con autor y licencia de cada foto.
import { writeFile, mkdir, readFile, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { PRODUCTS } from '../src/data/products.js';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'ProyectoAcademicoFrontend/1.0 (proyecto universitario; descarga de fotos con licencia libre)';
const OUT_DIR = new URL('../public/productos/', import.meta.url);
const MAP_FILE = new URL('../src/data/product-images.json', import.meta.url);
const CREDITS_FILE = new URL('../CREDITOS-FOTOS.md', import.meta.url);
const MANUAL_FILE = new URL('./fotos-manual.json', import.meta.url);
const FORCE = process.argv.includes('--force');
const RELAXED = process.argv.includes('--relaxed');
const PAUSE_MS = 1500; // pausa entre peticiones
const MAX_RETRIES = 6;
const FREE = /^(cc0|cc[ -]by|public domain|pd|attribution)/i;

// Búsquedas a medida (el resto usa "marca + modelo"). Se prueban en orden.
const QUERIES = {
  'lenovo-portatil-ideapad-slim-3-intel-core-i5-16gb-ram-512gb-ssd': ['Lenovo IdeaPad', 'Lenovo laptop'],
  'asus-portatil-vivobook-15-amd-ryzen-5-8gb-ram-512gb-ssd': ['ASUS Vivobook', 'ASUS laptop'],
  'acer-portatil-aspire-5-intel-core-i7-16gb-ram-1tb-ssd': ['Acer Aspire 5', 'Acer Aspire'],
  'hp-portatil-victus-gaming-15-ryzen-7-16gb-ram-rtx-4050': ['HP Victus', 'HP gaming laptop'],
  'apple-macbook-air-13-chip-m2-8gb-ram-256gb-ssd': ['MacBook Air M2', 'MacBook Air'],
  'lg-televisor-lg-55-uhd-4k-smart-tv-thinq-ai': ['LG 4K television', 'LG television'],
  'samsung-televisor-samsung-65-crystal-uhd-4k': ['Samsung television', 'Samsung Smart TV'],
  'sony-televisor-sony-55-bravia-4k-google-tv': ['Sony Bravia'],
  'sony-audifonos-inalambricos-sony-wh-ch720n-noise-cancelling': ['Sony WH-CH720N', 'Sony headphones'],
  'jbl-parlante-bluetooth-jbl-flip-6-resistente-al-agua': ['JBL Flip', 'JBL speaker'],
  'apple-airpods-pro-2-generacion-con-estuche-usb-c': ['AirPods Pro', 'AirPods'],
  'samsung-audifonos-galaxy-buds-fe-grafito': ['Galaxy Buds', 'Samsung Galaxy Buds'],
  'lg-barra-de-sonido-lg-s40t-300-w-bluetooth': ['soundbar', 'LG soundbar'],
  'sony-consola-playstation-5-slim-1tb-edicion-digital': ['PlayStation 5 Slim', 'PlayStation 5'],
  'microsoft-consola-xbox-series-s-512gb': ['Xbox Series S'],
  'nintendo-consola-nintendo-switch-oled': ['Nintendo Switch OLED', 'Nintendo Switch'],
  'samsung-nevera-samsung-no-frost-382-l-inverter': ['Samsung refrigerator', 'refrigerator'],
  'lg-lavadora-lg-carga-superior-19-kg-inverter': ['LG washing machine', 'top load washing machine'],
  'amazon-parlante-inteligente-echo-dot-5-gen-con-alexa': ['Echo Dot', 'Amazon Echo Dot'],
  'xiaomi-camara-de-seguridad-xiaomi-c300-2k-wi-fi': ['Xiaomi security camera', 'Mi Home Security Camera'],
  'sony-camara-sony-alpha-zv-e10-con-lente-16-50-mm': ['Sony ZV-E10', 'Sony Alpha'],
  'gopro-camara-de-accion-gopro-hero12-black': ['GoPro HERO12', 'GoPro HERO'],
  'samsung-funda-protectora-galaxy-a55-transparente': ['phone case transparent', 'smartphone case'],
  'samsung-cargador-samsung-25w-usb-c-carga-rapida': ['Samsung charger', 'USB-C charger'],
  'anker-power-bank-anker-20-000-mah-carga-rapida': ['Anker power bank', 'power bank'],
  'samsung-reloj-inteligente-galaxy-watch6-44mm-grafito': ['Galaxy Watch6', 'Samsung Galaxy Watch'],
  'apple-apple-watch-se-44mm-gps': ['Apple Watch SE', 'Apple Watch'],
  'samsung-tablet-galaxy-tab-a9-11-128gb-wi-fi': ['Galaxy Tab A9', 'Samsung Galaxy Tab'],
  'apple-ipad-10-generacion-10-9-64gb-wi-fi': ['iPad 10th generation', 'iPad'],
};

const strip = (html = '') => html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastRequest = 0;

/** fetch con pausa mínima entre peticiones y reintentos ante 429/503 (respeta Retry-After). */
async function politeFetch(url) {
  for (let attempt = 0; ; attempt++) {
    const wait = lastRequest + PAUSE_MS - Date.now();
    if (wait > 0) await sleep(wait);
    lastRequest = Date.now();
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res;
    if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
      const retryAfter = Number(res.headers.get('retry-after'));
      const delay = (retryAfter > 0 ? retryAfter * 1000 : 0) || Math.min(60000, 5000 * 2 ** attempt);
      console.log(`  … Wikimedia pidió esperar (${res.status}). Reintento en ${Math.round(delay / 1000)} s`);
      await sleep(delay);
      continue;
    }
    throw new Error(`Commons respondió ${res.status}`);
  }
}

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', origin: '*', maxlag: '5', ...params })}`;
  return (await politeFetch(url)).json();
}

// ---- Validación del título ----
const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[_\-()]/g, ' ');
const IGNORED = new Set(['5g', 'apple', 'the', 'de']);
const tokensOf = (q) => normalize(q).split(/\s+/).filter((t) => t && !IGNORED.has(t));

/** El título debe contener cada palabra de la búsqueda como palabra completa (A55 ≠ A54, 13 ≠ 14). */
// Si el título trae una de estas palabras y la búsqueda no, es otro modelo (iPhone 15 Pro Max ≠ iPhone 15).
const VARIANT_WORDS = ['pro', 'max', 'ultra', 'plus', 'lite', 'mini', 'fe', 'proplus'];

function titleMatches(title, query) {
  if (RELAXED) return true;
  const words = new Set(normalize(title.replace(/\.[a-z0-9]+$/i, '')).split(/[^a-z0-9]+/));
  const wanted = tokensOf(query);
  return wanted.every((t) => words.has(t)) && VARIANT_WORDS.every((v) => !words.has(v) || wanted.includes(v));
}

function toEntry(p, ii) {
  const meta = ii.extmetadata ?? {};
  return {
    url: ii.thumburl ?? ii.url,
    title: p.title.replace(/^File:/, ''),
    author: strip(meta.Artist?.value) || 'Autor en Wikimedia Commons',
    license: strip(meta.LicenseShortName?.value),
    source: ii.descriptionurl,
    ext: ii.mime.includes('png') ? 'png' : ii.mime.includes('webp') ? 'webp' : 'jpg',
  };
}

const usable = (ii) => ii && /jpeg|png|webp/.test(ii.mime) && ii.width >= 300 && FREE.test(strip(ii.extmetadata?.LicenseShortName?.value));

/** Información de un archivo concreto de Commons (para el mapa manual). */
async function fileInfo(fileTitle) {
  const data = await api({
    action: 'query', titles: `File:${fileTitle.replace(/^File:/, '')}`,
    prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '640',
  });
  const p = Object.values(data.query?.pages ?? {})[0];
  const ii = p?.imageinfo?.[0];
  if (!usable(ii)) return null;
  return toEntry(p, ii);
}

async function findImage(query) {
  const data = await api({
    action: 'query', generator: 'search', gsrnamespace: '6', gsrlimit: '20',
    gsrsearch: `${query} filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '640',
  });
  const pages = Object.values(data.query?.pages ?? {}).sort((a, b) => a.index - b.index);
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (usable(ii) && titleMatches(p.title.replace(/^File:/, ''), query)) return toEntry(p, ii);
  }
  return null;
}

// Una foto por familia de producto (las variantes de capacidad comparten foto).
// Para celulares se busca "marca modelo" y luego solo el modelo; ambas búsquedas exigen el modelo en el título.
const targets = new Map();
for (const p of PRODUCTS) {
  const key = p.family ?? p.id;
  if (!targets.has(key)) targets.set(key, QUERIES[p.id] ?? [`${p.brand} ${p.model ?? ''}`.trim(), p.model ?? p.brand]);
}

await mkdir(OUT_DIR, { recursive: true });
const map = existsSync(MAP_FILE) ? JSON.parse(await readFile(MAP_FILE, 'utf8')) : {};
const manual = existsSync(MANUAL_FILE) ? JSON.parse(await readFile(MANUAL_FILE, 'utf8')) : {};
let ok = 0;
const missing = [];
const failed = [];

async function save(key, found, how) {
  const res = await politeFetch(found.url);
  const file = `${key}.${found.ext}`;
  if (map[key]?.file && map[key].file !== file) await unlink(new URL(map[key].file, OUT_DIR)).catch(() => {});
  await writeFile(new URL(file, OUT_DIR), Buffer.from(await res.arrayBuffer()));
  map[key] = { file, title: found.title, author: found.author, license: found.license, source: found.source, manual: how === 'manual' || undefined };
  // Se guarda después de cada foto: si se corta, lo descargado no se pierde.
  await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
  console.log(`✓ ${key} ← ${found.title} (${found.license})${how === 'manual' ? ' [manual]' : ''}`);
}

for (const [key, queries] of targets) {
  try {
    const wanted = manual[key];
    if (wanted) {
      if (map[key]?.title === wanted.replace(/^File:/, '') && !FORCE) { ok++; continue; }
      const found = await fileInfo(wanted);
      if (found) { await save(key, found, 'manual'); ok++; }
      else { failed.push(key); console.log(`✗ ${key}: el archivo manual «${wanted}» no existe o no tiene licencia libre`); }
      continue;
    }
    // Ya tiene foto válida: se salta. Si la foto guardada no nombra el modelo, se vuelve a buscar.
    const current = map[key];
    if (current && !FORCE && (current.manual || queries.some((q) => titleMatches(current.title, q)))) { ok++; continue; }
    if (current) console.log(`↻ ${key}: «${current.title}» no parece el modelo correcto, busco otra`);

    let found = null;
    for (const q of queries) {
      found = await findImage(q);
      if (found) break;
    }
    if (found) { await save(key, found, 'auto'); ok++; }
    else {
      if (current) {
        await unlink(new URL(current.file, OUT_DIR)).catch(() => {});
        delete map[key];
        await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
      }
      missing.push(key);
      console.log(`– Sin foto libre del modelo exacto: ${key}`);
    }
  } catch (e) {
    failed.push(key);
    console.log(`✗ ${key}: ${e.message} (se intentará de nuevo la próxima vez)`);
  }
}

await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
const rows = Object.entries(map)
  .map(([k, v]) => `| ${k} | [${v.title}](${v.source}) | ${v.author} | ${v.license} |`)
  .join('\n');
await writeFile(
  CREDITS_FILE,
  `# Créditos de las fotos\n\nFotos de Wikimedia Commons con licencias libres. Pueden no ser exactamente el modelo exacto; se usan como referencia visual en un proyecto académico.\n\n| Producto | Archivo | Autor | Licencia |\n|---|---|---|---|\n${rows}\n`
);
console.log(`\nListo: ${ok} con foto · ${missing.length} sin foto libre del modelo · ${failed.length} con error de red.`);
if (failed.length) console.log('Vuelve a correr el comando más tarde para completar los que fallaron (las que ya están no se descargan de nuevo).');
if (missing.length) console.log('Para los que no tienen foto, puedes fijar un archivo de Commons en scripts/fotos-manual.json o probar con --relaxed.');
console.log('Créditos en CREDITOS-FOTOS.md. Reinicia "npm run dev" si estaba abierto.');
