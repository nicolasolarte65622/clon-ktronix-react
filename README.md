# Clon Ktronix en React (proyecto académico)

Universidad de Caldas · Desarrollo Frontend.
Equipo: Jerónimo Jiménez Valencia, Camilo Salazar Zuluaga, Nicolás Olarte.

Solo frontend: no hay backend ni APIs. Los productos están en `src/data/` y el carrito,
favoritos, comparador y pedidos se guardan en el navegador (localStorage).

## Descargar el proyecto

- **Sin git:** en GitHub, botón verde **Code → Download ZIP**, y descomprime la carpeta.
- **Con git:** `git clone https://github.com/nicolasolarte65622/clon-ktronix-react.git`

Las fotos y los logos ya vienen incluidos: no hace falta correr `npm run fotos` ni `npm run logos`.

## Cómo correrlo

Requiere Node.js 18 o superior (descárgalo en nodejs.org, versión LTS).

En Windows, abre PowerShell dentro de la carpeta del proyecto y ejecuta:

```powershell
npm.cmd install
npm.cmd run dev
```

Luego abre http://localhost:5173 en el navegador.

> **Windows / PowerShell:** si aparece «la ejecución de scripts está deshabilitada», usa
> `npm.cmd` en lugar de `npm` (por ejemplo `npm.cmd install`, `npm.cmd run dev`), o abre la
> terminal «Símbolo del sistema» (cmd).

```bash
npm install
npm run dev      # abre http://localhost:5173
npm run build    # versión de producción en dist/
npm run preview  # sirve la carpeta dist/
npm run fotos    # descarga fotos libres de Wikimedia Commons (ver abajo)
npm run logos    # descarga los logos de las marcas (SVG) a public/marcas/
```

## Páginas (rutas)

| Ruta | Página |
|---|---|
| `/` | Home: banner, beneficios, categorías, Ofertas del día con contador, Semana Gamer, Lo más vendido, marcas |
| `/categoria/celulares` | Catálogo con filtros con conteo, chips, orden, vista grilla/lista, paginación y comparador (hasta 3) |
| `/producto/samsung-galaxy-a55-5g-256gb` | Ficha: galería, variantes de color y capacidad, entrega por ciudad, cuotas, garantía, specs, relacionados |
| `/carrito` | Carrito con pasos del checkout, resumen fijo y recomendaciones |
| `/checkout/envio` → `/checkout/pago` → `/checkout/confirmacion/:id` | Compra como invitado (7 campos), PSE / tarjeta / efectivo, confirmación |
| `/mis-pedidos` | Estado del pedido, factura descargable, garantía y "Reportar un problema" |
| `/favoritos`, `/buscar?q=` | Favoritos y búsqueda |

Además hay un **Asistente IA simulado** (botón flotante) con Recomendar, Comparar,
Cuotas y Mi pedido. Responde con reglas locales, sin llamar a ninguna API.

Datos de prueba: cupones `UCALDAS` (5 %) y `TECNO10` (10 %); tarjeta `4111 1111 1111 1111`.

## Estructura (Atomic Design + capas)

```
src/
  components/
    atoms/       Button (BtnPrimary/Outline/Icon), PriceTag, InputText, Checkbox, Select,
                 Badge (BadgeDiscount, BadgeCount), Chip, StarRating, Icon, Logo,
                 ImagePlaceholder, ProductImage
    molecules/   SearchBar, PriceBlock, QuantitySelector, VariantSelector, FilterGroup,
                 BenefitItem, Breadcrumb, Pagination, Countdown, CheckoutSteps, CitySelector,
                 RotatingImage
    organisms/   Header, Footer, ProductCard, FilterSidebar, ProductGallery, CartSummary,
                 HeroCarousel, BrandMarquee, CompareBar, DeliveryInfo, OrderTracker,
                 AssistantChat, Toast
    templates/   StoreLayout, CatalogLayout, ProductLayout, CheckoutLayout
  pages/         HomePage, CategoryPage, ProductPage, CartPage, ShippingPage, PaymentPage,
                 ConfirmationPage, OrdersPage, FavoritesPage, InfoPage, NotFoundPage
  context/       Un contexto por responsabilidad: Cart, Favorites, Compare, Orders, Checkout,
                 Location, Toast. AppProviders los compone e inyecta dependencias.
  hooks/         usePersistentState, useCatalogFilters, useAutoRotate
  services/      Lógica pura sin React: productService (repositorio), brandService, pricing, catalogFilters,
                 paymentMethods, shippingForm, orderService, delivery, assistantEngine,
                 invoiceService, storage
  data/          Solo datos mock: catalog.js, products.js, product-images.json
  styles/        tokens.css (variables) + un CSS por nivel de Atomic Design
```

## Principios SOLID aplicados

- **S · Responsabilidad única.** Cada pieza hace una sola cosa. Los componentes solo pintan; los
  cálculos viven en `services/` (por ejemplo `pricing.js` calcula el total, `catalogFilters.js`
  filtra y ordena, `assistantEngine.js` interpreta los mensajes del chat). El antiguo contexto
  global se dividió en siete contextos pequeños (carrito, favoritos, comparador, pedidos, checkout,
  ciudad y avisos). La URL de los filtros la maneja el hook `useCatalogFilters`.
- **O · Abierto/cerrado.** Se extiende agregando entradas, sin modificar código existente:
  un cupón nuevo es una línea en `COUPON_RULES`; un medio de pago nuevo es una entrada en
  `PAYMENT_METHODS` (con su validación y etiqueta); un orden nuevo es una entrada en
  `SORT_STRATEGIES`; un filtro nuevo es un predicado en `catalogFilters.js`.
- **L · Sustitución de Liskov.** `ProductImage` cumple el mismo contrato que `ImagePlaceholder`
  (si no hay foto o falla, muestra el marcador). `Button` se comporta igual como botón o como enlace
  (`to`), y todas sus variantes (`primary`, `outline`, `dark`…) son intercambiables.
- **I · Segregación de interfaces.** Cada componente usa solo el hook que necesita: `ProductCard`
  usa `useCart`, `useFavorites` y `useCompare`; `Header` no conoce los pedidos; `DeliveryInfo`
  solo usa `useLocationCity`.
- **D · Inversión de dependencias.** Los contextos dependen de abstracciones que se inyectan por
  props en `AppProviders`: `storage` (interfaz `{ get, set }`, hoy localStorage; existe
  `createMemoryStorage()` para pruebas) y `repository` (hoy `productService` con datos mock; se
  podría cambiar por una API sin tocar ningún componente).

## Fotos de productos

Las tarjetas muestran la foto si existe y, si no, el recuadro gris de los mockups.
Para descargar fotos con licencia libre de **Wikimedia Commons** (necesita internet):

```bash
npm run fotos
```

El script `scripts/descargar-fotos.mjs`:

- busca una foto por modelo y solo acepta licencias libres (CC0, CC BY, CC BY-SA, dominio público);
- exige que el título de la foto nombre el modelo exacto (un «Galaxy A34» no sirve para el A55, ni
  un «iPhone 15 Pro Max» para el iPhone 15); las fotos guardadas antes que no cumplan se reemplazan;
- espera 1,5 s entre peticiones y, si Wikimedia responde 429 (demasiadas peticiones), espera y
  reintenta solo;
- salta los productos que ya tienen foto, así que se puede correr varias veces para completar;
- guarda las imágenes en `public/productos/`, actualiza `src/data/product-images.json` y escribe
  `CREDITOS-FOTOS.md` con autor y licencia de cada una (hay que citarlos).

Opciones: `npm run fotos -- --force` vuelve a buscar todas; `npm run fotos -- --relaxed` acepta
fotos aunque el título no nombre el modelo exacto.

**Fijar una foto a mano:** busca la foto en commons.wikimedia.org, copia el nombre del archivo y
agrégalo en `scripts/fotos-manual.json`, por ejemplo
`"samsung-galaxy-a55-5g": "Nombre del archivo.jpg"`. La próxima vez que corras el script usará esa.
Para fotos propias, copia el archivo en `public/productos/` y agrégalo a `product-images.json`.

**Portada:** el banner, las promos laterales y los círculos de categorías muestran fotos que rotan
solas. Qué fotos salen en cada uno se elige en `src/data/catalog.js` (campo `showcase`).

## Logos de marcas y créditos

La cinta de «Marcas destacadas» usa los SVG de `public/marcas/` (los baja `npm run logos`).
Si una marca no tiene logo, se muestra su nombre. Créditos de fotos en
[CREDITOS-FOTOS.md](CREDITOS-FOTOS.md) y de logos en [CREDITOS-LOGOS.md](CREDITOS-LOGOS.md).
Fotos y logos vienen de Wikimedia Commons; los logos son marcas registradas de sus dueños y se usan
solo como referencia en este proyecto académico.

## Colores

La paleta está en `src/styles/tokens.css` (verde `#0F9D58` / `#0B7A43`, como en el informe
y los mockups). Cambiando esas variables cambia toda la tienda.

## Requisitos cubiertos

- RF-01: el resumen recalcula subtotal, descuentos, envío y total al instante.
- RF-02: compra como invitado, sin registro, formulario de envío de 7 campos con validación en línea.
- RF-03: fecha estimada de entrega según la ciudad, junto al botón de compra.
- RF-04: PSE, tarjeta y efectivo visibles en el resumen y en el paso de pago.
- RF-05: filtros con conteo, chips removibles, comparador de hasta 3 sin cambiar de pestaña; aviso si no hay resultados.
- RF-06: Mis pedidos con factura descargable (HTML imprimible / guardar como PDF) y garantía.
- RF-07: estados Confirmado → Despachado → En camino → Entregado y botón "Reportar un problema".
- RU-03: mobile first desde 360 px, zonas táctiles de 48 px, barra de compra fija abajo en móvil.
