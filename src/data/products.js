// Catálogo mock local (sin backend). Precios en pesos colombianos, IVA incluido.
// Solo datos: la lógica de consulta está en services/productService.js.
import { slugify } from '../utils/format.js';

const COLOR_HEX = {
  'Azul oscuro': '#1f2a44', Lila: '#c9b6e4', Amarillo: '#f1e3a0', Negro: '#1d1d1f', Blanco: '#f4f4f4',
  Verde: '#a8d5ba', Grafito: '#4a4a4f', Gris: '#8e8e93', Menta: '#bfe6d3', Azul: '#5b8bd9',
  Rosado: '#f3c6d0', Plata: '#d9d9de', 'Titan Gray': '#6b6e70', Morado: '#7d5ba6', Transparente: '#eef2f0',
};

const colors = (...names) => names.map((name) => ({ name, hex: COLOR_HEX[name] ?? '#ccc' }));

// ---------- Celulares: modelo base × capacidad ----------
const PHONE_MODELS = [
  {
    brand: 'Samsung', model: 'Galaxy A55 5G', ram: 8, rating: 4.7, reviews: 128,
    colors: colors('Azul oscuro', 'Lila', 'Amarillo'),
    storages: { 128: [1349900, 1699900], 256: [1519900, 1899900] },
    soldOut: [{ color: 'Amarillo', storage: 128 }],
    specs: { Pantalla: '6,6" Super AMOLED, 120 Hz', Procesador: 'Exynos 1480 Octa-core', 'Cámara principal': '50 MP + 12 MP + 5 MP', 'Cámara frontal': '32 MP', Batería: '5.000 mAh · Carga rápida 25 W', 'Sistema operativo': 'Android 14' },
    ref: 'SM-A556E', featured: true,
  },
  {
    brand: 'Samsung', model: 'Galaxy A35 5G', ram: 8, rating: 4.6, reviews: 204,
    colors: colors('Lila', 'Azul oscuro'),
    storages: { 128: [1049900, 1299900], 256: [1199900, 1499900] },
    specs: { Pantalla: '6,6" Super AMOLED, 120 Hz', Procesador: 'Exynos 1380', 'Cámara principal': '50 MP + 8 MP + 5 MP', 'Cámara frontal': '13 MP', Batería: '5.000 mAh · 25 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Samsung', model: 'Galaxy A25 5G', ram: 6, rating: 4.5, reviews: 156,
    colors: colors('Azul', 'Negro'),
    storages: { 128: [849900, 1049900], 256: [949900, 1199900] },
    specs: { Pantalla: '6,5" Super AMOLED, 120 Hz', Procesador: 'Exynos 1280', 'Cámara principal': '50 MP + 8 MP + 2 MP', 'Cámara frontal': '13 MP', Batería: '5.000 mAh · 25 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Samsung', model: 'Galaxy S24 FE', ram: 8, rating: 4.8, reviews: 76,
    colors: colors('Grafito', 'Azul', 'Menta'),
    storages: { 256: [2799900, 3499900], 512: [3199900, 3999900] },
    specs: { Pantalla: '6,7" Dynamic AMOLED 2X, 120 Hz', Procesador: 'Exynos 2400e', 'Cámara principal': '50 MP + 12 MP + 8 MP', 'Cámara frontal': '10 MP', Batería: '4.700 mAh · 25 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Samsung', model: 'Galaxy S24 Ultra', ram: 12, rating: 4.9, reviews: 98,
    colors: colors('Negro', 'Gris'),
    storages: { 256: [4999900, 6299900], 512: [5699900, 6999900] },
    specs: { Pantalla: '6,8" Dynamic AMOLED 2X, 120 Hz', Procesador: 'Snapdragon 8 Gen 3', 'Cámara principal': '200 MP + 50 MP + 12 MP + 10 MP', 'Cámara frontal': '12 MP', Batería: '5.000 mAh · 45 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Samsung', model: 'Galaxy Z Flip6', ram: 12, rating: 4.7, reviews: 33,
    colors: colors('Menta', 'Azul', 'Amarillo'),
    storages: { 256: [4499900, 5999900] },
    specs: { Pantalla: '6,7" plegable Dynamic AMOLED', Procesador: 'Snapdragon 8 Gen 3', 'Cámara principal': '50 MP + 12 MP', 'Cámara frontal': '10 MP', Batería: '4.000 mAh · 25 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Xiaomi', model: 'Redmi Note 13 Pro', ram: 8, rating: 4.6, reviews: 311,
    colors: colors('Negro', 'Morado'),
    storages: { 256: [1249900, 1599900], 512: [1449900, 1799900] },
    specs: { Pantalla: '6,67" AMOLED, 120 Hz', Procesador: 'Helio G99 Ultra', 'Cámara principal': '200 MP + 8 MP + 2 MP', 'Cámara frontal': '16 MP', Batería: '5.000 mAh · 67 W', 'Sistema operativo': 'Android 13' },
  },
  {
    brand: 'Xiaomi', model: 'Redmi Note 13', ram: 8, rating: 4.5, reviews: 503,
    colors: colors('Azul', 'Negro', 'Verde'),
    storages: { 128: [799900, 999900], 256: [899900, 1099900] },
    specs: { Pantalla: '6,67" AMOLED, 120 Hz', Procesador: 'Snapdragon 685', 'Cámara principal': '108 MP + 8 MP + 2 MP', 'Cámara frontal': '16 MP', Batería: '5.000 mAh · 33 W', 'Sistema operativo': 'Android 13' },
  },
  {
    brand: 'Xiaomi', model: 'Redmi 13C', ram: 8, rating: 4.4, reviews: 512,
    colors: colors('Verde', 'Negro'),
    storages: { 128: [549900, 699900], 256: [599900, 799900] },
    specs: { Pantalla: '6,74" IPS, 90 Hz', Procesador: 'Helio G85', 'Cámara principal': '50 MP + 2 MP', 'Cámara frontal': '8 MP', Batería: '5.000 mAh · 18 W', 'Sistema operativo': 'Android 13' },
  },
  {
    brand: 'Xiaomi', model: '14T', ram: 12, rating: 4.7, reviews: 45,
    colors: colors('Titan Gray', 'Negro', 'Azul'),
    storages: { 256: [2399900, 2999900], 512: [2699900, 3299900] },
    specs: { Pantalla: '6,67" AMOLED, 144 Hz', Procesador: 'Dimensity 8300 Ultra', 'Cámara principal': '50 MP + 50 MP + 12 MP', 'Cámara frontal': '32 MP', Batería: '5.000 mAh · 67 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Xiaomi', model: '14 Ultra', ram: 16, rating: 4.9, reviews: 21,
    colors: colors('Negro', 'Blanco'),
    storages: { 512: [5999900, 7499900] },
    specs: { Pantalla: '6,73" AMOLED LTPO, 120 Hz', Procesador: 'Snapdragon 8 Gen 3', 'Cámara principal': '4 × 50 MP Leica', 'Cámara frontal': '32 MP', Batería: '5.000 mAh · 90 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Xiaomi', model: 'POCO X6 Pro 5G', ram: 8, rating: 4.6, reviews: 167,
    colors: colors('Amarillo', 'Negro', 'Gris'),
    storages: { 256: [1449900, 1899900], 512: [1649900, 2099900] },
    specs: { Pantalla: '6,67" AMOLED, 120 Hz', Procesador: 'Dimensity 8300 Ultra', 'Cámara principal': '64 MP + 8 MP + 2 MP', 'Cámara frontal': '16 MP', Batería: '5.000 mAh · 67 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Apple', model: 'iPhone 15', ram: 6, rating: 4.8, reviews: 342,
    colors: colors('Negro', 'Rosado', 'Azul', 'Verde'),
    storages: { 128: [3699900, 4299900], 256: [4299900, 4899900] },
    specs: { Pantalla: '6,1" Super Retina XDR', Procesador: 'A16 Bionic', 'Cámara principal': '48 MP + 12 MP', 'Cámara frontal': '12 MP', Batería: 'Hasta 20 h de video · USB-C', 'Sistema operativo': 'iOS 17' },
  },
  {
    brand: 'Apple', model: 'iPhone 15 Pro', ram: 8, rating: 4.9, reviews: 187,
    colors: colors('Negro', 'Blanco', 'Gris'),
    storages: { 256: [5499900, 6299900], 512: [6399900, 7199900] },
    specs: { Pantalla: '6,1" Super Retina XDR ProMotion', Procesador: 'A17 Pro', 'Cámara principal': '48 MP + 12 MP + 12 MP', 'Cámara frontal': '12 MP', Batería: 'Hasta 23 h de video · USB-C', 'Sistema operativo': 'iOS 17' },
  },
  {
    brand: 'Apple', model: 'iPhone 13', ram: 4, rating: 4.7, reviews: 421,
    colors: colors('Negro', 'Blanco', 'Azul'),
    storages: { 128: [2599900, 2999900] },
    specs: { Pantalla: '6,1" Super Retina XDR', Procesador: 'A15 Bionic', 'Cámara principal': '12 MP + 12 MP', 'Cámara frontal': '12 MP', Batería: 'Hasta 19 h de video', 'Sistema operativo': 'iOS 17' },
  },
  {
    brand: 'Motorola', model: 'Moto G84 5G', ram: 8, rating: 4.4, reviews: 88,
    colors: colors('Azul', 'Negro'),
    storages: { 256: [999900, 1299900] },
    specs: { Pantalla: '6,55" pOLED, 120 Hz', Procesador: 'Snapdragon 695', 'Cámara principal': '50 MP + 8 MP', 'Cámara frontal': '16 MP', Batería: '5.000 mAh · 30 W', 'Sistema operativo': 'Android 13' },
  },
  {
    brand: 'Motorola', model: 'Edge 50 Fusion', ram: 8, rating: 4.5, reviews: 64,
    colors: colors('Rosado', 'Azul'),
    storages: { 256: [1399900, 1799900] },
    specs: { Pantalla: '6,7" pOLED, 144 Hz', Procesador: 'Snapdragon 7s Gen 2', 'Cámara principal': '50 MP + 13 MP', 'Cámara frontal': '32 MP', Batería: '5.000 mAh · 68 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Motorola', model: 'Moto G24', ram: 4, rating: 4.2, reviews: 130,
    colors: colors('Gris', 'Verde'),
    storages: { 128: [499900, 649900] },
    specs: { Pantalla: '6,56" IPS, 90 Hz', Procesador: 'Helio G85', 'Cámara principal': '50 MP + 2 MP', 'Cámara frontal': '8 MP', Batería: '5.000 mAh · 15 W', 'Sistema operativo': 'Android 14' },
  },
  {
    brand: 'Honor', model: 'Magic6 Lite 5G', ram: 8, rating: 4.5, reviews: 52,
    colors: colors('Negro', 'Verde'),
    storages: { 256: [1299900, 1699900] },
    specs: { Pantalla: '6,78" AMOLED curva, 120 Hz', Procesador: 'Snapdragon 6 Gen 1', 'Cámara principal': '108 MP + 5 MP + 2 MP', 'Cámara frontal': '16 MP', Batería: '5.300 mAh · 35 W', 'Sistema operativo': 'Android 13' },
  },
  {
    brand: 'Honor', model: 'X8b', ram: 8, rating: 4.3, reviews: 77,
    colors: colors('Plata', 'Negro'),
    storages: { 256: [849900, 1099900] },
    specs: { Pantalla: '6,7" AMOLED, 90 Hz', Procesador: 'Snapdragon 680', 'Cámara principal': '108 MP + 5 MP + 2 MP', 'Cámara frontal': '50 MP', Batería: '4.500 mAh · 35 W', 'Sistema operativo': 'Android 13' },
  },
];

const phones = PHONE_MODELS.flatMap((m) =>
  Object.entries(m.storages).map(([storage, [price, oldPrice]]) => {
    const st = Number(storage);
    const color = m.colors[0].name;
    const name = `Celular ${m.brand === 'Apple' ? '' : m.brand + ' '}${m.model} ${st}GB${m.ram >= 8 && m.brand !== 'Apple' ? ` ${m.ram}GB RAM` : ''} ${color}`.replace(/\s+/g, ' ');
    return {
      id: slugify(`${m.brand} ${m.model} ${st}gb`),
      family: slugify(`${m.brand} ${m.model}`),
      category: 'celulares',
      brand: m.brand,
      model: m.model,
      name,
      price,
      oldPrice,
      rating: m.rating,
      reviews: m.reviews,
      storage: st,
      ram: m.ram,
      colors: m.colors,
      storages: Object.keys(m.storages).map(Number),
      variantPrices: Object.fromEntries(Object.entries(m.storages).map(([k, v]) => [k, v])),
      soldOut: m.soldOut ?? [],
      ref: m.ref ?? `REF-${slugify(m.model).toUpperCase().slice(0, 8)}`,
      specs: {
        Pantalla: m.specs.Pantalla,
        Procesador: m.specs.Procesador,
        'Memoria RAM': `${m.ram} GB`,
        Almacenamiento: `${st} GB${m.brand === 'Samsung' && m.model.startsWith('Galaxy A') ? ' (ampliable con microSD)' : ''}`,
        'Cámara principal': m.specs['Cámara principal'],
        'Cámara frontal': m.specs['Cámara frontal'],
        Batería: m.specs.Batería,
        'Sistema operativo': m.specs['Sistema operativo'],
      },
      featured: m.featured && st === 256,
    };
  })
);

// ---------- Otras categorías ----------
const other = (category, brand, name, price, oldPrice, rating, reviews, extra = {}) => ({
  id: slugify(`${brand} ${name}`),
  category,
  brand,
  name,
  price,
  oldPrice,
  rating,
  reviews,
  colors: extra.colors ?? colors('Negro'),
  specs: extra.specs ?? {},
  storages: [],
  ...extra,
});

const others = [
  other('computadores', 'Lenovo', 'Portátil IdeaPad Slim 3 Intel Core i5 16GB RAM 512GB SSD', 2399900, 3199900, 4.7, 87, {
    ram: 16, storage: 512, weight: 1.6, cpu: 'Core i5', tags: ['programar', 'video', 'liviano', 'estudio'],
    specs: { Pantalla: '15,6" Full HD', Procesador: 'Intel Core i5-12450H', 'Memoria RAM': '16 GB', Almacenamiento: '512 GB SSD', Peso: '1,6 kg', 'Sistema operativo': 'Windows 11 Home' },
  }),
  other('computadores', 'ASUS', 'Portátil Vivobook 15 AMD Ryzen 5 8GB RAM 512GB SSD', 1899900, 2399900, 4.5, 140, {
    ram: 8, storage: 512, weight: 1.7, cpu: 'Ryzen 5', tags: ['estudio', 'oficina'],
    specs: { Pantalla: '15,6" Full HD', Procesador: 'AMD Ryzen 5 7520U', 'Memoria RAM': '8 GB', Almacenamiento: '512 GB SSD', Peso: '1,7 kg', 'Sistema operativo': 'Windows 11 Home' },
  }),
  other('computadores', 'Acer', 'Portátil Aspire 5 Intel Core i7 16GB RAM 1TB SSD', 2999900, 3799900, 4.6, 66, {
    ram: 16, storage: 1024, weight: 1.8, cpu: 'Core i7', tags: ['programar', 'video', 'potente'],
    specs: { Pantalla: '15,6" Full HD IPS', Procesador: 'Intel Core i7-1355U', 'Memoria RAM': '16 GB', Almacenamiento: '1 TB SSD', Peso: '1,8 kg', 'Sistema operativo': 'Windows 11 Home' },
  }),
  other('computadores', 'HP', 'Portátil Victus Gaming 15 Ryzen 7 16GB RAM RTX 4050', 3899900, 4999900, 4.7, 59, {
    ram: 16, storage: 512, weight: 2.3, cpu: 'Ryzen 7', tags: ['gamer', 'video', 'potente'],
    specs: { Pantalla: '15,6" 144 Hz', Procesador: 'AMD Ryzen 7 7840HS', 'Memoria RAM': '16 GB', Almacenamiento: '512 GB SSD', 'Tarjeta gráfica': 'RTX 4050 6 GB', Peso: '2,3 kg' },
  }),
  other('computadores', 'Apple', 'MacBook Air 13" Chip M2 8GB RAM 256GB SSD', 4299900, 5199900, 4.9, 211, {
    ram: 8, storage: 256, weight: 1.24, cpu: 'Apple M2', tags: ['liviano', 'estudio', 'video'],
  }),
  other('televisores', 'LG', 'Televisor LG 55" UHD 4K Smart TV ThinQ AI', 1959900, 2799900, 4.7, 211),
  other('televisores', 'Samsung', 'Televisor Samsung 65" Crystal UHD 4K', 2699900, 3599900, 4.6, 180),
  other('televisores', 'Sony', 'Televisor Sony 55" Bravia 4K Google TV', 2899900, 3699900, 4.8, 95),
  other('audio', 'Sony', 'Audífonos inalámbricos Sony WH-CH720N Noise Cancelling', 489900, 649900, 4.7, 64),
  other('audio', 'JBL', 'Parlante Bluetooth JBL Flip 6 Resistente al agua', 449900, 599900, 4.8, 276, { colors: colors('Negro', 'Azul', 'Rosado') }),
  other('audio', 'Apple', 'AirPods Pro (2.ª generación) con estuche USB-C', 1049900, 1249900, 4.9, 154, { colors: colors('Blanco') }),
  other('audio', 'Samsung', 'Audífonos Galaxy Buds FE Grafito', 279900, 399900, 4.6, 142, { colors: colors('Grafito', 'Blanco') }),
  other('audio', 'LG', 'Barra de sonido LG S40T 300 W Bluetooth', 599900, 899900, 4.5, 41),
  other('videojuegos', 'Sony', 'Consola PlayStation 5 Slim 1TB Edición Digital', 2549900, 2899900, 4.9, 198, { colors: colors('Blanco') }),
  other('videojuegos', 'Microsoft', 'Consola Xbox Series S 512GB', 1599900, 1999900, 4.7, 133, { colors: colors('Blanco') }),
  other('videojuegos', 'Nintendo', 'Consola Nintendo Switch OLED', 1749900, 1999900, 4.8, 175, { colors: colors('Blanco') }),
  other('electrodomesticos', 'Samsung', 'Nevera Samsung No Frost 382 L Inverter', 2699900, 3399900, 4.6, 74, { colors: colors('Plata') }),
  other('electrodomesticos', 'LG', 'Lavadora LG Carga Superior 19 kg Inverter', 1899900, 2399900, 4.7, 92, { colors: colors('Gris') }),
  other('smart-home', 'Amazon', 'Parlante inteligente Echo Dot 5.ª gen con Alexa', 229900, 299900, 4.6, 302, { colors: colors('Negro', 'Azul') }),
  other('smart-home', 'Xiaomi', 'Cámara de seguridad Xiaomi C300 2K Wi-Fi', 169900, 229900, 4.5, 118, { colors: colors('Blanco') }),
  other('camaras', 'Sony', 'Cámara Sony Alpha ZV-E10 con lente 16-50 mm', 3299900, 3899900, 4.8, 37),
  other('camaras', 'GoPro', 'Cámara de acción GoPro HERO12 Black', 1899900, 2299900, 4.7, 58),
  other('accesorios', 'Samsung', 'Funda protectora Galaxy A55 Transparente', 69900, 89900, 4.5, 58, { colors: colors('Transparente'), compatible: 'samsung-galaxy-a55-5g' }),
  other('accesorios', 'Samsung', 'Cargador Samsung 25W USB-C Carga rápida', 89900, 119900, 4.8, 301, { colors: colors('Blanco', 'Negro'), compatible: 'samsung' }),
  other('accesorios', 'Anker', 'Power bank Anker 20.000 mAh Carga rápida', 169900, 229900, 4.7, 118),
  other('smartwatch', 'Samsung', 'Reloj inteligente Galaxy Watch6 44mm Grafito', 899900, 1399900, 4.6, 91, { colors: colors('Grafito', 'Plata') }),
  other('smartwatch', 'Apple', 'Apple Watch SE 44mm GPS', 1299900, 1499900, 4.8, 120, { colors: colors('Negro', 'Plata') }),
  other('tablets', 'Samsung', 'Tablet Galaxy Tab A9+ 11" 128GB Wi-Fi', 999900, 1299900, 4.6, 140, { colors: colors('Grafito', 'Plata') }),
  other('tablets', 'Apple', 'iPad 10.ª generación 10,9" 64GB Wi-Fi', 2099900, 2399900, 4.8, 210, { colors: colors('Azul', 'Plata') }),
];

export const PRODUCTS = [...phones, ...others];

const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
const byIds = (ids) => ids.map(getProduct).filter(Boolean);

// Selecciones de la home (mismo orden que el mockup)
export const DAILY_DEALS = byIds([
  'samsung-galaxy-a55-5g-256gb',
  'apple-iphone-15-128gb',
  'lenovo-portatil-ideapad-slim-3-intel-core-i5-16gb-ram-512gb-ssd',
  'lg-televisor-lg-55-uhd-4k-smart-tv-thinq-ai',
  'sony-audifonos-inalambricos-sony-wh-ch720n-noise-cancelling',
]);

export const BEST_SELLERS = byIds([
  'xiaomi-redmi-note-13-256gb',
  'sony-consola-playstation-5-slim-1tb-edicion-digital',
  'jbl-parlante-bluetooth-jbl-flip-6-resistente-al-agua',
  'apple-airpods-pro-2-generacion-con-estuche-usb-c',
  'samsung-reloj-inteligente-galaxy-watch6-44mm-grafito',
]);

export const CART_RECOMMENDATIONS = byIds([
  'samsung-funda-protectora-galaxy-a55-transparente',
  'samsung-audifonos-galaxy-buds-fe-grafito',
  'jbl-parlante-bluetooth-jbl-flip-6-resistente-al-agua',
  'samsung-reloj-inteligente-galaxy-watch6-44mm-grafito',
  'anker-power-bank-anker-20-000-mah-carga-rapida',
]);

export const relatedTo = (product, n = 5) => {
  const accessories = PRODUCTS.filter(
    (p) => p.category === 'accesorios' && (p.compatible === product.family || p.compatible === slugify(product.brand))
  );
  const sameCat = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id && p.family !== product.family
  ).sort((a, b) => (b.brand === product.brand) - (a.brand === product.brand) || Math.abs(a.price - product.price) - Math.abs(b.price - product.price));
  const audio = PRODUCTS.filter((p) => p.category === 'audio' && p.brand === product.brand);
  const list = [sameCat[0], ...accessories, ...audio, ...sameCat.slice(1)].filter(Boolean);
  return [...new Map(list.map((p) => [p.family ?? p.id, p])).values()].slice(0, n);
};
