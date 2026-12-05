import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, CONTACT, SOCIAL, PAYMENT_METHODS } from '../../data/catalog.js';

/** Footer: newsletter + columnas de enlaces + redes + medios de pago. */
export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg('Escribe un correo válido, por ejemplo nombre@correo.com');
    setMsg('¡Listo! Te enviaremos las mejores ofertas.');
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <section className="newsletter">
        <div className="container newsletter__in">
          <div>
            <h2>Suscríbete y recibe ofertas exclusivas</h2>
            <p>Entérate primero de descuentos, lanzamientos y días especiales.</p>
          </div>
          <form className="newsletter__form" onSubmit={subscribe} noValidate>
            <input type="email" className="input" placeholder="Tu correo electrónico" aria-label="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className="btn btn--dark btn--md">Suscribirme</button>
            {msg && <small className="newsletter__msg" role="status">{msg}</small>}
          </form>
        </div>
      </section>

      <div className="footer-main">
        <div className="container footer-main__cols">
          {FOOTER_COLUMNS.map((c) => (
            <div key={c.title} className="footer-col">
              <h3>{c.title}</h3>
              <ul>
                {c.links.map(([label, to]) => (
                  <li key={label}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="footer-col">
            <h3>Contáctanos</h3>
            <ul>{CONTACT.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="footer-col">
            <h3>Síguenos</h3>
            <div className="social">
              {SOCIAL.map((s) => (
                <a key={s} href="#" onClick={(e) => e.preventDefault()} aria-label={`Red social ${s}`}>{s}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Proyecto académico · Clon con fines educativos</p>
          <div className="paylist">
            <span>Medios de pago:</span>
            {PAYMENT_METHODS.map((m) => <span key={m} className="paybadge">{m}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
