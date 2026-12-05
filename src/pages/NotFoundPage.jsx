import Button from '../components/atoms/Button.jsx';
import Icon from '../components/atoms/Icon.jsx';

export default function NotFoundPage() {
  return (
    <div className="container section">
      <div className="card empty">
        <Icon name="search" size={44} />
        <h1>No encontramos esta página</h1>
        <p>Puede que el enlace haya cambiado.</p>
        <Button to="/">Ir al inicio</Button>
      </div>
    </div>
  );
}
