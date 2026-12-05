// Marcas destacadas (SRP + DIP): la UI recibe nombre, logo y enlace sin saber de dónde salen.
import { BRANDS } from '../data/catalog.js';
import BRAND_LOGOS from '../data/brand-logos.json';

const BASE = import.meta.env.BASE_URL;

const ALL = BRANDS.map((name) => ({
  name,
  logo: BRAND_LOGOS[name] ? `${BASE}marcas/${BRAND_LOGOS[name].file}` : null,
  to: `/buscar?q=${encodeURIComponent(name)}`,
}));

export const brandService = {
  all: () => ALL,
};
