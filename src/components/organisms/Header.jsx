import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from '../atoms/Logo.jsx';
import Icon from '../atoms/Icon.jsx';
import { BadgeCount } from '../atoms/Badge.jsx';
import SearchBar from '../molecules/SearchBar.jsx';
import { NAV_LINKS, MENU_GROUPS, TOPBAR_MESSAGES } from '../../data/catalog.js';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';

/** Header: barra de beneficios + logo + Categorías + buscador + accesos + menú. */
export default function Header() {
  const { cartCount } = useCart();
  const { favorites } = useFavorites();
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const megaRef = useRef(null);

  // Cierra menús al navegar.
  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  // Cierra con Escape o clic afuera.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && (setMegaOpen(false), setDrawerOpen(false));
    const onClick = (e) => megaRef.current && !megaRef.current.contains(e.target) && setMegaOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', drawerOpen);
  }, [drawerOpen]);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__in">
          {TOPBAR_MESSAGES.map((m, i) => (
            <span key={m} className={i > 0 ? 'topbar__extra' : ''}>{m}</span>
          ))}
        </div>
      </div>

      <div className="mainbar">
        <div className="container mainbar__in" ref={megaRef}>
          <button type="button" className="mainbar__burger" aria-label="Abrir menú" onClick={() => setDrawerOpen(true)}>
            <Icon name="menu" size={24} />
          </button>
          <Logo />
          <button
            type="button"
            className="btn btn--primary btn--md mainbar__cats"
            aria-expanded={megaOpen}
            aria-controls="megamenu"
            onClick={() => setMegaOpen((o) => !o)}
          >
            <Icon name={megaOpen ? 'close' : 'menu'} size={18} />
            <span>Categorías</span>
          </button>
          <SearchBar className="mainbar__search" />
          <nav className="mainbar__actions" aria-label="Accesos">
            <Link to="/info/tiendas" className="action action--hide-sm"><Icon name="pin" /><span>Tiendas</span></Link>
            <Link to="/mis-pedidos" className="action action--hide-sm"><Icon name="user" /><span>Mi cuenta</span></Link>
            <Link to="/favoritos" className="action action--hide-sm">
              <Icon name="heart" /><span>Favoritos</span>
              {favorites.length > 0 && <BadgeCount count={favorites.length} />}
            </Link>
            <Link to="/carrito" className="action action--cart" aria-label={`Carrito, ${cartCount} productos`}>
              <Icon name="cart" /><span>Carrito</span>
              <BadgeCount count={cartCount} />
            </Link>
          </nav>

          {megaOpen && (
            <div className="megamenu" id="megamenu" role="dialog" aria-label="Categorías">
              {MENU_GROUPS.map((g) => (
                <div key={g.title} className="megamenu__group">
                  <h3><Icon name={g.icon} size={18} /> {g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.label}><Link to={it.to}>{it.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <nav className="catnav" aria-label="Categorías principales">
        <ul className="container catnav__in">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <NavLink to={l.to} className={({ isActive }) => `catnav__link${l.highlight ? ' is-highlight' : ''}${isActive ? ' is-active' : ''}`}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Menú lateral en móvil: mismos 6 grupos del card sorting */}
      <div className={`drawer${drawerOpen ? ' is-open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="drawer__backdrop" onClick={() => setDrawerOpen(false)} />
        <aside className="drawer__panel" aria-label="Menú">
          <div className="drawer__head">
            <Logo />
            <button type="button" className="btn-icon" aria-label="Cerrar menú" onClick={() => setDrawerOpen(false)}>
              <Icon name="close" />
            </button>
          </div>
          {MENU_GROUPS.map((g) => (
            <details key={g.title} className="drawer__group" open={g.title === 'Tecnología personal'}>
              <summary><Icon name={g.icon} size={18} /> {g.title}<Icon name="chevronDown" size={16} /></summary>
              <ul>
                {g.items.map((it) => (
                  <li key={it.label}><Link to={it.to}>{it.label}</Link></li>
                ))}
              </ul>
            </details>
          ))}
        </aside>
      </div>
    </header>
  );
}
