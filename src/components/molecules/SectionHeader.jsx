import { Link } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';

export default function SectionHeader({ title, to, linkText = 'Ver todo', children, id }) {
  return (
    <div className="section-head">
      <div className="section-head__left">
        <h2 id={id}>{title}</h2>
        {children}
      </div>
      {to && (
        <Link to={to} className="section-head__link">
          {linkText} <Icon name="chevronRight" size={14} />
        </Link>
      )}
    </div>
  );
}
