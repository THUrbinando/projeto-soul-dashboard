import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"

export function Header({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    } else if (onNavigate) {
      onNavigate(sectionId)
    }
    setMobileMenuOpen(false)
  }

  const scrollToTop = (e) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const handleComecarAgora = (e) => {
    e.preventDefault()
    navigate('/checkout?plano=profissional')
    setMobileMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="header-logo" onClick={scrollToTop}>
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="logo-text">S.O.U.L</span>
        </a>

        <nav className="nav-desktop">
          <a href="/" className="nav-link" onClick={scrollToTop}>Home</a>
          <a href="#sobre" className="nav-link" onClick={(e) => handleNavClick(e, 'sobre')}>Sobre Nos</a>
          <a href="#planos" className="nav-link" onClick={(e) => handleNavClick(e, 'planos')}>Planos</a>
          <button className="btn-primary" onClick={handleComecarAgora}>Comecar Agora</button>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="nav-mobile">
          <a href="/" className="nav-link" onClick={scrollToTop}>Home</a>
          <a href="#sobre" className="nav-link" onClick={(e) => handleNavClick(e, 'sobre')}>Sobre Nos</a>
          <a href="#planos" className="nav-link" onClick={(e) => handleNavClick(e, 'planos')}>Planos</a>
          <button className="btn-primary" onClick={handleComecarAgora}>Comecar Agora</button>
        </div>
      )}
    </header>
  )
}
