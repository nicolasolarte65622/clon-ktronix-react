/** CatalogLayout: FilterSidebar de 280 px + grilla de tarjetas (4 col. escritorio, 2 móvil). */
export default function CatalogLayout({ header, sidebar, toolbar, children }) {
  return (
    <div className="container catalog">
      {header}
      <div className="catalog__grid">
        {sidebar}
        <section className="catalog__content">
          {toolbar}
          {children}
        </section>
      </div>
    </div>
  );
}
