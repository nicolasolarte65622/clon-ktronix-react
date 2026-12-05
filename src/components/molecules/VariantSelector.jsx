/**
 * VariantSelector: colores (círculos) o capacidad (botones).
 * Una variante agotada se muestra deshabilitada, no se oculta.
 */
export default function VariantSelector({ label, type = 'button', options, value, onChange, isDisabled = () => false }) {
  const current = options.find((o) => o.value === value);
  return (
    <fieldset className="variant">
      <legend className="variant__label">
        {label}: <span>{current?.text ?? value}</span>
      </legend>
      <div className={`variant__options variant__options--${type}`}>
        {options.map((o) => {
          const disabled = isDisabled(o.value);
          const selected = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              className={`variant__opt${selected ? ' is-selected' : ''}${disabled ? ' is-disabled' : ''}`}
              onClick={() => !disabled && onChange(o.value)}
              aria-pressed={selected}
              aria-disabled={disabled}
              aria-label={`${o.text}${disabled ? ' (agotado)' : ''}`}
              title={`${o.text}${disabled ? ' · Agotado' : ''}`}
            >
              {type === 'color' ? <span className="variant__swatch" style={{ background: o.hex }} /> : o.text}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
