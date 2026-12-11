import { Search, X } from 'lucide-react';

/** Champ de recherche par titre (composant contrôlé). */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search-title" className="search-bar__label">
        Rechercher un titre
      </label>
      <div className="search-bar__field">
        <Search className="search-bar__icon" size={20} aria-hidden="true" />
        <input
          id="search-title"
          type="search"
          placeholder="Inception, Parasite, Amélie…"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete="off"
        />
        {value && (
          <button type="button" className="search-bar__clear" onClick={() => onChange('')} aria-label="Effacer la recherche">
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
