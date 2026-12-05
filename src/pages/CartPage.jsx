import { Link } from 'react-router-dom';
import CheckoutLayout from '../components/templates/CheckoutLayout.jsx';
import CartSummary from '../components/organisms/CartSummary.jsx';
import ProductRow from '../components/organisms/ProductRow.jsx';
import QuantitySelector from '../components/molecules/QuantitySelector.jsx';
import ProductImage from '../components/atoms/ProductImage.jsx';
import PriceTag from '../components/atoms/PriceTag.jsx';
import Icon from '../components/atoms/Icon.jsx';
import Button from '../components/atoms/Button.jsx';
import { productService } from '../services/productService.js';
import { money } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';

/** CartPage: pasos, productos, resumen fijo y recomendaciones. */
export default function CartPage() {
  const { cart, setQty, removeLine, totals, cartCount } = useCart();

  const after = (
    <section className="section">
      <h2 className="section-title">También te puede interesar</h2>
      <ProductRow products={productService.collections.cartRecommendations()} />
    </section>
  );

  if (cart.length === 0) {
    return (
      <CheckoutLayout step={1} title="Tu carrito" subtitle="0 productos" after={after}>
        <div className="card empty">
          <Icon name="cart" size={44} />
          <h2>Tu carrito está vacío</h2>
          <p>Explora las ofertas del día y agrega lo que te guste.</p>
          <Button to="/">Ir a comprar</Button>
        </div>
      </CheckoutLayout>
    );
  }

  return (
    <CheckoutLayout
      step={1}
      title="Tu carrito"
      subtitle={`${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`}
      summary={<CartSummary ctaTo="/checkout/envio" />}
      after={after}
    >
      <div className={`shipping-banner${totals.missingForFree > 0 ? ' is-pending' : ''}`} role="status">
        <Icon name="truck" size={18} />
        {totals.missingForFree > 0
          ? <span>Te faltan <b>{money(totals.missingForFree)}</b> para tener envío gratis.</span>
          : <span>¡Genial! Tu compra tiene envío gratis a todo el país.</span>}
      </div>

      <ul className="card cart-list">
        {cart.map((l) => (
          <li key={l.key} className="cart-line">
            <Link to={`/producto/${l.productId}`} className="cart-line__img" tabIndex={-1} aria-hidden="true"><ProductImage product={l.product} size={28} /></Link>
            <div className="cart-line__info">
              <span className="pcard__brand">{l.product.brand}</span>
              <Link to={`/producto/${l.productId}`} className="cart-line__name">{l.product.name}</Link>
              <small className="muted">Color: {l.color}{l.storage && l.product.category === 'celulares' ? ` · ${l.storage} GB` : ''}</small>
              <button type="button" className="link-btn link-btn--muted" onClick={() => removeLine(l.key)}>
                <Icon name="trash" size={14} /> Eliminar
              </button>
            </div>
            <QuantitySelector value={l.qty} onChange={(v) => setQty(l.key, v)} label={`Cantidad de ${l.product.name}`} />
            <div className="cart-line__price">
              {l.oldPrice > l.price && <PriceTag value={l.oldPrice * l.qty} old />}
              <PriceTag value={l.price * l.qty} size="lg" />
            </div>
          </li>
        ))}
      </ul>
      <Link to="/" className="back-link"><Icon name="chevronLeft" size={14} /> Seguir comprando</Link>
    </CheckoutLayout>
  );
}
