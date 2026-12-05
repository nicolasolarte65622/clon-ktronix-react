// Datos de navegación: menú, grupos del card sorting, beneficios, footer.

/** Barra de categorías bajo el header (igual a los mockups). */
export const NAV_LINKS = [
  { label: 'Celulares', to: '/categoria/celulares' },
  { label: 'Computadores', to: '/categoria/computadores' },
  { label: 'Televisores', to: '/categoria/televisores' },
  { label: 'Audio', to: '/categoria/audio' },
  { label: 'Videojuegos', to: '/categoria/videojuegos' },
  { label: 'Electrodomésticos', to: '/categoria/electrodomesticos' },
  { label: 'Smart Home', to: '/categoria/smart-home' },
  { label: 'Cámaras', to: '/categoria/camaras' },
  { label: 'Accesorios', to: '/categoria/accesorios' },
  { label: 'Ofertas', to: '/categoria/ofertas', highlight: true },
];

/** Los 6 grupos del card sorting (megamenú "Categorías"). */
export const MENU_GROUPS = [
  {
    title: 'Tecnología personal',
    icon: 'phone',
    items: [
      { label: 'Celulares', to: '/categoria/celulares' },
      { label: 'Portátiles', to: '/categoria/computadores' },
      { label: 'Tablets', to: '/categoria/tablets' },
      { label: 'Smartwatch', to: '/categoria/smartwatch' },
      { label: 'Cámaras', to: '/categoria/camaras' },
    ],
  },
  {
    title: 'Entretenimiento',
    icon: 'tv',
    items: [
      { label: 'Televisores', to: '/categoria/televisores' },
      { label: 'Barras de sonido', to: '/categoria/audio' },
      { label: 'Audífonos', to: '/categoria/audio' },
      { label: 'Parlantes', to: '/categoria/audio' },
      { label: 'Consolas', to: '/categoria/videojuegos' },
    ],
  },
  {
    title: 'Hogar',
    icon: 'home',
    items: [
      { label: 'Neveras', to: '/categoria/electrodomesticos' },
      { label: 'Lavadoras', to: '/categoria/electrodomesticos' },
      { label: 'Smart Home', to: '/categoria/smart-home' },
    ],
  },
  {
    title: 'Accesorios',
    icon: 'plug',
    items: [
      { label: 'Cargadores', to: '/categoria/accesorios' },
      { label: 'Fundas', to: '/categoria/accesorios' },
    ],
  },
  {
    title: 'Ofertas y beneficios',
    icon: 'tag',
    items: [
      { label: 'Ofertas del día', to: '/categoria/ofertas' },
      { label: 'Marcas', to: '/buscar?q=' },
      { label: 'Cuotas sin interés', to: '/info/cuotas' },
      { label: 'Envío gratis', to: '/info/envios' },
    ],
  },
  {
    title: 'Mi cuenta y ayuda',
    icon: 'user',
    items: [
      { label: 'Mis pedidos', to: '/mis-pedidos' },
      { label: 'Seguimiento de pedido', to: '/mis-pedidos' },
      { label: 'Facturas', to: '/mis-pedidos' },
      { label: 'Garantías', to: '/info/garantias' },
      { label: 'Favoritos', to: '/favoritos' },
      { label: 'Tiendas físicas', to: '/info/tiendas' },
      { label: 'Centro de ayuda', to: '/info/ayuda' },
    ],
  },
];

/** Nombre visible de cada categoría (para títulos y migas de pan). */
export const CATEGORY_NAMES = {
  celulares: 'Celulares',
  computadores: 'Computadores',
  televisores: 'Televisores',
  audio: 'Audio',
  videojuegos: 'Videojuegos',
  electrodomesticos: 'Electrodomésticos',
  'smart-home': 'Smart Home',
  camaras: 'Cámaras',
  accesorios: 'Accesorios',
  tablets: 'Tablets',
  smartwatch: 'Smartwatch',
  ofertas: 'Ofertas',
};

/** Celulares con las fotos más fieles al modelo (para banner y categorías). */
const LAPTOP_SHOWCASE = ['apple-macbook-air-13-chip-m2-8gb-ram-256gb-ssd', 'hp-portatil-victus-gaming-15-ryzen-7-16gb-ram-rtx-4050', 'asus-portatil-vivobook-15-amd-ryzen-5-8gb-ram-512gb-ssd', 'acer-portatil-aspire-5-intel-core-i7-16gb-ram-1tb-ssd'];
const SMART_HOME_SHOWCASE = ['xiaomi-camara-de-seguridad-xiaomi-c300-2k-wi-fi', 'lg-televisor-lg-55-uhd-4k-smart-tv-thinq-ai', 'samsung-tablet-galaxy-tab-a9-11-128gb-wi-fi'];
const PHONE_SHOWCASE = ['samsung-galaxy-a55-5g', 'apple-iphone-15', 'samsung-galaxy-s24-ultra', 'samsung-galaxy-z-flip6', 'motorola-moto-g84-5g', 'apple-iphone-15-pro'];

/** Círculos de "Explora por categorías". Sin "showcase" usan las fotos de su categoría. */
export const HOME_CATEGORIES = [
  { label: 'Celulares', slug: 'celulares', icon: 'phone', showcase: { products: PHONE_SHOWCASE } },
  { label: 'Computadores', slug: 'computadores', icon: 'laptop', showcase: { products: LAPTOP_SHOWCASE } },
  { label: 'Televisores', slug: 'televisores', icon: 'tv' },
  { label: 'Audio', slug: 'audio', icon: 'headphones' },
  { label: 'Videojuegos', slug: 'videojuegos', icon: 'gamepad' },
  { label: 'Electrodomésticos', slug: 'electrodomesticos', icon: 'fridge' },
  { label: 'Smart Home', slug: 'smart-home', icon: 'home', showcase: { products: SMART_HOME_SHOWCASE } },
  { label: 'Accesorios', slug: 'accesorios', icon: 'plug', showcase: { products: ['anker-power-bank-anker-20-000-mah-carga-rapida', 'samsung-funda-protectora-galaxy-a55-transparente'] } },
];

export const TOPBAR_MESSAGES = [
  'Envío gratis a todo el país en compras desde $99.900',
  'Paga hasta en 36 cuotas',
  'Retira gratis en tienda',
];

export const BENEFITS = [
  { icon: 'truck', title: 'Envío gratis', text: 'En compras desde $99.900' },
  { icon: 'card', title: 'Hasta 36 cuotas', text: 'Con tarjetas participantes' },
  { icon: 'pin', title: 'Retira en tienda', text: 'Gratis y en pocas horas' },
  { icon: 'shield', title: 'Garantía oficial', text: 'Productos 100% originales' },
];

export const HERO_SLIDES = [
  {
    tag: 'Días tecno',
    title: 'Hasta 40% de descuento en tecnología',
    text: 'Celulares, portátiles, televisores y más. Solo por tiempo limitado.',
    cta: 'Ver ofertas',
    to: '/categoria/ofertas',
    icon: 'laptop',
    showcase: { products: ['apple-macbook-air-13-chip-m2-8gb-ram-256gb-ssd', 'sony-consola-playstation-5-slim-1tb-edicion-digital', 'samsung-galaxy-s24-ultra', 'apple-airpods-pro-2-generacion-con-estuche-usb-c', 'samsung-reloj-inteligente-galaxy-watch6-44mm-grafito'] },
  },
  {
    tag: 'Semana celular',
    title: 'Celulares 5G desde $899.900',
    text: 'Estrena con hasta 36 cuotas sin interés y envío gratis.',
    cta: 'Ver celulares',
    to: '/categoria/celulares',
    icon: 'phone',
    showcase: { products: PHONE_SHOWCASE },
  },
  {
    tag: 'Hogar inteligente',
    title: 'Tu casa conectada con 25% menos',
    text: 'Asistentes, cámaras y bombillos inteligentes.',
    cta: 'Descubrir',
    to: '/categoria/smart-home',
    icon: 'home',
    showcase: { products: SMART_HOME_SHOWCASE },
  },
  {
    tag: 'Audio',
    title: 'Sonido sin cables, precio sin enredos',
    text: 'Audífonos y parlantes con hasta 36% de descuento.',
    cta: 'Ver audio',
    to: '/categoria/audio',
    icon: 'headphones',
    showcase: { category: 'audio' },
  },
];

export const SIDE_PROMOS = [
  { title: 'Portátiles', text: 'Desde $1.299.900', to: '/categoria/computadores', dark: true, showcase: { products: LAPTOP_SHOWCASE } },
  { title: 'Smart TV 55"', text: 'Hasta 30% de descuento', to: '/categoria/televisores', showcase: { category: 'televisores' } },
];

/** Marcas de la cinta de logos (los logos los baja `npm run logos` a public/marcas/). */
export const BRANDS = ['Samsung', 'Apple', 'Xiaomi', 'Motorola', 'Lenovo', 'HP', 'ASUS', 'Acer', 'LG', 'Sony', 'JBL', 'Microsoft', 'Nintendo', 'Honor', 'Amazon', 'GoPro', 'Anker'];

export const FOOTER_COLUMNS = [
  {
    title: 'Nuestra compañía',
    links: [
      ['Quiénes somos', '/info/nosotros'],
      ['Nuestras tiendas', '/info/tiendas'],
      ['Trabaja con nosotros', '/info/empleo'],
      ['Blog de tecnología', '/info/blog'],
    ],
  },
  {
    title: 'Servicio al cliente',
    links: [
      ['Centro de ayuda', '/info/ayuda'],
      ['Rastrea tu pedido', '/mis-pedidos'],
      ['Garantías', '/info/garantias'],
      ['Cambios y devoluciones', '/info/devoluciones'],
    ],
  },
  {
    title: 'Políticas',
    links: [
      ['Términos y condiciones', '/info/terminos'],
      ['Política de privacidad', '/info/privacidad'],
      ['Tratamiento de datos', '/info/datos'],
      ['Política de envíos', '/info/envios'],
    ],
  },
];

export const CONTACT = ['Línea nacional: 01 8000 000 000', 'WhatsApp: 300 000 0000', 'Lunes a sábado 8:00 a.m. – 8:00 p.m.'];
export const SOCIAL = ['FB', 'IG', 'X', 'YT'];
export const PAYMENT_METHODS = ['Visa', 'Mastercard', 'PSE', 'Efectivo'];

/** Ciudades para la fecha estimada de entrega (RF-03): días mínimos y máximos. */
export const CITIES = [
  { name: 'Bogotá', min: 1, max: 2, stores: 18 },
  { name: 'Medellín', min: 2, max: 3, stores: 9 },
  { name: 'Cali', min: 2, max: 4, stores: 7 },
  { name: 'Barranquilla', min: 3, max: 5, stores: 5 },
  { name: 'Manizales', min: 2, max: 4, stores: 2 },
  { name: 'Pereira', min: 2, max: 4, stores: 2 },
  { name: 'Bucaramanga', min: 3, max: 5, stores: 3 },
  { name: 'Cartagena', min: 3, max: 6, stores: 3 },
  { name: 'Otro municipio', min: 5, max: 8, stores: 0 },
];

export const BANKS = ['Bancolombia', 'Banco de Bogotá', 'Davivienda', 'BBVA', 'Banco de Occidente', 'Nequi', 'Daviplata'];

// Los cupones de prueba están en services/pricing.js (COUPON_RULES).
export const FREE_SHIPPING_FROM = 99900;
export const SHIPPING_COST = 12900;
