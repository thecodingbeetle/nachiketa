import React, { useState } from 'react';


const Profile = () => {
  const [username, setUsername] = useState("");
  const [input, setInput] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setProfile(null);
    try {
      const res = await fetch(`https://lichess.org/api/user/${input}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setProfile(data);
      setUsername(input);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', textAlign: 'center' }}>
      <h2>User Profile</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Enter Lichess username"
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ padding: '0.5rem', width: '70%' }}
        />
        <button type="submit" style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>Search</button>
      </form>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {profile && (
        <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, marginTop: 16 }}>
          <img
            src={`https://lichess.org/api/user/${username}/avatar`}
            alt="Profile"
            style={{ width: 80, height: 80, borderRadius: '50%', marginBottom: 8 }}
            onError={e => { e.target.style.display = 'none'; }}
          />
          <h3>{profile.username}</h3>
          <p><b>Bio:</b> {profile.profile && profile.profile.bio ? profile.profile.bio : 'N/A'}</p>
          <p><b>Games played:</b> {profile.count && profile.count.all ? profile.count.all : 'N/A'}</p>
          <div>
            <b>Ratings:</b>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {profile.perfs && Object.entries(profile.perfs).map(([key, val]) => (
                val.rating ? <li key={key}>{key}: {val.rating}</li> : null
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
