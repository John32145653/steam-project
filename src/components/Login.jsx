import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!username.trim() || !password.trim()) return;

    login(username.trim());
    navigate("/");
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Sign in to Steam</h2>

        <form onSubmit={handleSubmit}>
          <label>Steam account name</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />

          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}

