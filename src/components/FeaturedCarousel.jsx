// src/components/FeaturedCarousel.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useGame } from "../context/GameContext";
import styles from "./FeaturedCarousel.module.css";

export default function FeaturedCarousel() {
  const { games } = useGame();
  const [index, setIndex] = useState(0);

  // ensure index stays valid when games change
  useEffect(() => {
    if (!games || games.length === 0) {
      setIndex(0);
      return;
    }
    if (index >= games.length) setIndex(0);
  }, [games, index]);

  // autoplay
  useEffect(() => {
    if (!games || games.length <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (i === games.length - 1 ? 0 : i + 1));
    }, 6000);
    return () => clearInterval(t);
  }, [games]);

  if (!games || games.length === 0) {
    return (
      <div className={styles.carouselWrapper}>
        <div className={styles.loading}>Loading featured games...</div>
      </div>
    );
  }

  const game = games[index];

  function prev() {
    setIndex((i) => (i === 0 ? games.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === games.length - 1 ? 0 : i + 1));
  }

  return (
    <div className={styles.carouselWrapper}>
      <div className={styles.carousel}>
        <button className={`${styles.arrow} ${styles.left}`} onClick={prev} aria-label="Previous">
          ‹
        </button>

        <Link to={`/game/${game.id}`} className={styles.slide}>
          <img
            src={game.image || game.banner || game.background_image}
            alt={game.title}
            loading="lazy"
          />

          <div className={styles.infoBox}>
            <h2 className={styles.title}>{game.title}</h2>
            <div className={styles.metaRow}>
              <span className={styles.price}>
                {game.price === 0 ? "Free to Play" : `$${(game.price || 0).toFixed(2)}`}
              </span>
              {game.discount > 0 && <span className={styles.discount}>-{game.discount}%</span>}
            </div>
          </div>
        </Link>

        <button className={`${styles.arrow} ${styles.right}`} onClick={next} aria-label="Next">
          ›
        </button>
      </div>
    </div>
  );
}
