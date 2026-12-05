// Repositorio de productos (SRP + DIP): la UI pide datos a este servicio y no conoce
// de dónde vienen. Hoy lee el mock local; mañana podría leer una API sin tocar componentes.
import { PRODUCTS, DAILY_DEALS, BEST_SELLERS, CART_RECOMMENDATIONS, relatedTo } from '../data/products.js';
import PRODUCT_IMAGES from '../data/product-images.json';

const BASE = import.meta.env.BASE_URL;

/** Agrega la foto (si existe en public/productos) sin modificar el dato original. */
const withImage = (p) => {
  if (!p) return p;
  const img = PRODUCT_IMAGES[p.family ?? p.id] ?? PRODUCT_IMAGES[p.id];
  return img ? { ...p, image: `${BASE}productos/${img.file}`, imageCredit: img } : p;
};

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const ALL = PRODUCTS.map(withImage);
const byId = new Map(ALL.map((p) => [p.id, p]));
const byKey = (key) => byId.get(key) ?? ALL.find((p) => p.family === key);
const byCategory = (slug) =>
  slug === 'ofertas' ? ALL.filter((p) => 1 - p.price / p.oldPrice >= 0.2) : ALL.filter((p) => p.category === slug);

/**
 * Fotos para vitrinas (banner, promos, categorías): una por familia, solo productos con foto.
 * @param {{category?: string, products?: string[], limit?: number}} spec  products = ids o familias
 */
const showcase = ({ category, products, limit = 6 }) => {
  const list = products ? products.map(byKey) : byCategory(category);
  const photos = new Map();
  for (const p of list) {
    if (p?.image && !photos.has(p.family ?? p.id)) photos.set(p.family ?? p.id, { src: p.image, alt: p.name });
  }
  return [...photos.values()].slice(0, limit);
};

export const productService = {
  all: () => ALL,
  getById: (id) => byId.get(id),
  getMany: (ids) => ids.map((id) => byId.get(id)).filter(Boolean),
  byCategory,
  showcase,
  search(q) {
    const words = normalize(q).split(/\s+/).filter(Boolean);
    return ALL.filter((p) => {
      const hay = normalize(`${p.name} ${p.brand} ${p.category}`);
      return words.every((w) => hay.includes(w.replace(/gb$/, '')));
    });
  },
  variantsOf: (p) => (p.family ? ALL.filter((x) => x.family === p.family) : [p]),
  related: (p, n) => relatedTo(p, n).map((x) => byId.get(x.id)),
  collections: {
    dailyDeals: () => DAILY_DEALS.map((p) => byId.get(p.id)),
    bestSellers: () => BEST_SELLERS.map((p) => byId.get(p.id)),
    cartRecommendations: () => CART_RECOMMENDATIONS.map((p) => byId.get(p.id)),
  },
};
