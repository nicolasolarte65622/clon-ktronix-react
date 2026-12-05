import { createContext, useContext } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { createOrder, nextStatus, addReport } from '../services/orderService.js';

const OrdersContext = createContext(null);

/** Historial de pedidos (RF-06, RF-07). Las reglas viven en orderService. */
export function OrdersProvider({ storage, children }) {
  const [orders, setOrders] = usePersistentState(storage, 'orders', []);
  const update = (id, fn) => setOrders((list) => list.map((o) => (o.id === id ? fn(o) : o)));

  const placeOrder = (data) => {
    const order = createOrder(data);
    setOrders((list) => [order, ...list]);
    return order;
  };

  const value = {
    orders,
    getOrder: (id) => orders.find((o) => o.id === id),
    placeOrder,
    advanceOrder: (id) => update(id, nextStatus),
    reportProblem: (id, report) => update(id, (o) => addReport(o, report)),
  };
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export const useOrders = () => useContext(OrdersContext);
