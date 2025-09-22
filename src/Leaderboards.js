import React, { useEffect, useState } from 'react';

const Leaderboards = () => {
  const [players, setPlayers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Use hardcoded leaderboard data for demonstration
    const mockUsers = [
      { id: 1, username: 'MagnusCarlsen', title: 'GM', rating: 2900 },
      { id: 2, username: 'Hikaru', title: 'GM', rating: 2850 },
      { id: 3, username: 'Firouzja2003', title: 'GM', rating: 2820 },
      { id: 4, username: 'DanielNaroditsky', title: 'GM', rating: 2780 },
      { id: 5, username: 'ChessQueen', title: 'GM', rating: 2750 },
    ];
    setPlayers(mockUsers);
    setLoading(false);
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto' }}>
      <h2>Leaderboards (Blitz)</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {!loading && !error && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>#</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Username</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Title</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Rating</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, idx) => (
              <tr key={player.id}>
                <td>{idx + 1}</td>
                <td>{player.username}</td>
                <td>{player.title || '-'}</td>
                <td>{player.perfs && player.perfs.blitz ? player.perfs.blitz.rating : player.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Leaderboards;
