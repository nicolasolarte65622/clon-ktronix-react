import { useParams } from 'react-router-dom';
import Breadcrumb from '../components/molecules/Breadcrumb.jsx';
import Button from '../components/atoms/Button.jsx';
import { CITIES } from '../data/catalog.js';

// Páginas informativas simples (enlaces del footer y del menú "Mi cuenta y ayuda").
const PAGES = {
  tiendas: { title: 'Tiendas físicas', body: <ul className="info-list">{CITIES.filter((c) => c.stores).map((c) => <li key={c.name}><b>{c.name}</b>: {c.stores} tiendas · retiro gratis en 2 horas</li>)}</ul> },
  envios: { title: 'Envíos', body: <p>Envío gratis a todo el país en compras desde $99.900. En la ficha de cada producto verás la fecha estimada según tu ciudad.</p> },
  cuotas: { title: 'Cuotas sin interés', body: <p>Paga hasta en 36 cuotas sin interés con tarjetas participantes. El valor de la cuota aparece en cada producto y en el resumen del carrito.</p> },
  garantias: { title: 'Garantías', body: <p>Todos los productos tienen garantía oficial: 12 meses en celulares y 24 meses en otras categorías. Descarga tu factura en Mis pedidos y, si algo falla, usa «Reportar un problema».</p> },
  devoluciones: { title: 'Cambios y devoluciones', body: <p>Tienes 30 días para solicitar un cambio o devolución desde Mis pedidos.</p> },
  ayuda: { title: 'Centro de ayuda', body: <p>Escríbenos por WhatsApp al 300 000 0000 o llama a la línea nacional 01 8000 000 000, de lunes a sábado de 8:00 a.m. a 8:00 p.m. También puedes usar el Asistente IA.</p> },
};

export default function InfoPage() {
  const { slug } = useParams();
  const page = PAGES[slug] ?? { title: 'Página informativa', body: <p>Este contenido es de ejemplo en el prototipo académico.</p> };
  return (
    <div className="container section">
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: page.title }]} />
      <div className="card info">
        <h1>{page.title}</h1>
        {page.body}
        <Button to="/" variant="outline">Volver al inicio</Button>
      </div>
    </div>
  );
}
