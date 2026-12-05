import { Link } from 'react-router-dom';
import HeroCarousel from '../components/organisms/HeroCarousel.jsx';
import ProductRow from '../components/organisms/ProductRow.jsx';
import BenefitItem from '../components/molecules/BenefitItem.jsx';
import SectionHeader from '../components/molecules/SectionHeader.jsx';
import Countdown from '../components/molecules/Countdown.jsx';
import Icon from '../components/atoms/Icon.jsx';
import Button from '../components/atoms/Button.jsx';
import BrandMarquee from '../components/organisms/BrandMarquee.jsx';
import { BENEFITS, HOME_CATEGORIES } from '../data/catalog.js';
import { brandService } from '../services/brandService.js';
import RotatingImage from '../components/molecules/RotatingImage.jsx';
import { productService } from '../services/productService.js';

// Cada categoría muestra fotos de sus productos (o las elegidas en catalog.js con "showcase").
const CATEGORIES = HOME_CATEGORIES.map((c) => ({ ...c, photos: productService.showcase(c.showcase ?? { category: c.slug, limit: 4 }) }));

/** HomePage: banner, beneficios, categorías, Ofertas del día, Semana Gamer, Lo más vendido y marcas. */
export default function HomePage() {
  return (
    <div className="home">
      <HeroCarousel />

      <section className="container benefits" aria-label="Beneficios">
        {BENEFITS.map((b) => <BenefitItem key={b.title} {...b} />)}
      </section>

      <section className="container section" aria-labelledby="cats-title">
        <SectionHeader id="cats-title" title="Explora por categorías" to="/categoria/celulares" />
        <ul className="cat-circles">
          {CATEGORIES.map((c, i) => (
            <li key={c.slug}>
              <Link to={`/categoria/${c.slug}`} className="cat-circle">
                <span className="cat-circle__img">
                  <RotatingImage images={c.photos} interval={3000} delay={i * 400} icon={c.icon} iconSize={30} />
                </span>
                <span>{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="deals-title">
        <SectionHeader id="deals-title" title="Ofertas del día" to="/categoria/ofertas" linkText="Ver todas las ofertas">
          <Countdown />
        </SectionHeader>
        <ProductRow products={productService.collections.dailyDeals()} />
      </section>

      <section className="container section">
        <div className="gamer-banner">
          <div>
            <span className="gamer-banner__tag">Semana Gamer</span>
            <h2>Consolas, accesorios y portátiles gamer</h2>
            <p>Llévalos con hasta 25% de descuento y envío gratis.</p>
          </div>
          <Button to="/categoria/videojuegos">Descubrir</Button>
        </div>
      </section>

      <section className="container section" aria-labelledby="best-title">
        <SectionHeader id="best-title" title="Lo más vendido" to="/categoria/ofertas" />
        <ProductRow products={productService.collections.bestSellers()} />
      </section>

      <section className="container section" id="marcas" aria-labelledby="brands-title">
        <SectionHeader id="brands-title" title="Marcas destacadas" to="/buscar?q=" linkText="Ver todas" />
        <BrandMarquee brands={brandService.all()} />
      </section>
    </div>
  );
}
