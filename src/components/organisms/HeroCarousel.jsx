import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';
import { Tag } from '../atoms/Badge.jsx';
import Button, { IconButton } from '../atoms/Button.jsx';
import RotatingImage from '../molecules/RotatingImage.jsx';
import { useAutoRotate } from '../../hooks/useAutoRotate.js';
import { productService } from '../../services/productService.js';
import { HERO_SLIDES, SIDE_PROMOS } from '../../data/catalog.js';

// Las fotos se calculan una vez: los datos dicen qué mostrar y el servicio de dónde salen (DIP).
const withPhotos = (item) => ({ ...item, photos: item.showcase ? productService.showcase(item.showcase) : [] });
const SLIDES = HERO_SLIDES.map(withPhotos);
const PROMOS = SIDE_PROMOS.map(withPhotos);

/** Banner principal con carrusel automático (pausa al pasar el mouse) + 2 promos laterales con fotos que rotan. */
export default function HeroCarousel() {
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const n = SLIDES.length;
  const [cur, go] = useAutoRotate(n, { interval: 5000, paused });

  return (
    <section className="hero container" aria-roledescription="carrusel" aria-label="Promociones">
      <div
        className="hero__slider"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div className="hero__track" style={{ transform: `translateX(-${cur * 100}%)` }}>
          {SLIDES.map((s, i) => (
            <div className="hero__slide" key={s.title} aria-hidden={i !== cur} role="group" aria-label={`${i + 1} de ${n}`}>
              <div className="hero__text">
                <Tag tone="light">{s.tag}</Tag>
                <h1>{s.title}</h1>
                <p>{s.text}</p>
                <Button variant="white" to={s.to} tabIndex={i === cur ? 0 : -1}>{s.cta}</Button>
              </div>
              <div className="hero__art">
                <RotatingImage images={s.photos} interval={2500} paused={i !== cur} icon={s.icon} iconSize={64} />
              </div>
            </div>
          ))}
        </div>
        <IconButton icon="chevronLeft" label="Anterior" className="hero__arrow hero__arrow--prev" onClick={() => go(cur - 1)} />
        <IconButton icon="chevronRight" label="Siguiente" className="hero__arrow hero__arrow--next" onClick={() => go(cur + 1)} />
        <div className="hero__dots">
          {SLIDES.map((s, i) => (
            <button key={s.title} type="button" className={i === cur ? 'is-on' : ''} aria-label={`Ir a la promoción ${i + 1}`} onClick={() => go(i)} />
          ))}
        </div>
      </div>
      <div className="hero__side">
        {PROMOS.map((p, i) => (
          <Link key={p.title} to={p.to} className={`promo${p.dark ? ' promo--dark' : ''}`}>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
            <span className="promo__cta">Comprar ahora <Icon name="chevronRight" size={14} /></span>
            {p.photos.length > 0 && <RotatingImage images={p.photos} interval={3000} delay={i * 1500} className="promo__img" />}
          </Link>
        ))}
      </div>
    </section>
  );
}
