/**
 * États de chargement sous forme de squelettes (skeletons).
 * variant : "grid" (cartes), "details" (fiche film) ou "form" (formulaire).
 */
export default function Loading({ variant = 'grid', count = 8, label = 'Chargement en cours…' }) {
  return (
    <div className={`loading loading--${variant}`} role="status" aria-live="polite">
      <span className="visually-hidden">{label}</span>

      {variant === 'grid' && (
        <div className="movie-grid" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton skeleton--poster" />
              <div className="skeleton skeleton--line skeleton--short" />
              <div className="skeleton skeleton--line skeleton--title" />
              <div className="skeleton skeleton--line" />
            </div>
          ))}
        </div>
      )}

      {(variant === 'details' || variant === 'form') && (
        <div className="skeleton-details" aria-hidden="true">
          <div className="skeleton skeleton--poster" />
          <div className="skeleton-details__text">
            <div className="skeleton skeleton--line skeleton--short" />
            <div className="skeleton skeleton--headline" />
            <div className="skeleton skeleton--headline skeleton--short" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        </div>
      )}
    </div>
  );
}
