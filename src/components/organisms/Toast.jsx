import { Link } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export default function Toast() {
  const { toast } = useToast();
  if (!toast) return null;
  const isCart = toast.msg.startsWith('Agregaste');
  return (
    <div className="toast" role="status" key={toast.id}>
      <Icon name={isCart ? 'check' : 'alert'} size={18} />
      <span>{toast.msg}</span>
      {isCart && <Link to="/carrito" className="toast__link">Ver carrito</Link>}
    </div>
  );
}
