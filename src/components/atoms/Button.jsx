import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

/**
 * Átomo botón. variant: primary (BtnPrimary) | outline (BtnOutline) | dark | ghost | link.
 * Si recibe `to` se renderiza como enlace interno.
 */
export default function Button({ variant = 'primary', size = 'md', icon, iconRight, to, block, className = '', children, ...rest }) {
  const cls = `btn btn--${variant} btn--${size}${block ? ' btn--block' : ''} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      {children && <span>{children}</span>}
      {iconRight && <Icon name={iconRight} size={16} />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}

/** BtnIcon: botón cuadrado solo con ícono (favorito, flechas, vistas). Siempre con aria-label. */
export function IconButton({ icon, label, active, className = '', size = 20, filled, ...rest }) {
  return (
    <button type="button" className={`btn-icon${active ? ' is-active' : ''} ${className}`} aria-label={label} title={label} aria-pressed={active} {...rest}>
      <Icon name={icon} size={size} filled={filled} />
    </button>
  );
}
