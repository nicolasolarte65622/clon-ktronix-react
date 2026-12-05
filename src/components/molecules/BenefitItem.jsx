import Icon from '../atoms/Icon.jsx';

/** BenefitItem: ícono + título + descripción. */
export default function BenefitItem({ icon, title, text, compact }) {
  return (
    <div className={`benefit${compact ? ' benefit--compact' : ''}`}>
      <span className="benefit__icon"><Icon name={icon} size={compact ? 18 : 20} /></span>
      <div>
        <strong>{title}</strong>
        <small>{text}</small>
      </div>
    </div>
  );
}
