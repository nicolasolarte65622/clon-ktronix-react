import { Link } from 'react-router-dom';
import ProductImage from '../atoms/ProductImage.jsx';
import { BadgeDiscount } from '../atoms/Badge.jsx';
import StarRating from '../atoms/StarRating.jsx';
import Button, { IconButton } from '../atoms/Button.jsx';
import PriceBlock from '../molecules/PriceBlock.jsx';
import { discountPct } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useCompare } from '../../context/CompareContext.jsx';

/** ProductCard: imagen + descuento + favorito + marca + nombre + estrellas + precio + botón. */
export default function ProductCard({ product, layout = 'grid', comparable = false }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { inCompare, toggleCompare } = useCompare();
  const fav = isFavorite(product.id);
  const url = `/producto/${product.id}`;
  return (
    <article className={`pcard pcard--${layout}`}>
      <div className="pcard__media">
        <Link to={url} tabIndex={-1} aria-hidden="true">
          <ProductImage product={product} size={36} className="pcard__img" />
        </Link>
        <span className="pcard__badge"><BadgeDiscount pct={discountPct(product.price, product.oldPrice)} /></span>
        <IconButton
          icon="heart"
          filled={fav}
          active={fav}
          size={16}
          className="pcard__fav"
          label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          onClick={() => toggleFavorite(product.id)}
        />
      </div>
      <div className="pcard__body">
        <span className="pcard__brand">{product.brand}</span>
        <h3 className="pcard__name"><Link to={url}>{product.name}</Link></h3>
        <StarRating value={product.rating} count={product.reviews} />
        <PriceBlock price={product.price} oldPrice={product.oldPrice} />
        <Button icon="cart" block onClick={() => addToCart(product.id)}>Agregar al carrito</Button>
        {comparable && (
          <label className="pcard__compare">
            <input type="checkbox" checked={inCompare(product.id)} onChange={() => toggleCompare(product.id)} />
            <span>Comparar</span>
          </label>
        )}
      </div>
    </article>
  );
}
