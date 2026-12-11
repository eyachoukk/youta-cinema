import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo variant="light" size={52} />
          <p className="footer__tagline">
            Une revue de cinéma à feuilleter&nbsp;: des films, des auteurs, et la place pour les vôtres.
          </p>
        </div>

        <nav className="footer__col" aria-label="Plan du site">
          <h2 className="footer__title">Rubriques</h2>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/films">Catalogue</Link></li>
            <li><Link to="/favoris">Favoris</Link></li>
            <li><Link to="/films/ajouter">Ajouter un film</Link></li>
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">Colophon</h2>
          <ul>
            <li>Projet individuel — GLSI 2</li>
            <li>Framework web côté client&nbsp;: React.js</li>
            <li>Année universitaire 2026–2027</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {year} YOUTA-CINEMA</span>
        <span className="footer__mark" aria-hidden="true">— Fin de bobine —</span>
        <span>Données&nbsp;: API REST des films</span>
      </div>
    </footer>
  );
}
