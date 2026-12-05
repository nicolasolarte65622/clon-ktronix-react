import Icon from '../atoms/Icon.jsx';
import { ORDER_STATES } from '../../services/orderService.js';

const ICONS = ['check', 'package', 'truck', 'home'];

/** Estado del pedido: Confirmado → Despachado → En camino → Entregado (RF-07). */
export default function OrderTracker({ status }) {
  return (
    <ol className="tracker" aria-label={`Estado del pedido: ${ORDER_STATES[status]}`}>
      {ORDER_STATES.map((s, i) => (
        <li key={s} className={`tracker__step${i <= status ? ' is-done' : ''}${i === status ? ' is-current' : ''}`}>
          <span className="tracker__dot"><Icon name={ICONS[i]} size={16} /></span>
          <span className="tracker__label">{s}</span>
        </li>
      ))}
    </ol>
  );
}
