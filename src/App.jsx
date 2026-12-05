import { Routes, Route } from 'react-router-dom';
import StoreLayout from './components/templates/StoreLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import ShippingPage from './pages/ShippingPage.jsx';
import PaymentPage from './pages/PaymentPage.jsx';
import ConfirmationPage from './pages/ConfirmationPage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import InfoPage from './pages/InfoPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route index element={<HomePage />} />
        <Route path="categoria/:slug" element={<CategoryPage />} />
        <Route path="buscar" element={<CategoryPage />} />
        <Route path="producto/:id" element={<ProductPage />} />
        <Route path="carrito" element={<CartPage />} />
        <Route path="checkout/envio" element={<ShippingPage />} />
        <Route path="checkout/pago" element={<PaymentPage />} />
        <Route path="checkout/confirmacion/:orderId" element={<ConfirmationPage />} />
        <Route path="mis-pedidos" element={<OrdersPage />} />
        <Route path="favoritos" element={<FavoritesPage />} />
        <Route path="info/:slug" element={<InfoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
