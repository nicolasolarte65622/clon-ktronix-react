import { useParams, Link } from 'react-router-dom';
import CheckoutLayout from '../components/templates/CheckoutLayout.jsx';
import OrderTracker from '../components/organisms/OrderTracker.jsx';
import Icon from '../components/atoms/Icon.jsx';
import Button from '../components/atoms/Button.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { money, longDate } from '../utils/format.js';
import { downloadInvoice } from '../services/invoiceService.js';

/** Confirmación: número de pedido, fecha estimada, seguimiento y factura. */
export default function ConfirmationPage() {
  const { orderId } = useParams();
  const { getOrder } = useOrders();
  const order = getOrder(orderId);

  if (!order) {
    return (
      <CheckoutLayout step={4} title="Pedido no encontrado">
        <div className="card empty"><p>No encontramos ese pedido en este navegador.</p><Button to="/mis-pedidos">Ver mis pedidos</Button></div>
      </CheckoutLayout>
    );
  }

  const pickup = order.delivery === 'tienda';
  return (
    <CheckoutLayout step={4} title="¡Gracias por tu compra!">
      <div className="card confirm">
        <span className="confirm__icon"><Icon name="check" size={32} /></span>
        <h2>Tu pedido <span className="green">{order.id}</span> está confirmado</h2>
        <p>
          {pickup ? 'Podrás retirarlo en tienda en unas 2 horas' : `Llega entre el ${longDate(new Date(order.etaMin))} y el ${longDate(new Date(order.eta))}`}.
          Te enviamos el detalle a <b>{order.shipping?.correo}</b>.
        </p>
        {order.payment.method === 'efectivo' && (
          <p className="confirm__ref">Referencia de pago en efectivo: <b>{order.id.replace('KX-', '')}-{Math.round(order.totals.total / 1000)}</b> · válida por 48 horas</p>
        )}
        <OrderTracker status={order.status} />
        <dl className="confirm__data">
          <div><dt>Total pagado</dt><dd>{money(order.totals.total)}</dd></div>
          <div><dt>Medio de pago</dt><dd>{order.payment.label}</dd></div>
          <div><dt>Productos</dt><dd>{order.lines.reduce((s, l) => s + l.qty, 0)}</dd></div>
        </dl>
        <div className="confirm__actions">
          <Button to="/mis-pedidos" icon="truck">Seguir mi pedido</Button>
          <Button variant="outline" icon="download" onClick={() => downloadInvoice(order)}>Descargar factura</Button>
        </div>
        <Link to="/" className="back-link"><Icon name="chevronLeft" size={14} /> Volver a la tienda</Link>
      </div>
    </CheckoutLayout>
  );
}
