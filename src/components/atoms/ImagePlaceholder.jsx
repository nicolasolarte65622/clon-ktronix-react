import Icon from './Icon.jsx';

/** Imagen de producto: los mockups usan un marcador gris con ícono; se puede cambiar por <img>. */
export default function ImagePlaceholder({ src, alt = '', icon = 'image', className = '', size = 40 }) {
  if (src) return <img className={`img ${className}`} src={src} alt={alt} loading="lazy" />;
  return (
    <div className={`img-ph ${className}`} role="img" aria-label={alt || 'Imagen del producto'}>
      <Icon name={icon} size={size} />
    </div>
  );
}
