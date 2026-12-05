const nf = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

/** $1.519.900 */
export const money = (n) => `$${nf.format(Math.round(n))}`;

export const discountPct = (price, oldPrice) =>
  oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;

export const MAX_CUOTAS = 36;
export const cuota = (price, n = MAX_CUOTAS) => Math.round(price / n);

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

/** "martes 24" */
export const dayLabel = (d) => `${DIAS[d.getDay()]} ${d.getDate()}`;
/** "martes 24 de noviembre" */
export const longDate = (d) => `${dayLabel(d)} de ${MESES[d.getMonth()]}`;

/** "entre el martes 24 y el jueves 26 de noviembre" */
export const deliveryRange = (minDays, maxDays, from = new Date()) => {
  const a = addDays(from, minDays);
  const b = addDays(from, maxDays);
  if (minDays === maxDays) return `el ${longDate(a)}`;
  const sameMonth = a.getMonth() === b.getMonth();
  return `entre el ${sameMonth ? dayLabel(a) : longDate(a)} y el ${longDate(b)}`;
};

export const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
