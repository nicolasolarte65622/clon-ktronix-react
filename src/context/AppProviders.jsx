import { useMemo } from 'react';
import { createLocalStorage } from '../services/storage.js';
import { productService } from '../services/productService.js';
import { ToastProvider } from './ToastContext.jsx';
import { LocationProvider } from './LocationContext.jsx';
import { FavoritesProvider } from './FavoritesContext.jsx';
import { CompareProvider } from './CompareContext.jsx';
import { CartProvider } from './CartContext.jsx';
import { CheckoutProvider } from './CheckoutContext.jsx';
import { OrdersProvider } from './OrdersContext.jsx';

/**
 * Compone todos los proveedores. Aquí se inyectan las dependencias (DIP):
 * cambiar localStorage por otra cosa, o el mock por una API, se hace en este único lugar.
 */
export default function AppProviders({ storage: injected, repository = productService, children }) {
  const storage = useMemo(() => injected ?? createLocalStorage('kx-'), [injected]);
  return (
    <ToastProvider>
      <LocationProvider storage={storage}>
        <FavoritesProvider storage={storage}>
          <CompareProvider storage={storage}>
            <CartProvider storage={storage} repository={repository}>
              <CheckoutProvider storage={storage}>
                <OrdersProvider storage={storage}>{children}</OrdersProvider>
              </CheckoutProvider>
            </CartProvider>
          </CompareProvider>
        </FavoritesProvider>
      </LocationProvider>
    </ToastProvider>
  );
}
