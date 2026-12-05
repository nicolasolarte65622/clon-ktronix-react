import Icon from '../atoms/Icon.jsx';

const pagesToShow = (page, total) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page, page - 1, page + 1].filter((p) => p >= 1 && p <= total));
  const arr = [...set].sort((a, b) => a - b);
  const out = [];
  arr.forEach((p, i) => {
    if (i && p - arr[i - 1] > 1) out.push('…' + p);
    out.push(p);
  });
  return out;
};

export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  return (
    <nav className="pagination" aria-label="Paginación">
      <button type="button" className="pagination__btn" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Página anterior">
        <Icon name="chevronLeft" size={16} />
      </button>
      {pagesToShow(page, total).map((p) =>
        typeof p === 'string' ? (
          <span key={p} className="pagination__dots">…</span>
        ) : (
          <button
            key={p}
            type="button"
            className={`pagination__btn${p === page ? ' is-current' : ''}`}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}
      <button type="button" className="pagination__btn" onClick={() => onChange(page + 1)} disabled={page === total} aria-label="Página siguiente">
        <Icon name="chevronRight" size={16} />
      </button>
    </nav>
  );
}
