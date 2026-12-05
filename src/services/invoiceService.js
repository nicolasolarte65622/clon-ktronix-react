// Genera la factura (mock) como archivo HTML listo para imprimir o guardar como PDF (RF-06).
import { money, longDate } from '../utils/format.js';

export function downloadInvoice(order) {
  const rows = order.lines
    .map((l) => `<tr><td>${l.qty}</td><td>${l.name}${l.color ? ` · ${l.color}` : ''}</td><td style="text-align:right">${money(l.price)}</td><td style="text-align:right">${money(l.price * l.qty)}</td></tr>`)
    .join('');
  const t = order.totals;
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Factura ${order.id}</title>
<style>body{font-family:Inter,Arial,sans-serif;color:#1d1d1f;max-width:760px;margin:40px auto;padding:0 20px}
h1{color:#0B7A43;margin:0}table{width:100%;border-collapse:collapse;margin:20px 0}td,th{border-bottom:1px solid #e5e5e5;padding:8px;text-align:left;font-size:14px}
.tot td{border:0;padding:4px 8px}.tot tr:last-child td{font-weight:700;font-size:16px}.muted{color:#6b6b6b;font-size:13px}
.head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #0F9D58;padding-bottom:16px}
@media print{button{display:none}}</style></head><body>
<div class="head"><div><h1>Factura electrónica de venta</h1><p class="muted">Documento de prueba · Proyecto académico, sin validez fiscal</p></div>
<div style="text-align:right"><strong>${order.id}</strong><br><span class="muted">${longDate(new Date(order.createdAt))}</span></div></div>
<p><strong>Cliente:</strong> ${order.shipping?.nombre ?? ''} · C.C. ${order.shipping?.cedula ?? ''}<br>
<strong>Correo:</strong> ${order.shipping?.correo ?? ''}<br>
<strong>Entrega:</strong> ${order.delivery === 'tienda' ? `Retiro en tienda, ${order.shipping?.city}` : `${order.shipping?.direccion ?? ''}, ${order.shipping?.city ?? ''}`}<br>
<strong>Medio de pago:</strong> ${order.payment?.label ?? ''}</p>
<table><thead><tr><th>Cant.</th><th>Producto</th><th style="text-align:right">Valor unitario</th><th style="text-align:right">Total</th></tr></thead><tbody>${rows}</tbody></table>
<table class="tot" style="width:320px;margin-left:auto">
<tr><td>Subtotal</td><td style="text-align:right">${money(t.subtotal)}</td></tr>
<tr><td>Descuentos</td><td style="text-align:right">-${money(t.discounts)}</td></tr>
<tr><td>Envío</td><td style="text-align:right">${t.shipping ? money(t.shipping) : 'Gratis'}</td></tr>
<tr><td>Total (IVA incluido)</td><td style="text-align:right">${money(t.total)}</td></tr></table>
<p class="muted">Garantía: 12 meses con el fabricante para celulares y 24 meses para otros productos, contados desde la entrega. Conserva esta factura.</p>
<button onclick="window.print()" style="padding:12px 20px;background:#0F9D58;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer">Imprimir o guardar como PDF</button>
</body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Factura-${order.id}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
