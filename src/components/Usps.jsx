export default function Usps() {
  return (
    <section className="usps">
      <div className="container usps-grid">
        <div className="usp-card">
          <div className="icon">🚚</div>
          <div className="text">
            <h3>Frete grátis</h3>
            <p>Para compras acima de R$199 em regiões selecionadas.</p>
          </div>
        </div>
        <div className="usp-card">
          <div className="icon">💳</div>
          <div className="text">
            <h3>3x sem juros</h3>
            <p>Parcele seus pedidos com praticidade.</p>
          </div>
        </div>
        <div className="usp-card">
          <div className="icon">✅</div>
          <div className="text">
            <h3>Sem alergênicos</h3>
            <p>Formulações sem os 18 principais alergênicos.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
