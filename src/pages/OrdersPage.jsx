import { useState } from 'react';
import Breadcrumb from '../components/molecules/Breadcrumb.jsx';
import OrderTracker from '../components/organisms/OrderTracker.jsx';
import Select from '../components/atoms/Select.jsx';
import Icon from '../components/atoms/Icon.jsx';
import Button from '../components/atoms/Button.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { ORDER_STATES } from '../services/orderService.js';
import { money, longDate, addDays } from '../utils/format.js';
import { downloadInvoice } from '../services/invoiceService.js';

const PROBLEMS = ['El pedido no ha llegado', 'Llegó dañado', 'Llegó un producto diferente', 'Falta un producto', 'Quiero usar la garantía', 'Otro'];

/** Mis pedidos: estado, factura descargable, garantía y reportar un problema (RF-06, RF-07). */
export default function OrdersPage() {
  const { orders, advanceOrder, reportProblem } = useOrders();
  const [reporting, setReporting] = useState(null);
  const [problem, setProblem] = useState(PROBLEMS[0]);
  const [detail, setDetail] = useState('');

  const submitReport = (e) => {
    e.preventDefault();
    reportProblem(reporting, { problem, detail });
    setReporting(null);
    setDetail('');
  };

  return (
    <div className="container section orders">
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Mi cuenta' }, { label: 'Mis pedidos' }]} />
      <h1>Mis pedidos</h1>
      <p className="muted">Sigue el estado de tus compras, descarga la factura y consulta la garantía.</p>

      {orders.length === 0 ? (
        <div className="card empty">
          <Icon name="package" size={44} />
          <h2>Aún no tienes pedidos</h2>
          <p>Cuando compres, aquí verás el estado del envío y podrás descargar la factura.</p>
          <Button to="/categoria/celulares">Ver celulares</Button>
        </div>
      ) : (
        <ul className="orders__list">
          {orders.map((o) => {
            const created = new Date(o.createdAt);
            const warrantyEnd = addDays(created, 365);
            return (
              <li key={o.id} className="card order">
                <header className="order__head">
                  <div>
                    <h2>Pedido {o.id}</h2>
                    <small className="muted">Comprado el {longDate(created)} · {o.lines.reduce((s, l) => s + l.qty, 0)} productos · {money(o.totals.total)}</small>
                  </div>
                  <span className={`status status--${o.status}`}>{ORDER_STATES[o.status]}</span>
                </header>
                <OrderTracker status={o.status} />
                <p className="order__eta">
                  <Icon name="truck" size={16} />
                  {o.status === 3 ? 'Entregado.' : o.delivery === 'tienda' ? `Retiro en tienda en ${o.shipping?.city}.` : `Fecha estimada: ${longDate(new Date(o.eta))}.`}
                </p>
                <ul className="order__lines">
                  {o.lines.map((l) => <li key={l.productId + l.color}><span>{l.qty} × {l.name}</span><span>{money(l.price * l.qty)}</span></li>)}
                </ul>
                <p className="order__warranty"><Icon name="shield" size={16} /> Garantía vigente hasta el {longDate(warrantyEnd)} de {warrantyEnd.getFullYear()}.</p>
                {o.reports.length > 0 && (
                  <ul className="order__reports">
                    {o.reports.map((r) => (
                      <li key={r.ticket}><Icon name="alert" size={14} /> Caso {r.ticket}: {r.problem}. Te contactaremos en menos de 24 horas.</li>
                    ))}
                  </ul>
                )}
                <div className="order__actions">
                  <Button variant="outline" size="sm" icon="download" onClick={() => downloadInvoice(o)}>Descargar factura</Button>
                  <Button variant="ghost" size="sm" icon="alert" onClick={() => setReporting(o.id)}>Reportar un problema</Button>
                  {o.status < 3 && (
                    <button type="button" className="link-btn link-btn--muted" onClick={() => advanceOrder(o.id)} title="Solo para la demo del prototipo">
                      Simular siguiente estado
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {reporting && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Reportar un problema" onClick={(e) => e.target === e.currentTarget && setReporting(null)}>
          <form className="modal__box" onSubmit={submitReport}>
            <div className="modal__head">
              <h2>Reportar un problema</h2>
              <button type="button" className="btn-icon" aria-label="Cerrar" onClick={() => setReporting(null)}><Icon name="close" /></button>
            </div>
            <p className="muted">Pedido {reporting}</p>
            <Select label="¿Qué pasó?" value={problem} onChange={(e) => setProblem(e.target.value)} options={PROBLEMS} />
            <div className="field">
              <label className="field__label" htmlFor="detalle">Cuéntanos más (opcional)</label>
              <textarea id="detalle" className="input" rows={4} value={detail} onChange={(e) => setDetail(e.target.value)} />
            </div>
            <Button type="submit" block>Enviar reporte</Button>
          </form>
        </div>
      )}
    </div>
  );
}
