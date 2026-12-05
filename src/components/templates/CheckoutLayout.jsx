import CheckoutSteps from '../molecules/CheckoutSteps.jsx';

/** CheckoutLayout: pasos + contenido a la izquierda + CartSummary fijo de 400 px a la derecha. */
export default function CheckoutLayout({ step, title, subtitle, summary, children, after }) {
  return (
    <div className="container checkout">
      <CheckoutSteps current={step} />
      <div className="checkout__title">
        <h1>{title}</h1>
        {subtitle && <span className="muted">{subtitle}</span>}
      </div>
      <div className="checkout__grid">
        <div className="checkout__main">{children}</div>
        {summary && <div className="checkout__aside">{summary}</div>}
      </div>
      {after}
    </div>
  );
}
