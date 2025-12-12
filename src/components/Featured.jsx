const products = [
  {
    id: 'p1',
    name: 'Gel Energético Pro',
    price: 164.96,
    installments: '3x de R$ 54,99 sem juros',
    badges: ['free'],
  },
  {
    id: 'p2',
    name: 'Gomas Imunidade',
    price: 399.24,
    oldPrice: 449.24,
    installments: '3x de R$ 133,08 sem juros',
    badges: ['off', 'free'],
  },
  {
    id: 'p3',
    name: 'Suplemento Performance',
    price: 319.55,
    installments: '3x de R$ 106,52 sem juros',
    badges: [],
  },
  {
    id: 'p4',
    name: 'Gomas Kids',
    price: 199.90,
    oldPrice: 289.90,
    installments: '3x de R$ 66,63 sem juros',
    badges: ['off'],
  },
]

export default function Featured({ onAddToCart }) {
  return (
    <section className="featured" id="produtos">
      <div className="container">
        <div className="section-head">
          <h2>Produtos em destaque</h2>
          <a href="#" className="link">Ver todos</a>
        </div>
        <div className="product-grid reveal-on-scroll">
          {products.map((p, idx) => (
            <article key={p.id} className="product-card">
              <div className={`image`}>
                {p.badges.includes('off') && <div className="badge off">OFF</div>}
                {p.badges.includes('free') && <div className="badge free">Frete grátis</div>}
                <img
                  className="is-loading"
                  src={
                    idx === 0
                      ? '/assets/logo%20quadrado%20para%20avatar.png'
                      : idx === 1
                      ? '/assets/Logo%20Pronutrition-novo-05.png'
                      : idx === 2
                      ? '/assets/logo-PRONUTRITION-SIMBOLO.png'
                      : '/assets/logo%20quadrado%20para%20avatar.png'
                  }
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  onLoad={(e) => {
                    e.currentTarget.classList.remove('is-loading')
                    e.currentTarget.classList.add('loaded')
                  }}
                />
              </div>
              <h3 className="name">{p.name}</h3>
              <div className="price">
                {p.oldPrice && <span className="old">R$ {p.oldPrice.toFixed(2)}</span>}
                <span className="current">R$ {p.price.toFixed(2)}</span>
              </div>
              <div className="installments">{p.installments}</div>
              <button className="btn add-to-cart" onClick={onAddToCart}>Adicionar</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
