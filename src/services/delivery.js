import { CITIES } from '../data/catalog.js';
import { addDays } from '../utils/format.js';

export const findCity = (name) => CITIES.find((c) => c.name === name) ?? CITIES[CITIES.length - 1];

/** Fechas estimadas de entrega según ciudad y modalidad (RF-03). */
export function estimateDelivery(cityName, delivery = 'domicilio', from = new Date()) {
  const c = findCity(cityName);
  if (delivery === 'tienda') return { min: from, max: from, city: c };
  return { min: addDays(from, c.min), max: addDays(from, c.max), city: c };
}
