import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { applyFilters, buildFacets, priceBounds } from '../services/catalogFilters.js';

// Nombre de cada filtro en la URL (así el enlace filtrado se puede compartir).
const PARAM = { brand: 'marca', storage: 'almacenamiento', ram: 'ram' };

const parse = (params) => ({
  brand: params.getAll('marca'),
  storage: params.getAll('almacenamiento').map(Number),
  ram: params.getAll('ram').map(Number),
  min: params.get('min') ? Number(params.get('min')) : null,
  max: params.get('max') ? Number(params.get('max')) : null,
  rating: params.get('calificacion') ? Number(params.get('calificacion')) : null,
});

/** Estado de filtros, orden y página del catálogo guardado en la URL (SRP: la página solo pinta). */
export function useCatalogFilters(base, perPage = 12) {
  const [params, setParams] = useSearchParams();
  const key = params.toString();
  const filters = useMemo(() => parse(params), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const sort = params.get('orden') ?? 'relevancia';
  const page = Number(params.get('pagina') ?? 1);

  const update = (mutate, keepPage = false) => {
    const next = new URLSearchParams(params);
    mutate(next);
    if (!keepPage) next.delete('pagina');
    setParams(next, { replace: !keepPage });
  };

  const toggle = (k, value) =>
    update((n) => {
      const current = n.getAll(PARAM[k]);
      n.delete(PARAM[k]);
      const v = String(value);
      (current.includes(v) ? current.filter((x) => x !== v) : [...current, v]).forEach((x) => n.append(PARAM[k], x));
    });

  const results = useMemo(() => applyFilters(base, filters, sort), [base, filters, sort]);
  const facets = useMemo(() => buildFacets(base, filters), [base, filters]);
  const bounds = useMemo(() => priceBounds(base), [base]);
  const pages = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pages);

  return {
    filters, sort, facets, results, bounds, pages, page: current,
    visible: results.slice((current - 1) * perPage, current * perPage),
    toggle,
    setPrice: (k, v) => update((n) => (v == null ? n.delete(k) : n.set(k, String(v)))),
    setRating: (r) => update((n) => (r ? n.set('calificacion', String(r)) : n.delete('calificacion'))),
    setSort: (s) => update((n) => n.set('orden', s)),
    setPage: (p) => update((n) => n.set('pagina', String(p)), true),
    clear: () => update((n) => ['marca', 'almacenamiento', 'ram', 'min', 'max', 'calificacion'].forEach((k) => n.delete(k))),
  };
}
