/** BadgeDiscount: "-20%". */
export function BadgeDiscount({ pct }) {
  if (!pct) return null;
  return <span className="badge badge--discount">-{pct}%</span>;
}

/** BadgeCount: número del carrito. */
export function BadgeCount({ count }) {
  return <span className="badge badge--count" aria-label={`${count} productos`}>{count}</span>;
}

/** Etiqueta genérica (Días tecno, Mejor opción, Ahorras...). */
export function Tag({ tone = 'soft', children }) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}
