import { useState, useEffect } from 'react'

export default function Header({ cartCount, cartPop }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="topbar">
        <div className="container">
          <div className="usp">
            <span>Frete grátis acima de R$199</span>
            <span>3x sem juros</span>
            <span>Produtos sem os 18 principais alergênicos</span>
          </div>
        </div>
      </div>
      <div className="container navwrap">
        <a href="#" className="brand" aria-label="Pronutrition">
          <img src="/assets/Logo%20Pronutrition-novo-05.png" alt="Pronutrition" loading="eager" decoding="async" />
          <span className="brand-name">Pronutrition</span>
        </a>
        <nav className="nav" aria-label="Navegação principal">
          <button
            className="nav-toggle"
            aria-expanded={open ? 'true' : 'false'}
            aria-controls="nav-list"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
          <ul id="nav-list" className={`nav-list ${open ? 'open' : ''}`}>
            <li><a href="#produtos">Produtos</a></li>
            <li><a href="#categorias">Categorias</a></li>
            <li><a href="#ofertas">Ofertas</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        <div className="actions">
          <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
            <input type="search" placeholder="Buscar produtos" aria-label="Buscar" />
          </form>
          <a href="#" className="action">Conta</a>
          <a href="#cart" className={`action cart ${cartPop ? 'pop' : ''}`} aria-label="Carrinho"><span>{cartCount}</span></a>
        </div>
      </div>
    </header>
  )
}
