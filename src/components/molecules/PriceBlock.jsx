import PriceTag from '../atoms/PriceTag.jsx';
import { BadgeDiscount, Tag } from '../atoms/Badge.jsx';
import { cuota, money, discountPct, MAX_CUOTAS } from '../../utils/format.js';

/** PriceBlock: precio anterior tachado + descuento + precio actual + cuotas. */
export default function PriceBlock({ price, oldPrice, size = 'md', detailed }) {
  const pct = discountPct(price, oldPrice);
  return (
    <div className={`priceblock priceblock--${size}`}>
      {oldPrice > price && (
        <div className="priceblock__old">
          <PriceTag value={oldPrice} old prefix={detailed ? 'Antes ' : ''} />
          {detailed ? <Tag tone="soft">Ahorras {money(oldPrice - price)}</Tag> : size === 'inline' && <BadgeDiscount pct={pct} />}
        </div>
      )}
      <PriceTag value={price} size={size === 'lg' ? 'xl' : 'lg'} />
      <p className="priceblock__cuotas">
        {detailed ? `Hasta ${MAX_CUOTAS} cuotas de ${money(cuota(price))} sin interés` : `Hasta ${MAX_CUOTAS} cuotas sin interés`}
      </p>
    </div>
  );
}
