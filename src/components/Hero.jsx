export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner reveal-on-scroll">
        <div className="hero-text">
          <h1>Criando soluções para nutrir</h1>
          <p>Suplementos com qualidade premium e formulações alinhadas às normas da marca.</p>
          <div className="hero-cta">
            <a href="#produtos" className="btn primary">Comprar agora</a>
            <a href="#categorias" className="btn ghost">Explorar categorias</a>
          </div>
        </div>
        <div className="hero-art"></div>
      </div>
    </section>
  )
}
