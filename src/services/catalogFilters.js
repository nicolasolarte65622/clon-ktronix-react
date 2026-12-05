// Filtros, conteos y orden del catálogo (SRP, sin React).

export const ramBucket = (r) => (r >= 12 ? 12 : r);
export const ramLabel = (v) => (v >= 12 ? '12 GB o más' : `${v} GB`);
export const storageLabel = (v) => (v >= 1024 ? '1 TB' : `${v} GB`);

export const EMPTY_FILTERS = { brand: [], storage: [], ram: [], min: null, max: null, rating: null };

// OCP: cada filtro es un predicado; agregar uno nuevo es agregar una entrada.
const PREDICATES = {
  brand: (p, f) => !f.brand.length || f.brand.includes(p.brand),
  storage: (p, f) => !f.storage.length || f.storage.includes(p.storage),
  ram: (p, f) => !f.ram.length || f.ram.includes(ramBucket(p.ram)),
  price: (p, f) => (f.min == null || p.price >= f.min) && (f.max == null || p.price <= f.max),
  rating: (p, f) => !f.rating || p.rating >= f.rating,
};

/** ¿El producto cumple los filtros? `skip` ignora uno (para calcular conteos facetados). */
export const matches = (p, f, skip) => Object.entries(PREDICATES).every(([k, fn]) => k === skip || fn(p, f));

/** Opciones de un filtro con cuántos productos quedarían al marcarlas. */
export function facet(base, f, key, getter, labeler = String) {
  const values = [...new Set(base.map(getter).filter((v) => v != null))].sort((a, b) => (typeof a === 'number' ? a - b : 0));
  const pool = base.filter((p) => matches(p, f, key));
  const opts = values.map((v) => ({ value: v, label: labeler(v), count: pool.filter((p) => getter(p) === v).length }));
  return key === 'brand' ? opts.sort((a, b) => b.count - a.count) : opts;
}

export function buildFacets(base, f) {
  const phones = base.some((p) => p.category === 'celulares');
  const pool = base.filter((p) => matches(p, f, 'rating'));
  return {
    brand: facet(base, f, 'brand', (p) => p.brand),
    storage: phones ? facet(base, f, 'storage', (p) => p.storage, storageLabel) : [],
    ram: phones ? facet(base, f, 'ram', (p) => (p.ram ? ramBucket(p.ram) : null), ramLabel) : [],
    rating: { 4: pool.filter((p) => p.rating >= 4).length, 3: pool.filter((p) => p.rating >= 3).length },
  };
}

// OCP: estrategias de orden intercambiables.
export const SORT_STRATEGIES = {
  relevancia: { label: 'Más relevantes', compare: (a, b) => b.reviews * b.rating - a.reviews * a.rating },
  'precio-asc': { label: 'Menor precio', compare: (a, b) => a.price - b.price },
  'precio-desc': { label: 'Mayor precio', compare: (a, b) => b.price - a.price },
  descuento: { label: 'Mayor descuento', compare: (a, b) => a.price / a.oldPrice - b.price / b.oldPrice },
  calificacion: { label: 'Mejor calificados', compare: (a, b) => b.rating - a.rating || b.reviews - a.reviews },
};

export const applyFilters = (base, f, sort) =>
  base.filter((p) => matches(p, f)).sort((SORT_STRATEGIES[sort] ?? SORT_STRATEGIES.relevancia).compare);

export function priceBounds(list) {
  if (!list.length) return [0, 1000000];
  const ps = list.map((p) => p.price);
  return [Math.floor(Math.min(...ps) / 100000) * 100000, Math.ceil(Math.max(...ps) / 100000) * 100000];
}
