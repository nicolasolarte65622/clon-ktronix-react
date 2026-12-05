// Asistente IA (mockups 5 y 6). Es una simulación local con reglas: no llama a ninguna API.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';
import ProductImage from '../atoms/ProductImage.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useOrders } from '../../context/OrdersContext.jsx';
import { useCompare } from '../../context/CompareContext.jsx';
import { productService } from '../../services/productService.js';
import { ORDER_STATES } from '../../services/orderService.js';
import { norm, understand, recommend, shortName } from '../../services/assistantEngine.js';
import { money, cuota, longDate } from '../../utils/format.js';

const getProduct = productService.getById;

const TABS = [
  { id: 'recomendar', label: 'Recomendar', icon: 'sparkles' },
  { id: 'comparar', label: 'Comparar', icon: 'compare' },
  { id: 'cuotas', label: 'Cuotas', icon: 'card' },
  { id: 'pedido', label: 'Mi pedido', icon: 'truck' },
];

const GREETING = {
  from: 'bot',
  type: 'text',
  text: 'Hola, soy tu asistente. Cuéntame qué necesitas y cuál es tu presupuesto, por ejemplo: «Necesito un portátil liviano para programar y editar video. Mi presupuesto máximo es $3.000.000».',
};

export default function AssistantChat() {
  const { addToCart } = useCart();
  const { orders } = useOrders();
  const { compare } = useCompare();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('recomendar');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([GREETING]);
  const [lastRecs, setLastRecs] = useState([]);
  const [plan, setPlan] = useState({});
  const bodyRef = useRef(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const push = (...msgs) => setMessages((m) => [...m, ...msgs]);

  const doRecommend = (text) => {
    const intent = understand(text);
    const recs = recommend(intent, productService.all());
    setLastRecs(recs.map((r) => r.p.id));
    const chips = [
      intent.tags.length ? `Uso: ${intent.tags.join(' y ')}` : null,
      intent.category ? `Categoría: ${intent.category}` : null,
      intent.budget ? `Hasta ${money(intent.budget)}` : null,
    ].filter(Boolean);
    push({ from: 'bot', type: 'recs', chips, recs });
  };

  const compareIds = () => (lastRecs.length >= 2 ? lastRecs : compare.length >= 2 ? compare : ['samsung-galaxy-a55-5g-256gb', 'samsung-galaxy-a35-5g-256gb', 'xiaomi-redmi-note-13-pro-256gb']);

  const doCompare = () => push({ from: 'bot', type: 'compare', ids: compareIds() });

  const doCuotas = (text = '') => {
    const t = norm(text);
    const id = lastRecs.find((x) => t && norm(getProduct(x).name).split(' ').some((w) => w.length > 3 && t.includes(w))) ?? lastRecs[0] ?? 'samsung-galaxy-a55-5g-256gb';
    push({ from: 'bot', type: 'cuotas', id, key: Date.now() });
  };

  const doOrder = () => {
    const o = orders[0];
    if (!o) push({ from: 'bot', type: 'text', text: 'Todavía no tienes pedidos. Cuando compres, aquí verás el estado, la fecha estimada y la factura.' });
    else push({ from: 'bot', type: 'order', order: o });
  };

  const send = (text) => {
    const msg = text.trim();
    if (!msg) return;
    push({ from: 'user', type: 'text', text: msg });
    setInput('');
    const t = norm(msg);
    setTimeout(() => {
      if (/compar/.test(t)) return doCompare();
      if (/cuota|mensual|pagar en/.test(t)) return doCuotas(msg);
      if (/pedido|envio|llega|factura/.test(t)) return doOrder();
      if (/asesor|humano|persona/.test(t)) return push({ from: 'bot', type: 'text', text: 'Te conecto con un asesor por WhatsApp (300 000 0000), de lunes a sábado de 8:00 a.m. a 8:00 p.m.' });
      return doRecommend(msg);
    }, 350);
  };

  const onTab = (id) => {
    setTab(id);
    const prompts = { recomendar: null, comparar: 'Compara las opciones.', cuotas: '¿Cuánto me queda la cuota?', pedido: '¿Dónde está mi pedido?' };
    if (prompts[id]) send(prompts[id]);
  };

  if (!open) {
    return (
      <button type="button" className="assistant-fab" onClick={() => setOpen(true)} aria-label="Abrir asistente IA">
        <Icon name="sparkles" size={22} />
        <span>Asistente IA</span>
      </button>
    );
  }

  return (
    <section className="assistant" role="dialog" aria-label="Asistente IA">
      <header className="assistant__head">
        <span className="assistant__avatar"><Icon name="sparkles" size={22} /></span>
        <div>
          <h2>Asistente IA</h2>
          <small><i className="dot" /> En línea · te ayuda a elegir</small>
        </div>
        <div className="assistant__head-actions">
          <button type="button" aria-label="Reiniciar conversación" onClick={() => { setMessages([GREETING]); setLastRecs([]); }}><Icon name="history" size={18} /></button>
          <button type="button" aria-label="Minimizar" onClick={() => setOpen(false)}><Icon name="minus" size={18} /></button>
          <button type="button" aria-label="Cerrar" onClick={() => { setOpen(false); setMessages([GREETING]); }}><Icon name="close" size={18} /></button>
        </div>
      </header>

      <nav className="assistant__tabs" aria-label="Acciones rápidas">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={`chip${tab === t.id ? ' chip--active' : ''}`} onClick={() => onTab(t.id)}>
            <Icon name={t.icon} size={14} /> {t.label}
          </button>
        ))}
      </nav>

      <div className="assistant__body" ref={bodyRef} aria-live="polite">
        {messages.map((m, i) => (
          <Message
            key={i} m={m} addToCart={addToCart}
            onAction={(a) => (a === 'compare' ? send('Compara las 3.') : a === 'cuotas' ? send('Ver cuotas') : null)}
            plan={plan} setPlan={setPlan}
          />
        ))}
      </div>

      <form className="assistant__input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <div className="assistant__field">
          <Icon name="camera" size={18} />
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Describe lo que buscas y tu presupuesto…" aria-label="Mensaje para el asistente" />
          <Icon name="mic" size={18} />
        </div>
        <button type="submit" className="assistant__send" aria-label="Enviar"><Icon name="send" size={20} /></button>
      </form>
      <p className="assistant__disclaimer">Respuestas simuladas para el prototipo. Verifica precio y disponibilidad antes de comprar.</p>
    </section>
  );
}

function Message({ m, addToCart, onAction, plan, setPlan }) {
  if (m.from === 'user') return <div className="msg msg--user">{m.text}</div>;

  let content;
  if (m.type === 'text') content = <p>{m.text}</p>;

  if (m.type === 'recs') {
    content = (
      <>
        {m.chips.length > 0 && (
          <>
            <p>Entendí esto:</p>
            <div className="msg__chips">{m.chips.map((c) => <span key={c} className="tag tag--soft">{c}</span>)}</div>
          </>
        )}
        <p>Estas son mis {m.recs.length} mejores opciones:</p>
        <ul className="recs">
          {m.recs.map((r, i) => (
            <li key={r.p.id} className={`rec${i === 0 ? ' rec--best' : ''}`}>
              <ProductImage product={r.p} size={18} className="rec__img" />
              <div className="rec__info">
                <span className={`tag tag--${r.tone}`}>{r.label}</span>
                <Link to={`/producto/${r.p.id}`} className="rec__name">{shortName(r.p)}</Link>
                <small>{[r.p.cpu, r.p.ram && `${r.p.ram} GB RAM`, r.p.storage && (r.p.storage >= 1024 ? '1 TB' : `${r.p.storage} GB`)].filter(Boolean).join(' · ')}</small>
                <div><strong>{money(r.p.price)}</strong> <em>{r.score} % compatible</em></div>
                <small className="muted">{r.why}</small>
              </div>
              <button type="button" className="rec__cart" aria-label={`Agregar ${r.p.name} al carrito`} onClick={() => addToCart(r.p.id)}><Icon name="cart" size={16} /></button>
            </li>
          ))}
        </ul>
        <div className="msg__chips">
          <button type="button" className="chip" onClick={() => onAction('compare')}><Icon name="compare" size={14} /> Comparar las 3</button>
          <button type="button" className="chip" onClick={() => onAction('cuotas')}><Icon name="card" size={14} /> Ver cuotas</button>
        </div>
      </>
    );
  }

  if (m.type === 'compare') {
    const ps = m.ids.map(getProduct).filter(Boolean);
    const rows = [
      ['Precio', (p) => money(p.price), (p) => -p.price],
      ['Procesador', (p) => p.cpu ?? p.specs.Procesador?.split(' ').slice(0, 2).join(' ') ?? '—', null],
      ['RAM', (p) => (p.ram ? `${p.ram} GB` : '—'), (p) => p.ram ?? 0],
      [ps.some((p) => p.weight) ? 'Peso' : 'Almacenamiento', (p) => (p.weight ? `${String(p.weight).replace('.', ',')} kg` : p.storage ? `${p.storage} GB` : '—'), (p) => (p.weight ? -p.weight : p.storage ?? 0)],
      ['Calificación', (p) => `${p.rating} ★`, (p) => p.rating],
    ];
    const bestName = [...ps].sort((a, b) => b.rating * 1e7 - b.price - (a.rating * 1e7 - a.price))[0];
    content = (
      <>
        <p>Así se comparan. En verde, el mejor valor de cada fila:</p>
        <div className="table-scroll">
          <table className="mini-table">
            <thead><tr><th /> {ps.map((p) => <th key={p.id}>{shortName(p)}</th>)}</tr></thead>
            <tbody>
              {rows.map(([label, get, score]) => {
                const best = score ? Math.max(...ps.map(score)) : null;
                return (
                  <tr key={label}>
                    <th>{label}</th>
                    {ps.map((p) => <td key={p.id} className={score && score(p) === best ? 'is-best' : ''}>{get(p)}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="msg__note"><Icon name="sparkles" size={14} /> Recomiendo {shortName(bestName)}: el mejor equilibrio entre calificación y precio.</p>
      </>
    );
  }

  if (m.type === 'cuotas') {
    const p = getProduct(m.id);
    const n = plan[m.key] ?? 12;
    content = (
      <div className="simulator">
        <h3><Icon name="card" size={16} /> Simulador de cuotas</h3>
        <small className="muted">{shortName(p)} · {money(p.price)}</small>
        <div className="msg__chips">
          {[6, 12, 24, 36].map((k) => (
            <button key={k} type="button" className={`chip${n === k ? ' chip--active' : ''}`} onClick={() => setPlan({ ...plan, [m.key]: k })}>{k} cuotas</button>
          ))}
        </div>
        <p className="simulator__value"><small>{n} cuotas de</small> <strong>{money(cuota(p.price, n))}</strong></p>
        <small className="muted">Valor de referencia sin intereses. El valor final depende de tu banco.</small>
      </div>
    );
  }

  if (m.type === 'order') {
    const o = m.order;
    content = (
      <>
        <p>Tu pedido <strong>{o.id}</strong> está <strong>{ORDER_STATES[o.status]}</strong>.</p>
        <p>Fecha estimada: {longDate(new Date(o.eta))}.</p>
        <Link to="/mis-pedidos" className="chip">Ver detalle, factura o reportar un problema</Link>
      </>
    );
  }

  return (
    <div className="msg msg--bot">
      <span className="msg__avatar"><Icon name="sparkles" size={14} /></span>
      <div className="msg__bubble">{content}</div>
    </div>
  );
}
