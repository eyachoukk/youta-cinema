import MovieCard from './MovieCard';

/** Grille responsive de cartes de films. */
export default function MovieGrid({ movies, numbered = true }) {
  return (
    <ul className="movie-grid">
      {movies.map((movie, index) => (
        <li key={movie.id} className="movie-grid__item" style={{ '--delay': `${Math.min(index, 12) * 45}ms` }}>
          <MovieCard movie={movie} index={numbered ? index : undefined} />
        </li>
      ))}
    </ul>
  );
}
