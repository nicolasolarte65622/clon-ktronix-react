import ProductCard from './ProductCard.jsx';

/** Fila de 5 tarjetas en escritorio; carrusel deslizable en móvil. */
export default function ProductRow({ products }) {
  return (
    <div className="prow">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
