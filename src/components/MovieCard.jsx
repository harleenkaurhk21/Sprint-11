"use client";

export default function MovieCard({ movie }) {
  if (!movie) {
    return null;
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/no-image.png";

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "N/A";

  const rating =
    movie.vote_average !== undefined &&
    movie.vote_average !== null
      ? movie.vote_average
      : "N/A";

  return (
    <article className="movie-card">
      <img
        src={posterUrl}
        alt={movie.title}
      />

      <h2>{movie.title}</h2>

      <p>
        Release Year: {releaseYear}
      </p>

      <p>
        Rating: {rating}
      </p>
    </article>
  );
}