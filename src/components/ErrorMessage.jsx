import { RefreshCw, WifiOff } from 'lucide-react';

/** Bloc d'erreur (API injoignable, erreur serveur...) avec bouton "Réessayer". */
export default function ErrorMessage({ title = 'La projection est interrompue', message, onRetry }) {
  return (
    <section className="state state--error" role="alert">
      <span className="state__icon" aria-hidden="true">
        <WifiOff size={28} />
      </span>
      <p className="state__kicker">Incident technique</p>
      <h2 className="state__title">{title}</h2>
      {message && <p className="state__text">{message}</p>}
      {onRetry && (
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          <RefreshCw size={16} aria-hidden="true" />
          Réessayer
        </button>
      )}
    </section>
  );
}
