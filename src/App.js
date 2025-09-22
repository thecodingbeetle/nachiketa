import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Profile() {
  const [username, setUsername] = React.useState("");
  const [profile, setProfile] = React.useState(null);

  const fetchProfile = async () => {
    if (!username) return;
    try {
      const res = await fetch(`https://lichess.org/api/user/${username}`);
      const data = await res.json();
      setProfile(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  return (
    <div>
      <h2>User Profile</h2>
      <input
        type="text"
        placeholder="Enter Lichess username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={fetchProfile}>Fetch Profile</button>
      {profile && (
        <div>
          <p>Name: {profile.username}</p>
          <p>Title: {profile.title || "None"}</p>
          <p>Followers: {profile.nbFollowers}</p>
          <p>Created: {new Date(profile.createdAt).toLocaleDateString()}</p>
        </div>
      )}
    </div>
  );
}

function Leaderboards() {
  const [players, setPlayers] = React.useState([]);

  React.useEffect(() => {
    fetch("https://lichess.org/api/player/top/10/blitz")
      .then((res) => res.json())
      .then((data) => setPlayers(data.users || []))
      .catch((err) => console.error("Error fetching leaderboards:", err));
  }, []);

  return (
    <div>
      <h2>Top Blitz Players</h2>
      <ul>
        {players.map((player) => (
          <li key={player.id}>
            {player.username} - Rating: {player.perfs.blitz.rating}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tournaments() {
  const [tournaments, setTournaments] = React.useState([]);

  React.useEffect(() => {
    fetch("https://lichess.org/api/tournament")
      .then((res) => res.text())
      .then((text) => {
        const lines = text.trim().split("\n");
        const data = lines.map((line) => JSON.parse(line));
        setTournaments(data);
      })
      .catch((err) => console.error("Error fetching tournaments:", err));
  }, []);

  return (
    <div>
      <h2>Ongoing Tournaments</h2>
      <ul>
        {tournaments.map((t) => (
          <li key={t.id}>
            {t.fullName} - {t.nbPlayers} players
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <nav style={{ margin: "20px" }}>
        <Link to="/profile">Profile</Link> |{" "}
        <Link to="/leaderboards">Leaderboards</Link> |{" "}
        <Link to="/tournaments">Tournaments</Link>
      </nav>
      <Routes>
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboards" element={<Leaderboards />} />
        <Route path="/tournaments" element={<Tournaments />} />
        <Route path="*" element={<Profile />} />
      </Routes>
    </Router>
  );
}
