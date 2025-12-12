export default function Differentials() {
  return (
    <section className="diffs" id="diferenciais">
      <div className="container">
        <div className="section-head">
          <h2>Diferenciais</h2>
          <a href="#produtos" className="link">Conheça a linha</a>
        </div>
        <div className="diff-grid reveal-on-scroll">
          <div className="diff-card">
            <div className="diff-icon">🔬</div>
            <div className="diff-content">
              <h3>Inovação Científica</h3>
              <p>Formulações avançadas com foco em eficácia e qualidade.</p>
            </div>
          </div>
          <div className="diff-card">
            <div className="diff-icon">⚙️</div>
            <div className="diff-content">
              <h3>Tecnologia</h3>
              <p>Processos otimizados e rastreabilidade para confiança total.</p>
            </div>
          </div>
          <div className="diff-card">
            <div className="diff-icon">🍃</div>
            <div className="diff-content">
              <h3>Nutrição</h3>
              <p>Nutrir o corpo com géis e gomas pensados para o dia a dia.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
