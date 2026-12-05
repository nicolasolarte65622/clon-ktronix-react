/** Checkbox con etiqueta y conteo a la derecha (filtros). */
export default function Checkbox({ label, count, checked, onChange, disabled }) {
  return (
    <label className={`checkbox${disabled ? ' is-disabled' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
      <span className="checkbox__box" aria-hidden="true" />
      <span className="checkbox__label">{label}</span>
      {count != null && <span className="checkbox__count">{count}</span>}
    </label>
  );
}
