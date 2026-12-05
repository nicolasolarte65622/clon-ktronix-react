import { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import CheckoutLayout from '../components/templates/CheckoutLayout.jsx';
import CartSummary from '../components/organisms/CartSummary.jsx';
import InputText from '../components/atoms/InputText.jsx';
import Select from '../components/atoms/Select.jsx';
import Icon from '../components/atoms/Icon.jsx';
import { BANKS } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { useCheckout } from '../context/CheckoutContext.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { PAYMENT_METHODS, CARD_MASKS } from '../services/paymentMethods.js';
import { money, cuota } from '../utils/format.js';

// RF-04: PSE, tarjeta y efectivo. Cada medio y su validación viven en services/paymentMethods.js.
export default function PaymentPage() {
  const { cart, totals, coupon, delivery, clearCart } = useCart();
  const { shipping } = useCheckout();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();
  const [method, setMethod] = useState('pse');
  const [bank, setBank] = useState(BANKS[0]);
  const [card, setCard] = useState({ number: '', name: '', exp: '', cvv: '', cuotas: '1' });
  const [touched, setTouched] = useState(false);
  const [processing, setProcessing] = useState(false);

  if (cart.length === 0) return <Navigate to="/carrito" replace />;
  if (!shipping) return <Navigate to="/checkout/envio" replace />;

  const details = method === 'tarjeta' ? card : { bank };
  const cardErrors = PAYMENT_METHODS.tarjeta.validate(card);
  const valid = Object.keys(PAYMENT_METHODS[method].validate(details)).length === 0;
  const setC = (k) => (e) => setCard({ ...card, [k]: CARD_MASKS[k] ? CARD_MASKS[k](e.target.value) : e.target.value });

  const pay = () => {
    if (!valid) return setTouched(true);
    setProcessing(true);
    setTimeout(() => {
      const payment = { method, label: PAYMENT_METHODS[method].label(details) };
      const order = placeOrder({ lines: cart, totals, coupon, shipping, delivery, payment });
      clearCart();
      navigate(`/checkout/confirmacion/${order.id}`, { replace: true });
    }, 900);
  };

  const s = shipping;
  return (
    <CheckoutLayout
      step={3}
      title="Pago"
      subtitle="Elige cómo quieres pagar"
      summary={<CartSummary ctaLabel={processing ? 'Procesando pago…' : `Pagar ${money(totals.total)}`} onCta={pay} ctaDisabled={processing} showCoupon={false} compactLines />}
    >
      <div className="card ship-recap">
        <Icon name={delivery === 'tienda' ? 'pin' : 'truck'} size={18} />
        <div>
          <strong>{delivery === 'tienda' ? `Retiro en tienda · ${s.city}` : `Envío a ${s.direccion}, ${s.city}`}</strong>
          <small className="muted">{s.nombre} · {s.celular} · {s.correo}</small>
        </div>
        <Link to="/checkout/envio" className="link-btn">Cambiar</Link>
      </div>

      <fieldset className="card pay-methods">
        <legend className="sr-only">Medio de pago</legend>
        {Object.entries(PAYMENT_METHODS).map(([id, m]) => ({ id, ...m })).map((m) => (
          <div key={m.id} className={`pay-method${method === m.id ? ' is-selected' : ''}`}>
            <label className="option-card">
              <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
              <Icon name={m.icon} size={20} />
              <span><strong>{m.title}</strong><small>{m.text}</small></span>
            </label>
            {method === m.id && m.id === 'pse' && (
              <div className="pay-method__body">
                <Select label="Banco" value={bank} onChange={(e) => setBank(e.target.value)} options={BANKS} />
                <p className="muted">Al pagar te llevaremos a la página de tu banco (simulado en este prototipo).</p>
              </div>
            )}
            {method === m.id && m.id === 'tarjeta' && (
              <div className="pay-method__body form__grid">
                <InputText label="Número de tarjeta" inputMode="numeric" autoComplete="cc-number" value={card.number} onChange={setC('number')} error={touched && cardErrors.number} className="form__full" />
                <InputText label="Nombre en la tarjeta" autoComplete="cc-name" value={card.name} onChange={setC('name')} error={touched && cardErrors.name} className="form__full" />
                <InputText label="Vence (MM/AA)" inputMode="numeric" autoComplete="cc-exp" value={card.exp} onChange={setC('exp')} error={touched && cardErrors.exp} />
                <InputText label="CVV" inputMode="numeric" autoComplete="cc-csc" value={card.cvv} onChange={setC('cvv')} error={touched && cardErrors.cvv} />
                <Select
                  label="Cuotas" value={card.cuotas} onChange={setC('cuotas')} className="form__full"
                  options={[1, 3, 6, 12, 24, 36].map((n) => [String(n), n === 1 ? `1 cuota de ${money(totals.total)}` : `${n} cuotas de ${money(cuota(totals.total, n))}`])}
                />
              </div>
            )}
            {method === m.id && m.id === 'efectivo' && (
              <div className="pay-method__body">
                <p className="muted">Recibirás una referencia de pago válida por 48 horas. El pedido se despacha cuando se confirme el pago.</p>
              </div>
            )}
          </div>
        ))}
      </fieldset>
      <p className="form__note"><Icon name="shield" size={14} /> Pago protegido y cifrado. No guardamos los datos de tu tarjeta.</p>
    </CheckoutLayout>
  );
}
