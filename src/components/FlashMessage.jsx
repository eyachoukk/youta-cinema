import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';

/**
 * Message de confirmation affiché après une action réussie
 * (ajout, modification, suppression). Le texte est transmis
 * par la navigation : navigate('/films', { state: { flash: '...' } }).
 */
export default function FlashMessage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const flash = location.state?.flash;
    if (!flash) return;
    setMessage(flash);
    // On retire le message de l'historique pour qu'il ne réapparaisse pas après un rafraîchissement
    navigate(`${location.pathname}${location.search}`, { replace: true, state: null });
  }, [location, navigate]);

  // Disparition automatique après 5 secondes
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(null), 5000);
    return () => clearTimeout(timer);
  }, [message]);

  if (!message) return null;

  return (
    <div className="flash" role="status" aria-live="polite">
      <CheckCircle2 size={20} aria-hidden="true" />
      <span>{message}</span>
      <button type="button" onClick={() => setMessage(null)} aria-label="Fermer le message">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
