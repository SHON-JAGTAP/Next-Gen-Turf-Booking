
import React, { useEffect, useState } from 'react';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    // Fetch user's bookings from API
    setBookings([
      { id: 201, turf: "Green Valley", time: "8:00 - 9:00 AM" }
    ]);
  }, []);
  return (
    <div>
      <h2>My Bookings</h2>
      <ul>
        {bookings.map(b => (
          <li key={b.id}>{b.turf} – {b.time}</li>
        ))}
      </ul>
    </div>
  );
}
