// Creación y reglas de pedidos (SRP).
import { estimateDelivery } from './delivery.js';

export const ORDER_STATES = ['Confirmado', 'Despachado', 'En camino', 'Entregado'];

const newId = (now) => `KX-${String(now.getFullYear()).slice(2)}${Math.floor(Math.random() * 900000) + 100000}`;

export function createOrder({ lines, totals, coupon, shipping, delivery, payment, now = new Date() }) {
  const eta = estimateDelivery(shipping?.city, delivery, now);
  return {
    id: newId(now),
    createdAt: now.toISOString(),
    etaMin: eta.min.toISOString(),
    eta: eta.max.toISOString(),
    lines: lines.map((l) => ({
      productId: l.productId, name: l.product.name, brand: l.product.brand, color: l.color,
      storage: l.storage, qty: l.qty, price: l.price, oldPrice: l.oldPrice,
    })),
    totals, coupon, shipping, delivery, payment,
    status: 0,
    reports: [],
  };
}

export const nextStatus = (order) => ({ ...order, status: Math.min(ORDER_STATES.length - 1, order.status + 1) });

export const addReport = (order, report, now = new Date()) => ({
  ...order,
  reports: [...order.reports, { ...report, at: now.toISOString(), ticket: `TK-${Math.floor(Math.random() * 90000) + 10000}` }],
});
