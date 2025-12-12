import { useState, useRef, useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Usps from './components/Usps.jsx'
import Categories from './components/Categories.jsx'
import Featured from './components/Featured.jsx'
import Differentials from './components/Differentials.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const [cartPop, setCartPop] = useState(false)
  const popTimeoutRef = useRef(null)

  const handleAddToCart = () => {
    setCartCount((c) => c + 1)
    setCartPop(true)
    if (popTimeoutRef.current) clearTimeout(popTimeoutRef.current)
    popTimeoutRef.current = setTimeout(() => setCartPop(false), 450)
  }

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal-on-scroll'))
    if (!els.length) return
    const directionRef = { current: 'down' }
    const onScroll = () => {
      const y = window.scrollY
      directionRef.current = (onScroll.lastY ?? 0) > y ? 'up' : 'down'
      onScroll.lastY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target
          if (entry.isIntersecting) {
            el.style.setProperty('--revealY', directionRef.current === 'up' ? '-12px' : '12px')
            el.classList.add('is-visible')
          } else {
            el.classList.remove('is-visible')
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <Header cartCount={cartCount} cartPop={cartPop} />
      <main>
        <Hero />
        <Usps />
        <Categories />
        <Featured onAddToCart={handleAddToCart} />
        <Differentials />
      </main>
      <Footer />
    </>
  )
}
