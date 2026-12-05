import { useState } from 'react';
import Icon from '../atoms/Icon.jsx';
import Button from '../atoms/Button.jsx';
import { money, cuota, MAX_CUOTAS } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';
import { PAYMENT_METHODS } from '../../data/catalog.js';

/**
 * CartSummary: subtotal, descuentos, envío, total, cupón, botón y medios de pago.
 * Se recalcula al instante con cada cambio (RF-01) y queda fijo en escritorio.
 */
export default function CartSummary({ ctaLabel = 'Continuar con la compra', ctaTo, onCta, ctaDisabled, showCoupon = true, compactLines }) {
  const { totals, coupon, applyCoupon, removeCoupon, cart } = useCart();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState(null);

  const apply = (e) => {
    e.preventDefault();
    const r = applyCoupon(code);
    setMsg(r);
    if (r.ok) setCode('');
  };

  return (
    <aside className="summary" aria-label="Resumen de compra">
      <h2>Resumen de compra</h2>

      {compactLines && (
        <ul className="summary__lines">
          {cart.map((l) => (
            <li key={l.key}>
              <span>{l.qty} × {l.product.name}</span>
              <span>{money(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="summary__rows" aria-live="polite">
        <div><dt>Subtotal ({totals.count} {totals.count === 1 ? 'producto' : 'productos'})</dt><dd>{money(totals.subtotal)}</dd></div>
        <div><dt>Descuentos</dt><dd className="is-green">-{money(totals.productDiscount)}</dd></div>
        {totals.couponDiscount > 0 && (
          <div>
            <dt>Cupón {coupon} <button type="button" className="link-btn link-btn--small" onClick={removeCoupon}>Quitar</button></dt>
            <dd className="is-green">-{money(totals.couponDiscount)}</dd>
          </div>
        )}
        <div><dt>Envío</dt><dd className={totals.shipping === 0 ? 'is-green' : ''}>{totals.shipping === 0 ? 'Gratis' : money(totals.shipping)}</dd></div>
        <div className="summary__total"><dt>Total</dt><dd>{money(totals.total)}</dd></div>
      </dl>
      <p className="summary__cuotas">Hasta {MAX_CUOTAS} cuotas de {money(cuota(totals.total))} sin interés</p>

      {showCoupon && (
        <form className="summary__coupon" onSubmit={apply}>
          <input className="input" placeholder="Código de descuento" aria-label="Código de descuento" value={code} onChange={(e) => setCode(e.target.value)} />
          <button type="submit" className="btn btn--outline btn--md" disabled={!code.trim()}>Aplicar</button>
          {msg && <small className={`summary__msg ${msg.ok ? 'is-ok' : 'is-err'}`} role="status">{msg.msg}</small>}
        </form>
      )}

      <Button block size="lg" to={ctaDisabled ? undefined : ctaTo} onClick={onCta} disabled={ctaDisabled} className="summary__cta">
        {ctaLabel}
      </Button>

      <p className="summary__secure"><Icon name="lock" size={14} /> Compra 100% segura</p>
      <div className="paylist paylist--center">
        {PAYMENT_METHODS.map((m) => <span key={m} className="paybadge paybadge--light">{m}</span>)}
      </div>
    </aside>
  );
}
