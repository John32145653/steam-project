import { useState } from "react";
import { Link } from "react-router-dom";
import { useGame } from "../context/GameContext";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const { user } = useGame();
  const [giftOpen, setGiftOpen] = useState(false);

  return (
    <div className={styles.sidebar}>
      <div className={styles.profile}>
        <img
          src={user?.avatar || "/default-avatar.png"}
          alt={user?.username || "User Avatar"}
          onError={(e) => {
            e.currentTarget.src = "/default-avatar.png";
          }}
        />
        <h3>{user?.username || "Guest"}</h3>

        <Link className={styles.profileLink} to="/profile">
          Edit Profile
        </Link>
      </div>

      <div className={styles.sectionTitle}>STEAM</div>

      <button
        type="button"
        className={styles.itemButton}
        onClick={() => setGiftOpen((prev) => !prev)}
      >
        Gift Cards {giftOpen ? "▾" : "▸"}
      </button>

      {giftOpen && (
        <div className={styles.subMenu}>
          <Link className={styles.subItem} to="/gift-cards/steam-5">Steam Wallet - $5</Link>
          <Link className={styles.subItem} to="/gift-cards/steam-10">Steam Wallet - $10</Link>
          <Link className={styles.subItem} to="/gift-cards/steam-20">Steam Wallet - $20</Link>
          <Link className={styles.subItem} to="/gift-cards/steam-50">Steam Wallet - $50</Link>
          <Link className={styles.subItem} to="/gift-cards/steam-100">Steam Wallet - $100</Link>
          <Link className={styles.subItem} to="/gift-cards/steam-custom">Custom Amount</Link>
        </div>
      )}

      <div className={styles.sectionTitle}>RECOMMENDED</div>
      <Link className={styles.subItem} to="/recommended/friends">By Friends</Link>
      <Link className={styles.subItem} to="/recommended/curators">By Curators</Link>
      <Link className={styles.subItem} to="/recommended/tags">Tags</Link>

      <div className={styles.sectionTitle}>DISCOVERY QUEUES</div>
      <Link className={styles.subItem} to="/queue/recommendations">Recommendations</Link>
      <Link className={styles.subItem} to="/queue/new">New Releases</Link>

      <div className={styles.sectionTitle}>BROWSE CATEGORIES</div>
      <Link className={styles.subItem} to="/top-sellers">Top Sellers</Link>
      <Link className={styles.subItem} to="/new-releases">New Releases</Link>
      <Link className={styles.subItem} to="/upcoming">Upcoming</Link>
      <Link className={styles.subItem} to="/specials">Specials</Link>
      <Link className={styles.subItem} to="/vr">VR Titles</Link>
      <Link className={styles.subItem} to="/controller">Controller-Friendly</Link>
    </div>
  );
}
