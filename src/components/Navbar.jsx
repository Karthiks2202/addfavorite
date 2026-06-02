import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function Navbar() {
  const { favorites } =
    useContext(FavoritesContext);

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <Link to="/favorites">
        Favorites ({favorites.length})
      </Link>
    </nav>
  );
}

export default Navbar;