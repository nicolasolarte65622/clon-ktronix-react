import { CITIES } from '../../data/catalog.js';
import { useLocationCity } from '../../context/LocationContext.jsx';
import Icon from '../atoms/Icon.jsx';

/** Selector de ciudad para la fecha estimada de entrega (RF-03). */
export default function CitySelector() {
  const { city, setCity } = useLocationCity();
  return (
    <label className="cityselect">
      <Icon name="pin" size={16} />
      <span>Entregar en</span>
      <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Ciudad de entrega">
        {CITIES.map((c) => (
          <option key={c.name} value={c.name}>{c.name}</option>
        ))}
      </select>
    </label>
  );
}
