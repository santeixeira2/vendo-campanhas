import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye, Clock, Menu, X } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';

  const scrollToSection = (id) => {
    if (!isHome) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`} id="site-header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" id="header-logo">
          <div className="header__logo-icon">
            <Eye size={20} />
          </div>
          <div className="header__logo-text">
            <span>Vendo</span>
            <span>Campanhas</span>
          </div>
        </Link>

        <nav className={`header__nav ${mobileOpen ? 'header__nav--open' : ''}`} id="main-nav">
          {isHome ? (
            <>
              <button className="header__nav-link" onClick={() => scrollToSection('historia')}>
                Nossa História
              </button>
              <button className="header__nav-link" onClick={() => scrollToSection('projetos')}>
                Projetos
              </button>
              <button className="header__nav-link" onClick={() => scrollToSection('contato')}>
                Contato
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="header__nav-link">Nossa História</Link>
              <Link to="/" className="header__nav-link">Projetos</Link>
              <Link to="/" className="header__nav-link">Contato</Link>
            </>
          )}
        </nav>

        <div className="header__actions">
          <Link to="/simulador" className="header__cta" id="cta-simulador">
            <Clock size={16} />
            <span>Simular Orçamento</span>
          </Link>

          <button
            className="header__mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
