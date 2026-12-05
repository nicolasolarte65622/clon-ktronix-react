import FilterGroup from '../molecules/FilterGroup.jsx';
import StarRating from '../atoms/StarRating.jsx';
import { money } from '../../utils/format.js';

/**
 * FilterSidebar: varios FilterGroup + rango de precio.
 * `facets` trae las opciones con el conteo de resultados que quedarían al aplicarlas.
 */
export default function FilterSidebar({ facets, filters, onToggle, onPrice, onRating, onClear, priceBounds, open, onClose, resultCount }) {
  const [minB, maxB] = priceBounds;
  const min = filters.min ?? minB;
  const max = filters.max ?? maxB;
  const step = 50000;

  return (
    <aside className={`filters${open ? ' is-open' : ''}`} aria-label="Filtros">
      <div className="filters__head">
        <h2>Filtrar por</h2>
        <button type="button" className="link-btn" onClick={onClear}>Limpiar</button>
      </div>

      {facets.brand.length > 0 && (
        <FilterGroup title="Marca" options={facets.brand} selected={filters.brand} onToggle={(v) => onToggle('brand', v)} moreLabel="Ver más marcas" />
      )}

      <FilterGroup title="Precio">
        <div className="price-range">
          <div className="price-range__inputs">
            <label>
              <span className="sr-only">Precio mínimo</span>
              <input
                className="input" type="number" inputMode="numeric" placeholder="$ Mín" min={minB} max={maxB} step={step}
                value={filters.min ?? ''} onChange={(e) => onPrice('min', e.target.value ? Number(e.target.value) : null)}
              />
            </label>
            <label>
              <span className="sr-only">Precio máximo</span>
              <input
                className="input" type="number" inputMode="numeric" placeholder="$ Máx" min={minB} max={maxB} step={step}
                value={filters.max ?? ''} onChange={(e) => onPrice('max', e.target.value ? Number(e.target.value) : null)}
              />
            </label>
          </div>
          <div className="dual-range" style={{ '--a': `${((min - minB) / (maxB - minB || 1)) * 100}%`, '--b': `${((max - minB) / (maxB - minB || 1)) * 100}%` }}>
            <input type="range" aria-label="Precio mínimo" min={minB} max={maxB} step={step} value={min} onChange={(e) => onPrice('min', Math.min(Number(e.target.value), max))} />
            <input type="range" aria-label="Precio máximo" min={minB} max={maxB} step={step} value={max} onChange={(e) => onPrice('max', Math.max(Number(e.target.value), min))} />
          </div>
          <small className="price-range__label">{money(min)} – {money(max)}</small>
        </div>
      </FilterGroup>

      {facets.storage.length > 0 && (
        <FilterGroup title="Almacenamiento" options={facets.storage} selected={filters.storage} onToggle={(v) => onToggle('storage', v)} />
      )}
      {facets.ram.length > 0 && (
        <FilterGroup title="Memoria RAM" options={facets.ram} selected={filters.ram} onToggle={(v) => onToggle('ram', v)} />
      )}

      <FilterGroup title="Calificación">
        {[4, 3].map((r) => (
          <label key={r} className="radio-row">
            <input type="radio" name="rating" checked={filters.rating === r} onChange={() => onRating(filters.rating === r ? null : r)} onClick={() => filters.rating === r && onRating(null)} />
            <StarRating value={r} /> <span>y más</span>
            <span className="checkbox__count">{facets.rating[r]}</span>
          </label>
        ))}
      </FilterGroup>

      <div className="filters__mobile-foot">
        <button type="button" className="btn btn--primary btn--md btn--block" onClick={onClose}>
          Ver {resultCount} resultados
        </button>
      </div>
    </aside>
  );
}
