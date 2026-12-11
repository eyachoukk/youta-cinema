/** Petites fonctions d'affichage partagées par plusieurs composants. */

/** 148 -> "2 h 28" */
export function formatDuration(minutes) {
  const total = Number(minutes);
  if (!Number.isFinite(total) || total <= 0) return '—';
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')}`;
}

/** 8.8 -> "8,8" (virgule française, une décimale) */
export function formatRating(note) {
  const value = Number(note);
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/** 3 -> "03" : numérotation façon sommaire de revue */
export function padIndex(index) {
  return String(index).padStart(2, '0');
}

/** Liste des genres distincts, triés par ordre alphabétique. */
export function getGenres(movies) {
  return [...new Set(movies.map((movie) => movie.genre).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'fr')
  );
}

/** Comparaison insensible à la casse et aux accents. */
export function normalize(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}
