// Motor del asistente (SRP): entiende el mensaje y arma recomendaciones.
// Es lógica pura, separada de la interfaz del chat. No llama a ninguna API.
import { money } from '../utils/format.js';

export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Lee el presupuesto: "3.000.000", "$3000000", "3 millones", "3M", "800 mil". */
export function parseBudget(text) {
  const t = norm(text);
  let m = t.match(/(\d+(?:[.,]\d+)?)\s*(millones|millon|mill|m)\b/);
  if (m) return parseFloat(m[1].replace(',', '.')) * 1_000_000;
  m = t.match(/(\d+)\s*mil\b/);
  if (m) return Number(m[1]) * 1000;
  m = t.match(/\$?\s?(\d{1,3}(?:[.,]\d{3})+|\d{5,})/);
  if (m) return Number(m[1].replace(/[.,]/g, ''));
  return null;
}

const CATEGORY_WORDS = [
  ['computadores', ['portatil', 'computador', 'laptop', 'pc', 'macbook']],
  ['celulares', ['celular', 'telefono', 'smartphone', 'iphone', 'galaxy']],
  ['televisores', ['tv', 'televisor', 'television', 'pantalla']],
  ['audio', ['audifono', 'parlante', 'sonido', 'barra']],
  ['videojuegos', ['consola', 'play', 'xbox', 'nintendo', 'jugar']],
  ['smartwatch', ['reloj', 'smartwatch']],
  ['tablets', ['tablet', 'ipad']],
];
const TAG_WORDS = {
  programar: ['programar', 'codigo', 'desarrollo'],
  video: ['video', 'editar', 'edicion', 'diseno'],
  liviano: ['liviano', 'ligero', 'portable', 'llevar'],
  gamer: ['gamer', 'juegos', 'jugar'],
  estudio: ['estudio', 'universidad', 'clases', 'estudiar'],
};

export function understand(text) {
  const t = norm(text);
  const category = CATEGORY_WORDS.find(([, ws]) => ws.some((w) => t.includes(w)))?.[0] ?? null;
  const tags = Object.entries(TAG_WORDS).filter(([, ws]) => ws.some((w) => t.includes(w))).map(([k]) => k);
  const budget = parseBudget(text);
  return { category, tags, budget };
}

export function recommend({ category, tags, budget }, products) {
  const pool = products.filter((p) => (category ? p.category === category : ['celulares', 'computadores'].includes(p.category)));
  const scored = pool.map((p) => {
    let score = 60;
    if (budget) score += p.price <= budget ? 15 - ((budget - p.price) / budget) * 10 : -40;
    const ptags = p.tags ?? [];
    tags.forEach((t) => (score += ptags.includes(t) ? 10 : -3));
    if (tags.includes('programar') || tags.includes('video')) score += (p.ram ?? 0) >= 16 ? 8 : -6;
    if (tags.includes('liviano') && p.weight) score += p.weight <= 1.6 ? 6 : -2;
    score += (p.rating - 4.5) * 10;
    return { p, score: Math.max(5, Math.min(98, Math.round(score))) };
  });
  // Una variante por familia de producto.
  const seen = new Set();
  const unique = scored.sort((a, b) => b.score - a.score).filter(({ p }) => (seen.has(p.family ?? p.id) ? false : seen.add(p.family ?? p.id)));
  const inBudget = unique.filter(({ p }) => !budget || p.price <= budget);
  const base = inBudget.length >= 3 ? inBudget : unique;
  const best = base[0];
  const cheapest = [...base].filter((x) => x !== best).sort((a, b) => a.p.price - b.p.price)[0];
  const powerful = [...base].filter((x) => x !== best && x !== cheapest).sort((a, b) => (b.p.ram ?? 0) - (a.p.ram ?? 0) || b.p.price - a.p.price)[0];
  return [
    best && { ...best, label: 'Mejor opción', tone: 'green', why: whyText(best.p, tags, budget, 'best') },
    cheapest && { ...cheapest, label: 'Mejor precio', tone: 'dark', why: whyText(cheapest.p, tags, budget, 'cheap', best?.p) },
    powerful && { ...powerful, label: 'Más potente', tone: 'soft', why: whyText(powerful.p, tags, budget, 'power') },
  ].filter(Boolean);
}

function whyText(p, tags, budget, kind, ref) {
  if (kind === 'cheap' && ref) {
    const save = ref.price - p.price;
    return save > 0 ? `Ahorras ${money(save)}${(p.ram ?? 16) < 16 && tags.includes('video') ? `, pero ${p.ram} GB se quedan cortos para video.` : '.'}` : 'El precio más bajo de la selección.';
  }
  if (kind === 'power') return budget && p.price > budget * 0.9 ? 'Más rendimiento, pero usa casi todo tu presupuesto.' : 'Más rendimiento para tareas exigentes.';
  const bits = [];
  if (p.ram) bits.push(`${p.ram} GB de RAM`);
  if (p.weight) bits.push(`pesa ${String(p.weight).replace('.', ',')} kg`);
  if (p.storage) bits.push(`${p.storage >= 1024 ? '1 TB' : p.storage + ' GB'} de almacenamiento`);
  return `${bits.join('; ')}. Buen equilibrio para lo que buscas.`;
}

export const shortName = (p) => p.name.replace(/^(Celular|Portátil|Televisor|Consola|Audífonos inalámbricos|Parlante Bluetooth|Reloj inteligente|Tablet)\s+/i, '').split(' ').slice(0, 4).join(' ');

