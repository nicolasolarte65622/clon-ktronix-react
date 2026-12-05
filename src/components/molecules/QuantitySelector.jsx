import Icon from '../atoms/Icon.jsx';

/** QuantitySelector: (−) número (+). */
export default function QuantitySelector({ value, onChange, min = 1, max = 10, label = 'Cantidad' }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Disminuir cantidad">
        <Icon name="minus" size={16} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Aumentar cantidad">
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
