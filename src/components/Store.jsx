import { Link } from "react-router-dom";
import FeaturedCarousel from "./FeaturedCarousel";
import { useGame } from "../context/GameContext";
import "./Store.css";

export default function Store() {
  const { filteredGames, addToCart } = useGame();

  return (
    <div className="store-page">

      {/* Featured section title */}
      <h2 className="store-title">FEATURED & RECOMMENDED</h2>

      {/* Featured Carousel goes here */}
      <FeaturedCarousel />

      {/* Game Grid */}
      <div className="game-grid">
        {filteredGames.map((game) => (
          <div key={game.id} className="game-card">
            <Link to={`/game/${game.id}`}>
              <img src={game.image} alt={game.title} />
            </Link>

            <div className="game-info">
              <h3>{game.title}</h3>
              <p>{game.genre}</p>

              <div className="game-bottom">
                <span className="price">${game.price.toFixed(2)}</span>
                <button onClick={() => addToCart(game)}>Add to Cart</button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
