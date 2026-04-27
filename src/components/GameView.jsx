import { useParams } from "react-router-dom";
import { useGame } from "../context/GameContext";
import { useState } from "react";

export default function GameView() {
  const { id } = useParams();
  const { games, gameData, likeGame, dislikeGame, addComment, user } = useGame();

  const game = games.find((g) => String(g.id) === String(id));
  const data = gameData[id] || { likes: 0, dislikes: 0, comments: [] };

  const [comment, setComment] = useState("");

  function handleComment() {
    if (!user?.username) return;
    if (!comment.trim()) return;

    addComment(id, user.username, comment.trim());
    setComment("");
  }

  function handleLike() {
    if (!user?.username) return;
    likeGame(id);
  }

  function handleDislike() {
    if (!user?.username) return;
    dislikeGame(id);
  }

  if (!game) {
    return (
      <div style={{ padding: 20, color: "white" }}>
        <h2>Game not found</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, color: "white" }}>
      <h2>{game.title}</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {(game.images || []).map((img, i) => (
          <img
            key={i}
            src={img}
            alt={game.title}
            style={{
              width: 200,
              height: 120,
              objectFit: "cover",
              borderRadius: 4,
            }}
          />
        ))}
      </div>

      <div style={{ marginBottom: 30 }}>
        <button onClick={handleLike}>👍 {data.likes}</button>
        <button onClick={handleDislike} style={{ marginLeft: 10 }}>
          👎 {data.dislikes}
        </button>
      </div>

      <div>
        <h3>Comments</h3>

        {!user?.username ? (
          <p style={{ color: "#66c0f4" }}>
            You must be logged in to comment.
          </p>
        ) : (
          <>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              style={{
                width: "100%",
                height: 80,
                marginBottom: 10,
                borderRadius: 4,
              }}
            />

            <button onClick={handleComment}>Post Comment</button>
          </>
        )}

        <div style={{ marginTop: 20 }}>
          {data.comments.map((c, i) => (
            <div
              key={i}
              style={{
                marginBottom: 15,
                padding: 10,
                background: "#16202d",
                borderRadius: 4,
              }}
            >
              <strong>{c.user}</strong>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}