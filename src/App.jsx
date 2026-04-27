import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import Store from "./components/Store";
import GameDetails from "./components/GameDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Library from "./components/Library";
import Login from "./components/Login";
import GameView from "./components/GameView";
import ProfileSettings from "./components/ProfileSettings";

import { useAuth } from "./context/AuthContext";
import { useGame } from "./context/GameContext";

import HardwareSurvey from "./components/HardwareSurvey";
import { useEffect, useState } from "react";

import styles from "./App.module.css";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { showSurvey, setShowSurvey } = useGame();
  const { user } = useAuth();

  // ⭐ NEW: Anonymous user warning acknowledgment
  const [anonAck, setAnonAck] = useState(false);

  // ⭐ Prevent layout shift when survey is open
  useEffect(() => {
    document.body.style.overflow = showSurvey ? "hidden" : "auto";
  }, [showSurvey]);

  // ⭐ Show survey every 550 seconds (only for logged-in users)
  useEffect(() => {
    if (!user) return;

    const timer = setInterval(() => {
      setShowSurvey(true);
    }, 550 * 1000);

    return () => clearInterval(timer);
  }, [user]);

  // ⭐ If user is NOT logged in, show the warning screen
  if (!user && !anonAck) {
    return (
      <div
        style={{
          background: "#1b2838",
          color: "#c7d5e0",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <h2>Please log in to access your vertical bar</h2>

        <p style={{ maxWidth: "400px", marginTop: "10px" }}>
          Do not use your real username.  
          This is just a testing simulation.
        </p>

        <button
          onClick={() => setAnonAck(true)}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#2a475e",
            border: "1px solid #4b6f8a",
            color: "#c7d5e0",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          OK
        </button>
      </div>
    );
  }

  return (
    <div className={styles.appRoot}>

      {/* ⭐ Only show survey when logged in */}
      {user && showSurvey && (
        <HardwareSurvey onClose={() => setShowSurvey(false)} />
      )}

      <Sidebar />

      <div className={styles.mainContent}>
        <NavBar />

        <Routes>
          <Route path="/" element={<Store />} />
          <Route path="/game/:id" element={<GameDetails />} />
          <Route path="/view/:id" element={<GameView />} />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/library"
            element={
              <ProtectedRoute>
                <Library />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileSettings />
              </ProtectedRoute>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
