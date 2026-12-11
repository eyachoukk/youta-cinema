import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Film } from 'lucide-react';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <section className="not-found container" aria-labelledby="nf-title">
      <div className="not-found__number" aria-hidden="true">
        4<span className="not-found__reel"><Film size={56} /></span>4
      </div>
      <div className="not-found__text">
        <p className="kicker">Bobine perdue</p>
        <h1 id="nf-title" className="not-found__title">Page introuvable</h1>
        <p className="not-found__lead">
          La page <code>{pathname}</code> n'existe pas, ou elle a été coupée au montage.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={18} aria-hidden="true" /> Retour à l'accueil
          </Link>
          <Link to="/films" className="btn btn--link">Voir le catalogue</Link>
        </div>
      </div>
    </section>
  );
}
