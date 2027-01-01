// src/components/layout/Header.jsx
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.jpg';
import { CONTACT, telUrl } from '../../config/site';
import useScrolledPast from '../../hooks/useScrolledPast';
import { trackContact } from '../../utils/metaPixel';
import HeaderNav from './HeaderNav';

export default function Header({ minimal = false }) {
  const scrolled = useScrolledPast(50);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  if (minimal) {
    return (
      <header className={scrolled ? 'headerMinimal scrolled' : 'headerMinimal'}>
        <Link id="logo" to="/" aria-label="Jubilamos – Inicio">
          <img src={logo} alt="Jubilamos" />
        </Link>
        <a
          href={telUrl}
          className="headerCallBtn"
          onClick={() => trackContact('phone_header')}
        >
          <span aria-hidden="true">📞</span> {CONTACT.phoneDisplay}
        </a>
      </header>
    );
  }

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="headerBar">
        <Link id="logo" to="/" aria-label="Jubilamos – Inicio">
          <img src={logo} alt="Jubilamos" />
        </Link>

        <button
          type="button"
          className="menuToggle"
          aria-expanded={menuOpen}
          aria-controls="mainNav"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      <HeaderNav open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
