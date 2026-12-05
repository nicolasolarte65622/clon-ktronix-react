import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import CheckoutLayout from '../components/templates/CheckoutLayout.jsx';
import CartSummary from '../components/organisms/CartSummary.jsx';
import InputText from '../components/atoms/InputText.jsx';
import Select from '../components/atoms/Select.jsx';
import Icon from '../components/atoms/Icon.jsx';
import { CITIES } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { useCheckout } from '../context/CheckoutContext.jsx';
import { useLocationCity } from '../context/LocationContext.jsx';
import { findCity } from '../services/delivery.js';
import { SHIPPING_RULES, validateShipping, hasErrors } from '../services/shippingForm.js';
import { deliveryRange } from '../utils/format.js';

// Compra como invitado (RF-02): 7 campos, sin crear cuenta. Las reglas están en services/shippingForm.js.
export default function ShippingPage() {
  const { cart, delivery, setDelivery } = useCart();
  const { shipping, setShipping } = useCheckout();
  const { city } = useLocationCity();
  const navigate = useNavigate();
  const [form, setForm] = useState(
    shipping ?? { nombre: '', cedula: '', correo: '', celular: '', city, direccion: '', detalle: '' }
  );
  const [touched, setTouched] = useState({});

  if (cart.length === 0) return <Navigate to="/carrito" replace />;

  const errors = validateShipping(form, delivery);
  const valid = !hasErrors(errors);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const blur = (k) => () => setTouched({ ...touched, [k]: true });
  const err = (k) => (touched[k] ? errors[k] : '');
  const c = findCity(form.city);

  const submit = (e) => {
    e?.preventDefault();
    if (!valid) {
      setTouched(Object.fromEntries(Object.keys(SHIPPING_RULES).map((k) => [k, true])));
      document.querySelector('.field--error input, .field--error select')?.focus();
      return;
    }
    setShipping(form);
    navigate('/checkout/pago');
  };

  return (
    <CheckoutLayout
      step={2}
      title="Datos de envío"
      subtitle="Compra como invitado, sin crear cuenta"
      summary={<CartSummary ctaLabel="Continuar al pago" onCta={submit} showCoupon={false} compactLines />}
    >
      <form className="card form" onSubmit={submit} noValidate>
        <fieldset className="delivery-choice">
          <legend>¿Cómo quieres recibirlo?</legend>
          {[
            ['domicilio', 'truck', 'Envío a domicilio', `Gratis · Llega ${deliveryRange(c.min, c.max)}`],
            ['tienda', 'pin', 'Retiro en tienda', c.stores ? `Gratis · Listo en 2 horas en ${c.stores} tiendas` : 'No hay tiendas en tu municipio'],
          ].map(([v, icon, title, text]) => (
            <label key={v} className={`option-card${delivery === v ? ' is-selected' : ''}${v === 'tienda' && !c.stores ? ' is-disabled' : ''}`}>
              <input type="radio" name="delivery" value={v} checked={delivery === v} disabled={v === 'tienda' && !c.stores} onChange={() => setDelivery(v)} />
              <Icon name={icon} size={20} />
              <span><strong>{title}</strong><small>{text}</small></span>
            </label>
          ))}
        </fieldset>

        <div className="form__grid">
          <InputText label="Nombre y apellido" autoComplete="name" value={form.nombre} onChange={set('nombre')} onBlur={blur('nombre')} error={err('nombre')} />
          <InputText label="Cédula" inputMode="numeric" value={form.cedula} onChange={set('cedula')} onBlur={blur('cedula')} error={err('cedula')} />
          <InputText label="Correo electrónico" type="email" autoComplete="email" value={form.correo} onChange={set('correo')} onBlur={blur('correo')} error={err('correo')} hint="Aquí te enviamos la factura" />
          <InputText label="Celular" type="tel" inputMode="tel" autoComplete="tel" value={form.celular} onChange={set('celular')} onBlur={blur('celular')} error={err('celular')} />
          <Select label="Ciudad" value={form.city} onChange={set('city')} options={CITIES.map((x) => x.name)} error={err('city')} />
          {delivery === 'domicilio' && (
            <>
              <InputText label="Dirección" autoComplete="street-address" value={form.direccion} onChange={set('direccion')} onBlur={blur('direccion')} error={err('direccion')} placeholder="Calle 65 # 23-10" />
              <InputText label="Apto, casa o referencia (opcional)" value={form.detalle} onChange={set('detalle')} className="form__full" />
            </>
          )}
        </div>
        <p className="form__note"><Icon name="lock" size={14} /> Tus datos solo se usan para entregar el pedido y emitir la factura.</p>
        <button type="submit" className="sr-only">Continuar</button>
      </form>
    </CheckoutLayout>
  );
}
