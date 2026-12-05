import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';
import Button from '../atoms/Button.jsx';
import ProductImage from '../atoms/ProductImage.jsx';
import { useCompare } from '../../context/CompareContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { productService } from '../../services/productService.js';
import { money } from '../../utils/format.js';

// Filas de la tabla y cómo decidir el "mejor" valor de cada una.
const num = (s) => parseFloat(String(s ?? '').replace(/\./g, '').replace(',', '.')) || 0;
const ROWS = [
  { label: 'Precio', get: (p) => money(p.price), best: (ps) => Math.min(...ps.map((p) => p.price)), val: (p) => p.price },
  { label: 'Descuento', get: (p) => `${Math.round((1 - p.price / p.oldPrice) * 100)}%`, best: (ps) => Math.max(...ps.map((p) => 1 - p.price / p.oldPrice)), val: (p) => 1 - p.price / p.oldPrice },
  { label: 'Calificación', get: (p) => `${p.rating} ★ (${p.reviews})`, best: (ps) => Math.max(...ps.map((p) => p.rating)), val: (p) => p.rating },
  { label: 'Memoria RAM', get: (p) => p.specs['Memoria RAM'] ?? '—', best: (ps) => Math.max(...ps.map((p) => p.ram ?? 0)), val: (p) => p.ram ?? 0 },
  { label: 'Almacenamiento', get: (p) => p.specs.Almacenamiento ?? '—', best: (ps) => Math.max(...ps.map((p) => p.storage ?? 0)), val: (p) => p.storage ?? 0 },
  { label: 'Pantalla', get: (p) => p.specs.Pantalla ?? '—' },
  { label: 'Procesador', get: (p) => p.specs.Procesador ?? '—' },
  { label: 'Cámara principal', get: (p) => p.specs['Cámara principal'] ?? '—' },
  { label: 'Batería', get: (p) => p.specs.Batería ?? '—', best: (ps) => Math.max(...ps.map((p) => num(p.specs.Batería))), val: (p) => num(p.specs.Batería) },
];

/** Comparador de hasta 3 productos sin cambiar de pestaña (RF-05). */
export default function CompareBar() {
  const { compare, max, toggleCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const [open, setOpen] = useState(false);
  const items = productService.getMany(compare);
  if (items.length === 0) return null;

  return (
    <>
      <div className="comparebar" role="region" aria-label="Comparador">
        <div className="container comparebar__in">
          <strong className="comparebar__title"><Icon name="compare" size={18} /> Comparar ({items.length}/{max})</strong>
          <ul className="comparebar__items">
            {items.map((p) => (
              <li key={p.id}>
                <ProductImage product={p} size={16} className="comparebar__img" />
                <span>{p.brand} {p.model ?? ''}</span>
                <button type="button" aria-label={`Quitar ${p.name} del comparador`} onClick={() => toggleCompare(p.id)}><Icon name="close" size={14} /></button>
              </li>
            ))}
            {Array.from({ length: max - items.length }, (_, i) => <li key={i} className="is-empty">Agrega un producto</li>)}
          </ul>
          <div className="comparebar__actions">
            <button type="button" className="link-btn" onClick={clearCompare}>Limpiar</button>
            <Button onClick={() => setOpen(true)} disabled={items.length < 2}>Comparar ahora</Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Comparación de productos" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal__box modal__box--wide">
            <div className="modal__head">
              <h2>Comparar productos</h2>
              <button type="button" className="btn-icon" aria-label="Cerrar" onClick={() => setOpen(false)}><Icon name="close" /></button>
            </div>
            <p className="muted">En verde, el mejor valor de cada fila.</p>
            <div className="table-scroll">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Característica</span></th>
                    {items.map((p) => (
                      <th key={p.id} scope="col">
                        <ProductImage product={p} size={28} className="compare-table__img" />
                        <Link to={`/producto/${p.id}`} onClick={() => setOpen(false)}>{p.name}</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => {
                    const best = r.best?.(items);
                    return (
                      <tr key={r.label}>
                        <th scope="row">{r.label}</th>
                        {items.map((p) => (
                          <td key={p.id} className={r.best && r.val(p) === best ? 'is-best' : ''}>{r.get(p)}</td>
                        ))}
                      </tr>
                    );
                  })}
                  <tr>
                    <th scope="row"><span className="sr-only">Acciones</span></th>
                    {items.map((p) => (
                      <td key={p.id}><Button size="sm" icon="cart" onClick={() => addToCart(p.id)}>Agregar</Button></td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
