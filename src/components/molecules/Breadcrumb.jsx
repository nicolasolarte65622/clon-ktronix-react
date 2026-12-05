import { Link } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';

export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Migas de pan">
      <ol>
        {items.map((it, i) => (
          <li key={it.label}>
            {it.to && i < items.length - 1 ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
            {i < items.length - 1 && <Icon name="chevronRight" size={12} />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
