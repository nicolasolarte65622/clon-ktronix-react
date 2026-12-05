import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import CatalogLayout from '../components/templates/CatalogLayout.jsx';
import FilterSidebar from '../components/organisms/FilterSidebar.jsx';
import ProductCard from '../components/organisms/ProductCard.jsx';
import Breadcrumb from '../components/molecules/Breadcrumb.jsx';
import Pagination from '../components/molecules/Pagination.jsx';
import Chip from '../components/atoms/Chip.jsx';
import Select from '../components/atoms/Select.jsx';
import Icon from '../components/atoms/Icon.jsx';
import { IconButton } from '../components/atoms/Button.jsx';
import { productService } from '../services/productService.js';
import { useCatalogFilters } from '../hooks/useCatalogFilters.js';
import { SORT_STRATEGIES, ramLabel } from '../services/catalogFilters.js';
import { CATEGORY_NAMES } from '../data/catalog.js';
import { money } from '../utils/format.js';

const SORTS = Object.entries(SORT_STRATEGIES).map(([value, s]) => [value, s.label]);

export default function CategoryPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const q = params.get('q');
  const isSearch = q != null;
  const title = isSearch ? (q ? `Resultados para «${q}»` : 'Todos los productos') : CATEGORY_NAMES[slug] ?? 'Productos';

  const base = useMemo(
    () => (isSearch ? (q ? productService.search(q) : productService.all()) : productService.byCategory(slug)),
    [isSearch, q, slug]
  );
  const { filters, sort, facets, results, bounds, pages, page, visible, toggle, setPrice, setRating, setSort, setPage, clear } =
    useCatalogFilters(base);
  const [view, setView] = useState('grid');
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => {
    document.title = `${title} · Proyecto académico`;
  }, [title]);

  const goPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chips = [
    ...filters.brand.map((v) => ({ label: v, remove: () => toggle('brand', v) })),
    ...filters.storage.map((v) => ({ label: `${v} GB`, remove: () => toggle('storage', v) })),
    ...filters.ram.map((v) => ({ label: `RAM ${ramLabel(v)}`, remove: () => toggle('ram', v) })),
    ...(filters.min != null ? [{ label: `Desde ${money(filters.min)}`, remove: () => setPrice('min', null) }] : []),
    ...(filters.max != null ? [{ label: `Hasta ${money(filters.max)}`, remove: () => setPrice('max', null) }] : []),
    ...(filters.rating ? [{ label: `${filters.rating}★ y más`, remove: () => setRating(null) }] : []),
  ];

  const header = (
    <>
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, ...(isSearch ? [{ label: 'Búsqueda' }] : [{ label: title, to: `/categoria/${slug}` }, ...(slug === 'celulares' ? [{ label: 'Smartphones' }] : [])])]} />
      <div className="catalog__title">
        <h1>{title}</h1>
        <span className="muted">{results.length} resultados</span>
      </div>
    </>
  );

  const toolbar = (
    <div className="card toolbar">
      <button type="button" className="btn btn--outline btn--md toolbar__filters" onClick={() => setMobileFilters(true)}>
        <Icon name="filter" size={16} /> Filtrar {chips.length > 0 && `(${chips.length})`}
      </button>
      <div className="toolbar__chips">
        {chips.length > 0 && <span className="muted toolbar__label">Filtros activos:</span>}
        {chips.map((c) => <Chip key={c.label} onRemove={c.remove}>{c.label}</Chip>)}
      </div>
      <Select inline label="Ordenar por:" value={sort} options={SORTS} onChange={(e) => setSort(e.target.value)} className="toolbar__sort" />
      <div className="toolbar__view">
        <IconButton icon="grid" label="Vista en cuadrícula" active={view === 'grid'} onClick={() => setView('grid')} size={18} />
        <IconButton icon="list" label="Vista en lista" active={view === 'list'} onClick={() => setView('list')} size={18} />
      </div>
    </div>
  );

  return (
    <CatalogLayout
      header={header}
      toolbar={toolbar}
      sidebar={
        <>
          {mobileFilters && <div className="filters-backdrop" onClick={() => setMobileFilters(false)} />}
          <FilterSidebar
            facets={facets} filters={filters} onToggle={toggle} onPrice={setPrice} onRating={setRating} onClear={clear}
            priceBounds={bounds} open={mobileFilters} onClose={() => setMobileFilters(false)} resultCount={results.length}
          />
        </>
      }
    >
      {visible.length === 0 ? (
        <div className="card empty">
          <Icon name="search" size={40} />
          <h2>No encontramos productos con estos filtros</h2>
          <p>Quita alguno de los filtros activos o prueba otra búsqueda.</p>
          {chips.length > 0 ? <button type="button" className="btn btn--primary btn--md" onClick={clear}>Quitar todos los filtros</button> : <Link to="/" className="btn btn--primary btn--md">Volver al inicio</Link>}
        </div>
      ) : (
        <div className={`pgrid pgrid--${view}`}>
          {visible.map((p) => <ProductCard key={p.id} product={p} layout={view} comparable />)}
        </div>
      )}
      <Pagination page={page} total={pages} onChange={goPage} />
    </CatalogLayout>
  );
}
