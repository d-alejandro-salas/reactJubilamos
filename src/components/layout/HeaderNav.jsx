// src/components/layout/HeaderNav.jsx
import { NavLink } from 'react-router-dom';

// `to` = ruta interna (NavLink) · `href` = ancla dentro de la página (footer)
const NAV_ITEMS = [
  { label: 'JUBILATE', to: '/jubilaciones' },
  { label: 'HABER MENSUAL', to: '/reajustedehaberes' },
  { label: 'CONTACTANOS', href: '#socialNetworks' },
  { label: 'NOSOTROS', to: '/nosotros' },
  { label: 'SITIOS DE INTERÉS', href: '#links' },
];

export default function HeaderNav({ open = false, onNavigate }) {
  return (
    <nav id="mainNav" className={open ? 'isOpen' : ''} aria-label="Principal">
      <ul>
        {NAV_ITEMS.map(({ label, to, href }) => (
          <li key={label}>
            {to ? (
              <NavLink to={to} onClick={onNavigate}>
                {label}
              </NavLink>
            ) : (
              <a href={href} onClick={onNavigate}>
                {label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
