import Icon from './Icon.jsx';

/** StarRating: 5 estrellas + conteo opcional. */
export default function StarRating({ value = 0, count, showValue }) {
  const full = Math.round(value);
  return (
    <span className="stars" aria-label={`Calificación ${value} de 5`}>
      <span className="stars__icons" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Icon key={i} name="star" size={14} filled={i <= full} className={i <= full ? 'is-on' : 'is-off'} />
        ))}
      </span>
      {showValue && <span className="stars__value">{value.toFixed(1).replace('.', ',')}</span>}
      {count != null && <span className="stars__count">({count})</span>}
    </span>
  );
}
