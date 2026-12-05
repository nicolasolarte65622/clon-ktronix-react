import { Link } from 'react-router-dom';

/** Logo: los mockups dejan el espacio "TU LOGO"; cambia el texto o pon una imagen aquí. */
export const STORE_NAME = 'TU LOGO';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Ir al inicio">
      {STORE_NAME}
    </Link>
  );
}
