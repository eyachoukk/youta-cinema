/**
 * Filtre par genre sous forme de "pastilles" (boutons radio accessibles).
 * value === '' signifie "tous les genres".
 */
export default function GenreFilter({ genres, value, onChange, counts = {} }) {
  const options = [{ label: 'Tous', value: '' }, ...genres.map((genre) => ({ label: genre, value: genre }))];

  return (
    <fieldset className="genre-filter">
      <legend className="genre-filter__legend">Filtrer par genre</legend>
      <div className="genre-filter__list">
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label key={option.label} className={`genre-chip ${checked ? 'is-checked' : ''}`}>
              <input
                type="radio"
                name="genre"
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
              />
              <span>{option.label}</span>
              {option.value && counts[option.value] !== undefined && (
                <sup className="genre-chip__count">{counts[option.value]}</sup>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
