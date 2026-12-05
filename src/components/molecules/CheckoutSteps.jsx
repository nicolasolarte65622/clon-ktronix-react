import Icon from '../atoms/Icon.jsx';

const STEPS = ['Carrito', 'Datos de envío', 'Pago', 'Confirmación'];

/** Pasos del checkout (1 Carrito · 2 Datos de envío · 3 Pago · 4 Confirmación). */
export default function CheckoutSteps({ current }) {
  return (
    <ol className="steps" aria-label="Pasos de la compra">
      {STEPS.map((s, i) => {
        const n = i + 1;
        const state = n < current ? 'done' : n === current ? 'current' : 'todo';
        return (
          <li key={s} className={`steps__item is-${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="steps__n">{state === 'done' ? <Icon name="check" size={14} /> : n}</span>
            <span className="steps__label">{s}</span>
          </li>
        );
      })}
    </ol>
  );
}
