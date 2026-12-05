import Icon from '../atoms/Icon.jsx';
import CitySelector from '../molecules/CitySelector.jsx';
import { useLocationCity } from '../../context/LocationContext.jsx';
import { findCity } from '../../services/delivery.js';
import { deliveryRange } from '../../utils/format.js';

/** Bloque de entrega por ciudad, retiro en tienda y garantía (RF-03), junto al botón de compra. */
export default function DeliveryInfo({ warrantyMonths = 12 }) {
  const { city } = useLocationCity();
  const c = findCity(city);
  return (
    <div className="delivery">
      <CitySelector />
      <div className="delivery__row">
        <Icon name="truck" size={18} />
        <div>
          <strong>Envío gratis a todo el país</strong>
          <small>Llega {deliveryRange(c.min, c.max)}</small>
        </div>
      </div>
      <div className="delivery__row">
        <Icon name="pin" size={18} />
        <div>
          <strong>Retira gratis en tienda</strong>
          <small>{c.stores > 0 ? `Disponible en ${c.stores} tiendas de ${c.name} · Listo en 2 horas` : 'No hay tiendas en tu municipio · Elige envío a domicilio'}</small>
        </div>
      </div>
      <div className="delivery__row">
        <Icon name="shield" size={18} />
        <div>
          <strong>Garantía de {warrantyMonths} meses</strong>
          <small>Directamente con el fabricante · Factura siempre disponible en Mis pedidos</small>
        </div>
      </div>
    </div>
  );
}
