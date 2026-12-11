import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Plus, X } from 'lucide-react';
import Logo from './Logo';
import { useFavorites } from '../hooks/useMovies';

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/films', label: 'Catalogue', end: false },
  { to: '/favoris', label: 'Favoris', end: false },
];

// "Catalogue" ne doit pas être actif sur la page "Ajouter un film" (/films/ajouter)
function linkClass(isActive, to, pathname, base = 'navbar__link') {
  const active = isActive && !(to === '/films' && pathname === '/films/ajouter');
  return active ? `${base} active` : base;
}

export default function Navbar() {
  const { count } = useFavorites();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Ferme le menu mobile à chaque changement de page
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Bloque le défilement de la page quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Ombre légère sous la barre après un petit défilement
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const counter = (
    <span className="nav-counter" aria-label={`${count} film${count > 1 ? 's' : ''} en favoris`}>
      {count}
    </span>
  );

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" aria-label="YOUTA-CINEMA, retour à l'accueil">
          <Logo size={38} />
        </Link>

        <nav className="navbar__nav" aria-label="Navigation principale">
          <ul className="navbar__links">
            {LINKS.map((link, index) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className={({ isActive }) => linkClass(isActive, link.to, location.pathname)}>
                  <span className="navbar__index">{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                  {link.to === '/favoris' && counter}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <NavLink to="/films/ajouter" className="btn btn--primary btn--sm navbar__cta">
            <Plus size={16} aria-hidden="true" />
            Ajouter un film
          </NavLink>

          <Link to="/favoris" className="navbar__fav-mobile" aria-label={`Favoris (${count})`}>
            <Heart size={20} aria-hidden="true" />
            {count > 0 && <span className="navbar__fav-badge">{count}</span>}
          </Link>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu plein écran pour mobile */}
      <div id="menu-mobile" className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`} hidden={!open}>
        {/* espace réservé : la barre (logo + bouton fermer) reste visible au-dessus du menu */}
        <div className="mobile-menu__top" aria-hidden="true" />
        <nav className="mobile-menu__nav container" aria-label="Navigation mobile">
          {LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => linkClass(isActive, link.to, location.pathname, 'mobile-menu__link')}
            >
              <span className="mobile-menu__index">{String(index + 1).padStart(2, '0')}</span>
              {link.label}
              {link.to === '/favoris' && <span className="mobile-menu__count">({count})</span>}
            </NavLink>
          ))}
          <NavLink to="/films/ajouter" className="mobile-menu__link mobile-menu__link--accent">
            <span className="mobile-menu__index">04</span>
            Ajouter un film
          </NavLink>
        </nav>
        <p className="mobile-menu__foot container">Revue de films — Saison 2026 / 2027</p>
      </div>
    </header>
  );
}
