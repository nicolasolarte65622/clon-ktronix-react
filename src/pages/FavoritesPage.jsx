import Breadcrumb from '../components/molecules/Breadcrumb.jsx';
import ProductCard from '../components/organisms/ProductCard.jsx';
import Icon from '../components/atoms/Icon.jsx';
import Button from '../components/atoms/Button.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { productService } from '../services/productService.js';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const items = productService.getMany(favorites);
  return (
    <div className="container section">
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Favoritos' }]} />
      <h1>Favoritos</h1>
      {items.length === 0 ? (
        <div className="card empty">
          <Icon name="heart" size={44} />
          <h2>Aún no tienes favoritos</h2>
          <p>Toca el corazón de cualquier producto para guardarlo aquí.</p>
          <Button to="/">Explorar la tienda</Button>
        </div>
      ) : (
        <div className="pgrid pgrid--grid pgrid--wide">
          {items.map((p) => <ProductCard key={p.id} product={p} comparable />)}
        </div>
      )}
    </div>
  );
}
