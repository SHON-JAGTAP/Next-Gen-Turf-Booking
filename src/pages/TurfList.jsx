import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function TurfList() {
  const [turfs, setTurfs] = useState([]);
  useEffect(() => {
    // Fetch turf list from API
    setTurfs([
      { id: 1, name: "Green Valley", location: "City Center" },
      { id: 2, name: "Star Turf", location: "South Side" }
    ]);
  }, []);
  return (
    <div>
      <h2>Available Turfs</h2>
      <ul>
        {turfs.map(turf => (
          <li key={turf.id}>
            <Link to={`/turfs/${turf.id}`}>{turf.name}</Link> – {turf.location}
          </li>
        ))}
      </ul>
    </div>
  );
}
