import { createContext, useContext } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';

const CheckoutContext = createContext(null);

/** Datos del formulario de envío entre pasos del checkout. */
export function CheckoutProvider({ storage, children }) {
  const [shipping, setShipping] = usePersistentState(storage, 'shipping', null);
  return <CheckoutContext.Provider value={{ shipping, setShipping }}>{children}</CheckoutContext.Provider>;
}

export const useCheckout = () => useContext(CheckoutContext);
