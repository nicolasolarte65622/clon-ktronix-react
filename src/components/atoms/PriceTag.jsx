import { money } from '../../utils/format.js';

/** PriceTag: precio actual o anterior tachado. */
export default function PriceTag({ value, old, size = 'md', prefix }) {
  if (old) {
    return <s className="price price--old">{prefix}{money(value)}</s>;
  }
  return <strong className={`price price--${size}`}>{money(value)}</strong>;
}
