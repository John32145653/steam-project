import { useState } from "react";
import { useGame } from "../context/GameContext";

export default function ProfileSettings() {
  const { user, setUser } = useGame();

  const [username, setUsername] = useState(user.username);
  const [avatar, setAvatar] = useState(user.avatar);

  function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result);
    reader.readAsDataURL(file);
  }

  function saveChanges() {
    setUser({
      username,
      avatar
    });
  }

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Profile Settings</h2>

      <label>Username</label>
      <input
        style={{ display: "block", marginBottom: "10px" }}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label>Upload Avatar</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleAvatarUpload}
        style={{ display: "block", marginBottom: "10px" }}
      />

      {avatar && (
        <img
          src={avatar}
          alt="Preview"
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            marginBottom: 20,
            border: "3px solid #2a475e"
          }}
        />
      )}

      <button onClick={saveChanges}>Save</button>
    </div>
  );
}
