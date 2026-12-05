/** ProductLayout: galería a la izquierda + información y compra a la derecha; una columna en móvil. */
export default function ProductLayout({ breadcrumb, gallery, info, below, stickyBar }) {
  return (
    <div className="container product-page">
      {breadcrumb}
      <section className="card product-main">
        <div className="product-main__gallery">{gallery}</div>
        <div className="product-main__info">{info}</div>
      </section>
      {below}
      {stickyBar && <div className="sticky-buy">{stickyBar}</div>}
    </div>
  );
}
