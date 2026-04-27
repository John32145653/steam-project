import "./Library.css";
import { useGame } from "../context/GameContext";

export default function Library() {
  const { library } = useGame();

  return (
    <div className="library-page">
      <h2>Your Library</h2>
      {library.length === 0 ? (
        <p>You don't own any games yet.</p>
      ) : (
        <div className="library-grid">
          {library.map((game) => (
            <div key={game.id} className="library-item">
              <img src={game.image} alt={game.title} />
              <div className="library-info">
                <h3>{game.title}</h3>
                <p>{game.genre}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
