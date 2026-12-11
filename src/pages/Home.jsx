import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Heart, PenLine, Plus } from 'lucide-react';
import Logo from '../components/Logo';
import PosterImage from '../components/PosterImage';
import FavoriteButton from '../components/FavoriteButton';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useMovies } from '../hooks/useMovies';
import { formatDuration, formatRating, getGenres, padIndex } from '../utils/format';

const MONTH = new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

export default function Home() {
  const { movies, loading, error, refresh } = useMovies();

  // Films triés par note décroissante : le premier devient "le film à la une"
  const ranked = useMemo(() => [...movies].sort((a, b) => Number(b.note) - Number(a.note)), [movies]);
  const featured = ranked[0];
  const second = ranked[1];
  const selection = ranked.slice(1, 5);

  // Nombre de films par genre pour l'index de découverte
  const genreIndex = useMemo(
    () =>
      getGenres(movies).map((genre) => ({
        genre,
        count: movies.filter((movie) => movie.genre === genre).length,
      })),
    [movies]
  );

  return (
    <div className="home">
      {/* Bandeau "ours" de revue */}
      <div className="masthead container">
        <span>N° 01 — {MONTH}</span>
        <span className="masthead__center">La revue des films que l'on garde</span>
        <span>
          {loading
            ? '…'
            : error
              ? 'Catalogue indisponible'
              : `${movies.length} film${movies.length > 1 ? 's' : ''} au catalogue`}
        </span>
      </div>

      {/* HERO éditorial asymétrique */}
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero__text">
          <p className="kicker">Édito</p>
          <h1 id="hero-title" className="hero__title">
            Le cinéma
            <span className="hero__title-line hero__title-line--indent">
              <em>en pleine</em>
            </span>
            <span className="hero__title-line">page.</span>
          </h1>
          <p className="hero__lead">
            <span className="dropcap">Y</span>OUTA-CINEMA est un catalogue pensé comme une revue&nbsp;: on y feuillette
            les films, on lit leurs fiches, on garde ses préférés et on ajoute ceux qui manquent.
          </p>
          <div className="hero__actions">
            <Link to="/films" className="btn btn--primary">
              Explorer le catalogue <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/films/ajouter" className="btn btn--link">
              <Plus size={18} aria-hidden="true" /> Ajouter un film
            </Link>
          </div>
        </div>

        <div className="hero__visual">
          <span className="hero__vertical" aria-hidden="true">À la une — À la une</span>

          {loading && <div className="hero__poster hero__poster--main skeleton" aria-label="Chargement du film à la une" />}

          {!loading && error && (
            <div className="hero__placeholder">
              <Logo variant="light" showWordmark={false} size={64} />
              <p>Le film à la une n'a pas pu être chargé.</p>
              <button type="button" className="btn btn--light btn--sm" onClick={refresh}>Réessayer</button>
            </div>
          )}

          {!loading && !error && !featured && (
            <div className="hero__placeholder">
              <Logo variant="light" showWordmark={false} size={64} />
              <p>L'écran attend son premier film.</p>
              <Link to="/films/ajouter" className="btn btn--light btn--sm">Ajouter un film</Link>
            </div>
          )}

          {!loading && featured && (
            <>
              {second && (
                <Link to={`/films/${second.id}`} className="hero__poster hero__poster--back" tabIndex={-1} aria-hidden="true">
                  <PosterImage src={second.affiche} title={second.titre} eager />
                </Link>
              )}
              <Link to={`/films/${featured.id}`} className="hero__poster hero__poster--main">
                <PosterImage src={featured.affiche} title={featured.titre} eager />
              </Link>
              <div className="hero__caption">
                <p className="kicker kicker--light">Le film à la une</p>
                <h2 className="hero__caption-title">
                  <Link to={`/films/${featured.id}`}>{featured.titre}</Link>
                </h2>
                <p className="hero__caption-meta">
                  {featured.realisateur} · {featured.annee} · {formatDuration(featured.duree)}
                </p>
                <div className="hero__caption-foot">
                  <span className="rating-pill">
                    <strong>{formatRating(featured.note)}</strong>/10
                  </span>
                  <FavoriteButton movie={featured} />
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Bande défilante des genres */}
      {genreIndex.length > 0 && (
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...genreIndex, ...genreIndex].map(({ genre }, i) => (
              <span key={`${genre}-${i}`} className="ticker__item">
                {genre} <span className="ticker__star">✦</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Sommaire : présentation de la plateforme */}
      <section className="summary container" aria-labelledby="summary-title">
        <header className="section-head">
          <p className="kicker">Sommaire</p>
          <h2 id="summary-title" className="section-title">
            Trois gestes, <em>un seul écran.</em>
          </h2>
        </header>
        <ol className="summary__list">
          <li className="summary__item">
            <span className="summary__num">01</span>
            <Compass size={22} aria-hidden="true" />
            <h3>Découvrir</h3>
            <p>Recherchez un titre, filtrez par genre et lisez chaque fiche comme un article de revue.</p>
          </li>
          <li className="summary__item">
            <span className="summary__num">02</span>
            <PenLine size={22} aria-hidden="true" />
            <h3>Composer</h3>
            <p>Ajoutez un film, corrigez une fiche ou retirez-la&nbsp;: le catalogue est enregistré dans l'API.</p>
          </li>
          <li className="summary__item">
            <span className="summary__num">03</span>
            <Heart size={22} aria-hidden="true" />
            <h3>Garder</h3>
            <p>Un cœur suffit pour mettre un film de côté. Vos favoris restent là, même après fermeture.</p>
          </li>
        </ol>
      </section>

      {/* La sélection : films les mieux notés */}
      <section className="selection container" aria-labelledby="selection-title">
        <header className="section-head section-head--split">
          <div>
            <p className="kicker">La sélection</p>
            <h2 id="selection-title" className="section-title">
              Les mieux <em>notés</em>
            </h2>
          </div>
          <Link to="/films" className="btn btn--link">
            Tout le catalogue <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </header>

        {loading && <div className="selection__loading skeleton" aria-label="Chargement de la sélection" />}
        {!loading && error && <ErrorMessage message={error} onRetry={refresh} />}
        {!loading && !error && selection.length === 0 && (
          <EmptyState
            title="La sélection est encore vide"
            text="Dès que le catalogue comptera quelques films, les mieux notés apparaîtront ici."
          >
            <Link to="/films/ajouter" className="btn btn--primary">Ajouter un film</Link>
          </EmptyState>
        )}

        {!loading && !error && selection.length > 0 && (
          <ol className="selection__list">
            {selection.map((movie, index) => (
              <li key={movie.id} className={`selection__item ${index === 0 ? 'selection__item--lead' : ''}`}>
                <Link to={`/films/${movie.id}`} className="selection__link">
                  <span className="selection__rank">{padIndex(index + 2)}</span>
                  <span className="selection__poster">
                    <PosterImage src={movie.affiche} title={movie.titre} />
                  </span>
                  <span className="selection__text">
                    <span className="selection__genre">{movie.genre}</span>
                    <span className="selection__title">{movie.titre}</span>
                    <span className="selection__meta">
                      {movie.realisateur}, {movie.annee}
                    </span>
                    <span className="selection__note">
                      {formatRating(movie.note)}
                      <small>/10</small>
                    </span>
                  </span>
                  <ArrowUpRight className="selection__arrow" size={22} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Découverte par genre : un index typographique */}
      {!loading && !error && genreIndex.length > 0 && (
        <section className="genres container" aria-labelledby="genres-title">
          <header className="section-head">
            <p className="kicker">Index</p>
            <h2 id="genres-title" className="section-title">
              Feuilleter <em>par genre</em>
            </h2>
          </header>
          <ul className="genres__list">
            {genreIndex.map(({ genre, count }) => (
              <li key={genre}>
                <Link to={`/films?genre=${encodeURIComponent(genre)}`} className="genres__link">
                  <span className="genres__name">{genre}</span>
                  <span className="genres__dots" aria-hidden="true" />
                  <span className="genres__count">
                    {padIndex(count)} <span className="visually-hidden">film{count > 1 ? 's' : ''}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Appel à l'action final */}
      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <p className="kicker kicker--light">Courrier des lecteurs</p>
          <h2 id="cta-title" className="cta-band__title">
            Un film manque <em>à l'appel&nbsp;?</em>
          </h2>
          <div className="cta-band__actions">
            <Link to="/films/ajouter" className="btn btn--light">
              <Plus size={18} aria-hidden="true" /> Ajouter un film
            </Link>
            <Link to="/favoris" className="btn btn--outline-light">
              <Heart size={18} aria-hidden="true" /> Voir mes favoris
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
