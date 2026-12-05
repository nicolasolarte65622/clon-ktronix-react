import Icon from './Icon.jsx';

/** Chip: filtro activo removible o etiqueta seleccionable. */
export default function Chip({ children, onRemove, active, onClick }) {
  if (onRemove) {
    return (
      <span className="chip chip--active">
        {children}
        <button type="button" className="chip__x" onClick={onRemove} aria-label={`Quitar filtro ${children}`}>
          <Icon name="close" size={14} />
        </button>
      </span>
    );
  }
  return (
    <button type="button" className={`chip${active ? ' chip--active' : ''}`} onClick={onClick} aria-pressed={active}>
      {children}
    </button>
  );
}
