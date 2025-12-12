export default function Categories() {
  return (
    <section className="categories" id="categorias">
      <div className="container">
        <div className="section-head">
          <h2>Categorias</h2>
          <a href="#" className="link">Ver todas</a>
        </div>
        <div className="category-grid reveal-on-scroll">
          <a className="category-card" href="#produtos">
            <div className="category-art category-art-1"></div>
            <div className="category-name">Vitaminas</div>
          </a>
          <a className="category-card" href="#produtos">
            <div className="category-art category-art-2"></div>
            <div className="category-name">Performance</div>
          </a>
          <a className="category-card" href="#produtos">
            <div className="category-art category-art-3"></div>
            <div className="category-name">Bem-estar</div>
          </a>
          <a className="category-card" href="#produtos">
            <div className="category-art category-art-4"></div>
            <div className="category-name">Kids</div>
          </a>
        </div>
      </div>
    </section>
  )
}
