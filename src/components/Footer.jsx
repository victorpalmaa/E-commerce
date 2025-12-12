export default function Footer() {
  return (
    <footer className="footer" id="sobre">
      <div className="container footer-grid">
        <div>
          <a href="#" className="brand" aria-label="Pronutrition">
            <img src="/assets/logo-PRONUTRITION-SIMBOLO.png" alt="Pronutrition" loading="lazy" decoding="async" />
            <span className="brand-name">Pronutrition</span>
          </a>
          <p>Suplementos com qualidade e transparência, seguindo rigorosamente as diretrizes da marca.</p>
        </div>
        <div>
          <h4>Institucional</h4>
          <ul>
            <li><a href="#">Sobre</a></li>
            <li><a href="#">Política de privacidade</a></li>
            <li><a href="#">Trocas e devoluções</a></li>
          </ul>
        </div>
        <div>
          <h4>Atendimento</h4>
          <ul>
            <li><a href="#">Central de ajuda</a></li>
            <li><a href="#">Fale conosco</a></li>
            <li><a href="#">Status do pedido</a></li>
          </ul>
        </div>
        <div>
          <h4>Receba novidades</h4>
          <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Seu e-mail" />
            <button className="btn primary">Assinar</button>
          </form>
        </div>
      </div>
      <div className="container footnote">
        <span>© 2025 PRO Nutrition. Todos os direitos reservados.</span>
      </div>
    </footer>
  )
}
