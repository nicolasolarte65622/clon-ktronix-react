// Reglas de precios puras (SRP): sin React, fáciles de probar.
import { FREE_SHIPPING_FROM, SHIPPING_COST } from '../data/catalog.js';

// OCP: para un cupón nuevo se agrega una entrada; el cálculo no cambia.
export const COUPON_RULES = {
  UCALDAS: { label: 'UCALDAS · 5% de descuento', apply: (net) => Math.round(net * 0.05) },
  TECNO10: { label: 'TECNO10 · 10% de descuento', apply: (net) => Math.round(net * 0.1) },
};

export const findCoupon = (code) => COUPON_RULES[code?.trim().toUpperCase()] ?? null;

/** Precio de una línea según la variante elegida. */
export function linePrices(product, storage) {
  const v = storage && product.variantPrices?.[storage];
  return v ? { price: v[0], oldPrice: v[1] } : { price: product.price, oldPrice: product.oldPrice };
}

/** RF-01: subtotal, descuentos, envío y total. */
export function calcTotals(lines, { coupon = null, pickup = false } = {}) {
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.oldPrice * l.qty, 0);
  const productDiscount = lines.reduce((s, l) => s + (l.oldPrice - l.price) * l.qty, 0);
  const afterDiscount = subtotal - productDiscount;
  const rule = coupon && COUPON_RULES[coupon];
  const couponDiscount = rule ? rule.apply(afterDiscount) : 0;
  const net = afterDiscount - couponDiscount;
  const shipping = lines.length === 0 || pickup || net >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return {
    count, subtotal, productDiscount, couponDiscount,
    discounts: productDiscount + couponDiscount,
    shipping, total: net + shipping,
    missingForFree: Math.max(0, FREE_SHIPPING_FROM - net),
  };
}
