import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <h1>No Favorite Movies ❤️</h1>
        <p>Add some movies from the Home page.</p>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <h1>My Favorites</h1>

      <div className="movies-grid">
        {favorites.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={movie.poster}
              alt={movie.title}
            />

            <div className="movie-card-content">
              <h3>{movie.title}</h3>

              <button
                className="remove-btn"
                onClick={() => toggleFavorite(movie)}
              >
                ❤️ Remove Favorite
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;