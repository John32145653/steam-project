// src/context/GameContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { fetchManyRAWGGames } from "../api/fetchGames";
import { games as localGames } from "../data/games"; // fallback/local seed

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const { user: authUser } = useAuth();

  // UI / app state
  const [cart, setCart] = useState([]);
  const [library, setLibrary] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [user, setUser] = useState({
    username: authUser?.username || "",
    avatar: "",
  });

  useEffect(() => {
    setUser((prev) => ({
      ...prev,
      username: authUser?.username || prev.username,
    }));
  }, [authUser]);

  // game data state (dynamic)
  const [games, setGames] = useState(localGames || []); // start with local seed, replaced by API results
  const [gamesLoading, setGamesLoading] = useState(false);
  const [gameData, setGameData] = useState({});

  // ⭐ NEW: Hardware Survey popup state
  const [showSurvey, setShowSurvey] = useState(true);

  // -------------------------
  // Cart / library functions
  // -------------------------
  function addToCart(game) {
    setCart((prev) => {
      const existing = prev.find((g) => g.id === game.id);
      if (existing) {
        return prev.map((g) => (g.id === game.id ? { ...g, quantity: g.quantity + 1 } : g));
      }
      return [...prev, { ...game, quantity: 1 }];
    });
  }

  function increaseQuantity(id) {
    setCart((prev) => prev.map((g) => (g.id === id ? { ...g, quantity: g.quantity + 1 } : g)));
  }

  function decreaseQuantity(id) {
    setCart((prev) =>
      prev
        .map((g) => (g.id === id ? { ...g, quantity: g.quantity - 1 } : g))
        .filter((g) => g.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((g) => g.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function completePurchase() {
    setLibrary((prevLib) => {
      const newGames = cart.filter((g) => !prevLib.find((libGame) => libGame.id === g.id));
      return [...prevLib, ...newGames];
    });
    setCart([]);
  }

  // -------------------------
  // Community functions
  // -------------------------
  function likeGame(id) {
    setGameData((prev) => ({
      ...prev,
      [id]: {
        likes: (prev[id]?.likes || 0) + 1,
        dislikes: prev[id]?.dislikes || 0,
        comments: prev[id]?.comments || [],
      },
    }));
  }

  function dislikeGame(id) {
    setGameData((prev) => ({
      ...prev,
      [id]: {
        dislikes: (prev[id]?.dislikes || 0) + 1,
        likes: prev[id]?.likes || 0,
        comments: prev[id]?.comments || [],
      },
    }));
  }

  function addComment(id, username, text) {
    setGameData((prev) => ({
      ...prev,
      [id]: {
        likes: prev[id]?.likes || 0,
        dislikes: prev[id]?.dislikes || 0,
        comments: [
          ...(prev[id]?.comments || []),
          {
            user: username,
            text,
            date: new Date().toISOString(),
          },
        ],
      },
    }));
  }

  // -------------------------
  // Search / filtered list
  // -------------------------
  const filteredGames = games.filter((g) =>
    g.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // -------------------------
  // Load many games from RAWG (fake API key allowed)
  // -------------------------
  useEffect(() => {
    let mounted = true;

    async function loadGames() {
      setGamesLoading(true);

      try {
        // Attempt to fetch many pages (5 pages x 40 = ~200 items)
        const rawgResults = await fetchManyRAWGGames(5);

        if (!mounted) return;

        // Keep only items with images to avoid duplicates/blank banners
        const withImages = rawgResults.filter((g) => g.image);

        // Enrich with fake price/discount if not present
        const enriched = withImages.map((g) => ({
          id: g.id,
          title: g.title || `Game ${g.id}`,
          image: g.image,
          banner: g.image,
          genres: g.genres || [],
          rating: g.rating || 0,
          // Fake pricing for development
          price: Number((Math.random() * 40 + 1).toFixed(2)), // $1 - $41
          discount: Math.random() > 0.75 ? Math.floor(Math.random() * 60) : 0,
        }));

        // If API returned nothing, keep local seed
        if (enriched.length === 0) {
          setGames(localGames || []);
        } else {
          setGames(enriched);
        }
      } catch (err) {
        console.error("Failed to load games from RAWG:", err);
        // fallback to local seed on error
        setGames(localGames || []);
      } finally {
        if (mounted) setGamesLoading(false);
      }
    }

    loadGames();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  // -------------------------
  // Expose context
  // -------------------------
  return (
    <GameContext.Provider
      value={{
        // games
        games,
        gamesLoading,
        filteredGames,

        // cart / library
        cart,
        library,
        addToCart,
        removeFromCart,
        clearCart,
        completePurchase,
        increaseQuantity,
        decreaseQuantity,

        // search / user
        searchTerm,
        setSearchTerm,
        user,
        setUser,

        // community
        gameData,
        likeGame,
        dislikeGame,
        addComment,

        // survey
        showSurvey,
        setShowSurvey,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
