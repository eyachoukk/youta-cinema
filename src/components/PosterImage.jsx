import { useEffect, useState } from 'react';
import { Film } from 'lucide-react';

/**
 * Affiche d'un film avec gestion des images cassées :
 * si l'URL ne charge pas, une affiche de remplacement stylisée est affichée
 * sans casser la mise en page (le ratio 2:3 est conservé par le parent).
 */
export default function PosterImage({ src, title, className = '', eager = false }) {
  const [failed, setFailed] = useState(!src);

  // Nouvelle URL => on retente le chargement
  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed) {
    return (
      <div className={`poster-fallback ${className}`} role="img" aria-label={`Affiche indisponible : ${title}`}>
        <Film size={28} aria-hidden="true" />
        <span className="poster-fallback__title">{title}</span>
        <span className="poster-fallback__note">Affiche indisponible</span>
      </div>
    );
  }

  return (
    <img
      className={`poster-img ${className}`}
      src={src}
      alt={`Affiche du film ${title}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
