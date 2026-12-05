import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ProductLayout from '../components/templates/ProductLayout.jsx';
import ProductGallery from '../components/organisms/ProductGallery.jsx';
import ProductRow from '../components/organisms/ProductRow.jsx';
import DeliveryInfo from '../components/organisms/DeliveryInfo.jsx';
import Breadcrumb from '../components/molecules/Breadcrumb.jsx';
import PriceBlock from '../components/molecules/PriceBlock.jsx';
import VariantSelector from '../components/molecules/VariantSelector.jsx';
import QuantitySelector from '../components/molecules/QuantitySelector.jsx';
import StarRating from '../components/atoms/StarRating.jsx';
import Button, { IconButton } from '../components/atoms/Button.jsx';
import { productService } from '../services/productService.js';
import { CATEGORY_NAMES } from '../data/catalog.js';
import { discountPct, money } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const REVIEWS = [
  { name: 'Laura M.', city: 'Manizales', stars: 5, text: 'Llegó en dos días y bien empacado. La pantalla y la batería son excelentes.' },
  { name: 'Andrés P.', city: 'Bogotá', stars: 4, text: 'Muy buen equipo por el precio. Las cuotas sin interés me ayudaron a decidir.' },
  { name: 'Camila R.', city: 'Pereira', stars: 5, text: 'Lo recogí en tienda el mismo día. La factura quedó en Mis pedidos.' },
];

/** ProductPage: galería, variantes, entrega por ciudad, cuotas, garantía, specs y relacionados. */
export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productService.getById(id);
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { notify } = useToast();
  const [color, setColor] = useState(product?.colors?.[0]?.name);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('specs');

  useEffect(() => {
    setColor(product?.colors?.[0]?.name);
    setQty(1);
    setTab('specs');
    if (product) document.title = `${product.name} · Proyecto académico`;
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const related = useMemo(() => (product ? productService.related(product, 5) : []), [product]);

  if (!product) {
    return (
      <div className="container section card empty">
        <h1>No encontramos este producto</h1>
        <Button to="/">Volver al inicio</Button>
      </div>
    );
  }

  // Cambiar la capacidad lleva a la otra variante (otro precio). Un color agotado se deshabilita.
  const familyVariants = productService.variantsOf(product);
  const isSoldOut = (c, st = product.storage) => product.soldOut?.some((s) => s.color === c && s.storage === st);
  const changeStorage = (st) => {
    const target = familyVariants.find((p) => p.storage === st);
    if (target && target.id !== product.id) navigate(`/producto/${target.id}`, { replace: true });
  };
  const soldOutNow = isSoldOut(color);
  const fav = isFavorite(product.id);
  const pct = discountPct(product.price, product.oldPrice);
  const catName = CATEGORY_NAMES[product.category];
  const displayName = product.name.replace(new RegExp(`${product.colors[0].name}$`), color ?? '').trim();

  const add = () => addToCart(product.id, { color, storage: product.storage, qty });
  const buyNow = () => {
    addToCart(product.id, { color, storage: product.storage, qty });
    navigate('/carrito');
  };
  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify('Enlace copiado. ¡Compártelo!');
    } catch {
      notify('No pudimos copiar el enlace');
    }
  };

  const info = (
    <>
      <div className="pinfo__top">
        <Link to={`/buscar?q=${product.brand}`} className="pinfo__brand">{product.brand}</Link>
        <div className="pinfo__icons">
          <IconButton icon="heart" filled={fav} active={fav} label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'} onClick={() => toggleFavorite(product.id)} />
          <IconButton icon="share" label="Compartir" onClick={share} />
        </div>
      </div>
      <h1 className="pinfo__name">{displayName}</h1>
      <div className="pinfo__meta">
        <StarRating value={product.rating} showValue />
        <span>· {product.reviews} opiniones</span>
        {product.ref && <span>· Ref: {product.ref}</span>}
      </div>
      <hr />
      <PriceBlock price={product.price} oldPrice={product.oldPrice} size="lg" detailed />
      <hr />
      {product.colors.length > 0 && (
        <VariantSelector
          label="Color" type="color" value={color} onChange={setColor}
          options={product.colors.map((c) => ({ value: c.name, text: c.name, hex: c.hex }))}
          isDisabled={(c) => isSoldOut(c)}
        />
      )}
      {product.storages?.length > 0 && (
        <VariantSelector
          label="Almacenamiento" value={product.storage} onChange={changeStorage}
          options={product.storages.map((s) => ({ value: s, text: `${s} GB` }))}
        />
      )}
      {soldOutNow && <p className="pinfo__soldout">Este color está agotado en {product.storage} GB. Elige otro color o capacidad.</p>}
      <div className="pinfo__buy">
        <QuantitySelector value={qty} onChange={setQty} />
        <Button icon="cart" onClick={add} disabled={soldOutNow} className="pinfo__add">Agregar al carrito</Button>
        <Button variant="outline" onClick={buyNow} disabled={soldOutNow} className="pinfo__now">Comprar ahora</Button>
      </div>
      <DeliveryInfo warrantyMonths={product.category === 'celulares' ? 12 : 24} />
    </>
  );

  const specs = Object.entries(product.specs ?? {});
  const below = (
    <>
      <section className="card ptabs">
        <div className="ptabs__nav" role="tablist">
          {[
            ['specs', 'Especificaciones'],
            ['desc', 'Descripción'],
            ['reviews', `Opiniones (${product.reviews})`],
          ].map(([k, label]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>{label}</button>
          ))}
        </div>
        {tab === 'specs' && (
          specs.length ? (
            <table className="specs">
              <tbody>
                {specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              </tbody>
            </table>
          ) : <p className="muted">Pronto publicaremos la ficha técnica completa.</p>
        )}
        {tab === 'desc' && (
          <div className="pdesc">
            <p>
              El {displayName} combina buen rendimiento, batería para todo el día y un diseño moderno.
              El precio incluye IVA, el envío es gratis a todo el país y puedes pagarlo hasta en 36 cuotas
              sin interés ({money(Math.round(product.price / 36))} al mes).
            </p>
            <p>Incluye garantía oficial del fabricante. La factura electrónica queda disponible para descargar en Mis pedidos.</p>
          </div>
        )}
        {tab === 'reviews' && (
          <ul className="reviews">
            {REVIEWS.map((r) => (
              <li key={r.name}>
                <StarRating value={r.stars} />
                <p>{r.text}</p>
                <small className="muted">{r.name} · {r.city} · Compra verificada</small>
              </li>
            ))}
          </ul>
        )}
      </section>
      {related.length > 0 && (
        <section className="section">
          <h2 className="section-title">Productos relacionados</h2>
          <ProductRow products={related} />
        </section>
      )}
    </>
  );

  return (
    <ProductLayout
      breadcrumb={<Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: catName, to: `/categoria/${product.category}` }, { label: product.brand, to: `/buscar?q=${product.brand}` }, { label: product.model ?? product.name.split(' ').slice(0, 3).join(' ') }]} />}
      gallery={<ProductGallery key={product.id} product={product} discount={pct} />}
      info={info}
      below={below}
      stickyBar={
        <>
          <div className="sticky-buy__price"><small>Total</small><strong>{money(product.price * qty)}</strong></div>
          <Button icon="cart" onClick={add} disabled={soldOutNow}>Agregar al carrito</Button>
        </>
      }
    />
  );
}
