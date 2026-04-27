import { useParams, Link } from "react-router-dom";
import { useGame } from "../context/GameContext";
import { useState } from "react";
import "./GameDetails.css";

export default function GameDetails() {
  const { id } = useParams();
  const {
    games,
    addToCart,
    gameData,
    likeGame,
    dislikeGame,
    addComment,
    user
  } = useGame();

  const game = games.find((g) => String(g.id) === String(id));

  const [commentText, setCommentText] = useState("");

  if (!game) {
    return <div className="details-page">Game not found.</div>;
  }

  // Pull community data for this game
  const data = gameData[game.id] || {
    likes: 0,
    dislikes: 0,
    comments: []
  };

  return (
    <div className="details-page">
      <div className="details-header">
        <img src={game.image || game.banner} alt={game.title} />

        <div className="details-info">
          <h2>{game.title}</h2>
          <p>{game.genre}</p>

          <p className="details-desc">{game.description}</p>

          <div className="details-bottom">
            <span className="price">
              {game.price === 0 ? "Free to Play" : `$${game.price.toFixed(2)}`}
            </span>

            <button onClick={() => addToCart(game)}>Add to Cart</button>

            <Link to="/cart" className="view-cart-link">
              View Cart
            </Link>
          </div>
        </div>
      </div>

      {/* ⭐ COMMUNITY FEEDBACK SECTION */}
      <div className="community-box">
        <h3>Community Feedback</h3>

        {/* Likes / Dislikes */}
        <div className="like-row">
          <button onClick={() => likeGame(game.id)}>👍 {data.likes}</button>
          <button onClick={() => dislikeGame(game.id)}>👎 {data.dislikes}</button>
        </div>

        {/* Comments */}
        <div className="comments-list">
          {data.comments.length === 0 ? (
            <p>No comments yet.</p>
          ) : (
            data.comments.map((c, index) => (
              <div key={index} className="comment">
                <strong>{c.user}</strong>
                <span>{new Date(c.date).toLocaleString()}</span>
                <p>{c.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Add Comment */}
        {user ? (
          <>
            <textarea
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />

            <button
              className="comment-btn"
              onClick={() => {
                if (commentText.trim() === "") return;
                addComment(game.id, user.username, commentText);
                setCommentText("");
              }}
            >
              Post Comment
            </button>
          </>
        ) : (
          <p className="login-hint">Log in to leave a comment.</p>
        )}
      </div>
    </div>
  );
}
