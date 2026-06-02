import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  const isFavorite = favorites.some(
    (fav) => fav.id === movie.id
  );

  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <h3>{movie.title}</h3>

      <button
        className={isFavorite ? "remove-btn" : "fav-btn"}
        onClick={() => toggleFavorite(movie)}
      >
        {isFavorite
          ? "❤️ Remove Favorite"
          : "🤍 Add Favorite"}
      </button>
    </div>
  );
}

export default MovieCard;