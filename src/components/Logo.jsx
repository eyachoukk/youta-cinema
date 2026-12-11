/**
 * Logo YOUTA-CINEMA.
 * Monogramme : un cercle (l'objectif / la bobine) traversé par un "Y"
 * dont les deux branches s'ouvrent comme le faisceau d'un projecteur.
 *
 * Props :
 * - variant : "dark" (sur fond clair) ou "light" (sur fond sombre)
 * - showWordmark : affiche le nom à côté du monogramme
 * - size : taille du monogramme en pixels
 */
export default function Logo({ variant = 'dark', showWordmark = true, size = 40 }) {
  return (
    <span className={`logo logo--${variant}`}>
      <svg
        className="logo__mark"
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="YOUTA-CINEMA"
      >
        <circle className="logo__ring" cx="32" cy="32" r="29" fill="none" strokeWidth="2" />
        <circle className="logo__ring logo__ring--inner" cx="32" cy="32" r="23" fill="none" strokeWidth="0.8" />
        <path
          className="logo__beam"
          d="M17 16 L32 35 L47 16"
          fill="none"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path className="logo__stem" d="M32 35 V50" strokeWidth="4.5" strokeLinecap="round" />
        <circle className="logo__dot" cx="32" cy="9.5" r="2.2" />
      </svg>
      {showWordmark && (
        <span className="logo__wordmark" aria-hidden="true">
          <span className="logo__name">Youta</span>
          <span className="logo__sub">Cinema</span>
        </span>
      )}
    </span>
  );
}
