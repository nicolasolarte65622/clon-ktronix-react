import { createContext, useContext, useMemo } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { calcTotals, findCoupon, linePrices } from '../services/pricing.js';
import { useToast } from './ToastContext.jsx';

const CartContext = createContext(null);

export const lineKey = (l) => `${l.productId}|${l.color ?? ''}|${l.storage ?? ''}`;

// Carrito inicial igual al del mockup, para que la página no arranque vacía.
const DEMO_CART = [
  { productId: 'samsung-galaxy-a55-5g-256gb', color: 'Azul oscuro', storage: 256, qty: 1 },
  { productId: 'sony-audifonos-inalambricos-sony-wh-ch720n-noise-cancelling', color: 'Negro', qty: 1 },
  { productId: 'samsung-cargador-samsung-25w-usb-c-carga-rapida', color: 'Blanco', qty: 2 },
];

/**
 * Carrito, cupón y modalidad de entrega.
 * DIP: recibe `repository` (de dónde salen los productos) y `storage` (dónde se guarda) por props.
 */
export function CartProvider({ storage, repository, maxQty = 10, initialCart = DEMO_CART, children }) {
  const [cart, setCart] = usePersistentState(storage, 'cart', initialCart);
  const [coupon, setCoupon] = usePersistentState(storage, 'coupon', null);
  const [delivery, setDelivery] = usePersistentState(storage, 'delivery', 'domicilio');
  const { notify } = useToast();

  const lines = useMemo(
    () =>
      cart
        .map((l) => {
          const product = repository.getById(l.productId);
          return product ? { ...l, key: lineKey(l), product, ...linePrices(product, l.storage) } : null;
        })
        .filter(Boolean),
    [cart, repository]
  );

  const totals = useMemo(() => calcTotals(lines, { coupon, pickup: delivery === 'tienda' }), [lines, coupon, delivery]);
  const clamp = (q) => Math.max(1, Math.min(maxQty, q));

  const addToCart = (productId, opts = {}) => {
    const p = repository.getById(productId);
    if (!p) return;
    const line = { productId, color: opts.color ?? p.colors?.[0]?.name, storage: opts.storage ?? p.storage, qty: opts.qty ?? 1 };
    const k = lineKey(line);
    setCart((c) =>
      c.some((x) => lineKey(x) === k)
        ? c.map((x) => (lineKey(x) === k ? { ...x, qty: clamp(x.qty + line.qty) } : x))
        : [...c, line]
    );
    notify(`Agregaste «${p.name}» al carrito`);
  };

  const applyCoupon = (code) => {
    const rule = findCoupon(code);
    if (!rule) return { ok: false, msg: 'Ese código no existe o ya venció. Prueba con UCALDAS.' };
    setCoupon(code.trim().toUpperCase());
    return { ok: true, msg: `Cupón aplicado: ${rule.label}` };
  };

  const value = {
    cart: lines,
    cartCount: totals.count,
    totals,
    addToCart,
    setQty: (key, qty) => setCart((c) => c.map((x) => (lineKey(x) === key ? { ...x, qty: clamp(qty) } : x))),
    removeLine: (key) => setCart((c) => c.filter((x) => lineKey(x) !== key)),
    clearCart: () => {
      setCart([]);
      setCoupon(null);
    },
    coupon,
    applyCoupon,
    removeCoupon: () => setCoupon(null),
    delivery,
    setDelivery,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
