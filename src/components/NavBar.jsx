import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useGame } from "../context/GameContext";
import "./NavBar.css";

export default function NavBar() {
  const { user, logout } = useAuth();
  const { cart, searchTerm, setSearchTerm } = useGame();
  const navigate = useNavigate();

  const cartCount = cart.length;

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="topbar">
      <div className="nav-left">
        <Link to="/">Featured Items</Link>
        <Link to="/">Games</Link>
        <Link to="/">Software</Link>
        <Link to="/">Hardware</Link>
        <Link to="/">Videos</Link>
        <Link to="/">News</Link>
        {user && <Link to="/library">For You</Link>}
      </div>

      <div className="nav-center">
        <input
          type="text"
          placeholder="search the store"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="nav-right">
        <Link to="/cart">CART ({cartCount})</Link>
        {user ? (
          <>
            <span className="username">{user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              LOG OUT
            </button>
          </>
        ) : (
          <Link to="/login">LOGIN</Link>
        )}
      </div>
    </div>
  );
}
