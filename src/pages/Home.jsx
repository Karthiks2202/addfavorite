import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function Home() {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  const movies = [
    {
      id: 1,
      title: "Avatar",
      poster: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    },
    {
      id: 2,
      title: "Avengers Endgame",
      poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    },
    {
      id: 3,
      title: "Batman",
      poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    },
    {
      id: 4,
      title: "Joker",
      poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    },
    {
      id: 5,
      title: "Interstellar",
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      id: 6,
      title: "Inception",
      poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    },
  ];

  return (
    <div className="home-container">
      <h1 className="home-title">Movie App</h1>

      <div className="movies-grid">
        {movies.map((movie) => {
          const isFavorite = favorites.some(
            (fav) => fav.id === movie.id
          );

          return (
            <div key={movie.id} className="movie-card">
              <img
                src={movie.poster}
                alt={movie.title}
              />

              <div className="movie-card-content">
                <h3>{movie.title}</h3>

                <button
                  onClick={() => toggleFavorite(movie)}
                  className={
                    isFavorite ? "remove-btn" : "fav-btn"
                  }
                >
                  {isFavorite
                    ? "❤️ Remove Favorite"
                    : "🤍 Add Favorite"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;