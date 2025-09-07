import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function TurfDetails() {
  const { id } = useParams();
  const [turf, setTurf] = useState(null);
  useEffect(() => {
    // Fetch turf details and slots from API
    setTurf({
      id, name: "Green Valley", location: "City Center",
      slots: [{ id: 100, time: "8:00 - 9:00 AM" }, { id: 101, time: "9:00 - 10:00 AM" }]
    });
  }, [id]);
  if (!turf) return <div>Loading...</div>;
  return (
    <div>
      <h2>{turf.name}</h2>
      <p>{turf.location}</p>
      <h3>Book a Slot:</h3>
      <ul>
        {turf.slots.map(slot => (
          <li key={slot.id}>
            {slot.time} <Link to={`/book/${slot.id}`}>Book</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
