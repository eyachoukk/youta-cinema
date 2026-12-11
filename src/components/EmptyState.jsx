import { Clapperboard } from 'lucide-react';

/** Bloc "rien à afficher" réutilisable (recherche vide, favoris vides, API vide...). */
export default function EmptyState({ kicker = 'Écran noir', title, text, icon: Icon = Clapperboard, children }) {
  return (
    <section className="state state--empty">
      <span className="state__icon" aria-hidden="true">
        <Icon size={28} />
      </span>
      <p className="state__kicker">{kicker}</p>
      <h2 className="state__title">{title}</h2>
      {text && <p className="state__text">{text}</p>}
      {children && <div className="state__actions">{children}</div>}
    </section>
  );
}
