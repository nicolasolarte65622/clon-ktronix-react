import { useState } from 'react';
import Icon from '../atoms/Icon.jsx';
import Checkbox from '../atoms/Checkbox.jsx';

/** FilterGroup: título desplegable + checkboxes con conteo de resultados. */
export default function FilterGroup({ title, options, selected = [], onToggle, initiallyVisible = 5, moreLabel = 'Ver más opciones', children }) {
  const [open, setOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const list = options ? (showAll ? options : options.slice(0, initiallyVisible)) : [];
  return (
    <section className="filtergroup">
      <button type="button" className="filtergroup__head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{title}</span>
        <Icon name="chevronDown" size={16} className={open ? 'rot-180' : ''} />
      </button>
      {open && (
        <div className="filtergroup__body">
          {list.map((o) => (
            <Checkbox
              key={o.value}
              label={o.label}
              count={o.count}
              checked={selected.includes(o.value)}
              onChange={() => onToggle(o.value)}
              disabled={o.count === 0 && !selected.includes(o.value)}
            />
          ))}
          {options && options.length > initiallyVisible && (
            <button type="button" className="link-btn" onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Ver menos' : moreLabel}
            </button>
          )}
          {children}
        </div>
      )}
    </section>
  );
}
