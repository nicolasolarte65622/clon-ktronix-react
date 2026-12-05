import { useState } from 'react';
import ImagePlaceholder from '../atoms/ImagePlaceholder.jsx';
import { useAutoRotate } from '../../hooks/useAutoRotate.js';

/**
 * Varias fotos en el mismo lugar que se van cambiando solas con un fundido.
 * Se pausa al pasar el mouse. Sin fotos, muestra el marcador gris (LSP con ImagePlaceholder).
 * @param {{src: string, alt: string}[]} images
 */
export default function RotatingImage({ images = [], interval = 3500, delay = 0, paused = false, icon = 'image', iconSize = 40, className = '' }) {
  const [hover, setHover] = useState(false);
  const [index] = useAutoRotate(images.length, { interval, delay, paused: paused || hover });

  if (!images.length) return <ImagePlaceholder icon={icon} size={iconSize} className={className} />;
  return (
    <div className={`rotating-img ${className}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {images.map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={i === index ? img.alt : ''}
          aria-hidden={i !== index}
          className={i === index ? 'is-on' : ''}
          decoding="async"
        />
      ))}
    </div>
  );
}
