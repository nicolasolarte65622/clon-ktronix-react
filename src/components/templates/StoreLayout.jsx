import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../organisms/Header.jsx';
import Footer from '../organisms/Footer.jsx';
import CompareBar from '../organisms/CompareBar.jsx';
import Toast from '../organisms/Toast.jsx';
import AssistantChat from '../organisms/AssistantChat.jsx';

/** StoreLayout: Header + contenido + Footer (grilla de 12 col. en escritorio y 4 en móvil). */
export default function StoreLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="app">
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido" className="app__main">
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
      <AssistantChat />
      <Toast />
    </div>
  );
}
