import { useState } from 'react';
import { Link } from 'react-router-dom';

/** Un logo (o el nombre en texto si no hay logo o falla al cargar). */
function BrandLogo({ brand, hidden }) {
  const [failed, setFailed] = useState(false);
  return (
    <Link to={brand.to} className="brand-card" tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined} title={brand.name}>
      {brand.logo && !failed
        ? <img src={brand.logo} alt={hidden ? '' : brand.name} loading="lazy" onError={() => setFailed(true)} />
        : brand.name.toUpperCase()}
    </Link>
  );
}

/**
 * Cinta de logos que se desplaza sola, como en la tienda original. Se pausa con el mouse o el foco.
 * La lista va duplicada para que el giro sea continuo; la copia queda oculta para lectores de pantalla.
 * @param {{name: string, logo: string|null, to: string}[]} brands
 */
export default function BrandMarquee({ brands, seconds = 40 }) {
  return (
    <div className="marquee" style={{ '--marquee-duration': `${seconds}s` }}>
      <ul className="marquee__track">
        {[...brands, ...brands].map((b, i) => (
          <li key={`${b.name}-${i}`}><BrandLogo brand={b} hidden={i >= brands.length} /></li>
        ))}
      </ul>
    </div>
  );
}
