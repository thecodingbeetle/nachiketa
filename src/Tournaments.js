import { useEffect, useState } from "react";

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://lichess.org/api/tournament")
      .then((res) => res.text())
      .then((text) => {
        const lines = text.split("\n").filter((line) => line.trim() !== "");
        const data = [];

        for (const line of lines) {
          try {
            data.push(JSON.parse(line));
          } catch (e) {
            console.warn("Skipping invalid line:", line);
          }
        }

        setTournaments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tournaments:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Ongoing Tournaments</h1>
      {loading ? (
        <p>Loading...</p>
      ) : tournaments.length === 0 ? (
        <p>No tournaments found (maybe none are running right now).</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tournaments.slice(0, 10).map((t, i) => (
            <li key={t.id || i} style={{ margin: "8px 0" }}>
              <a
                href={`https://lichess.org/tournament/${t.id}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontWeight: "bold",
                  textDecoration: "none",
                  color: "#0070f3",
                }}
              >
                {t.fullName || t.id}
              </a>{" "}
              — {t.nbPlayers || 0} players
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
