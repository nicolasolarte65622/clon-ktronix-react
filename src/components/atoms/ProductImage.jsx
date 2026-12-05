import { useState } from 'react';
import ImagePlaceholder from './ImagePlaceholder.jsx';

/**
 * Foto de un producto. Si no hay foto (o falla al cargar) muestra el marcador gris de los mockups.
 * LSP: se puede usar en cualquier lugar donde se usa ImagePlaceholder.
 */
export default function ProductImage({ product, size = 40, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!product?.image || failed) return <ImagePlaceholder alt={product?.name} size={size} className={className} />;
  return (
    <div className={`img-ph img-ph--photo ${className}`}>
      <img src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}
