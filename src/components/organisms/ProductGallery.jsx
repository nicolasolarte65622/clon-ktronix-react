import { useState } from 'react';
import ImagePlaceholder from '../atoms/ImagePlaceholder.jsx';
import ProductImage from '../atoms/ProductImage.jsx';
import { BadgeDiscount } from '../atoms/Badge.jsx';

/** ProductGallery: miniaturas + imagen principal. */
export default function ProductGallery({ product, discount, images = 4 }) {
  const name = product.name;
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <div className="gallery__thumbs" role="tablist" aria-label="Imágenes del producto">
        {Array.from({ length: images }, (_, i) => (
          <button
            key={i} type="button" role="tab" aria-selected={i === active} aria-label={`Imagen ${i + 1}`}
            className={`gallery__thumb${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            {i === 0 ? <ProductImage product={product} size={20} /> : <ImagePlaceholder size={20} />}
          </button>
        ))}
      </div>
      <div className="gallery__main">
        <span className="gallery__badge"><BadgeDiscount pct={discount} /></span>
        {active === 0 ? <ProductImage product={product} size={72} /> : <ImagePlaceholder alt={`${name}, imagen ${active + 1}`} size={72} />}
        <span className="gallery__count">{active + 1} / {images}</span>
      </div>
    </div>
  );
}
