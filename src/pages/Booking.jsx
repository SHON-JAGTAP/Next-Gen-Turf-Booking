import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleBooking = (e) => {
    e.preventDefault();
    // Call booking API here, get bookingId
    const bookingId = 101;
    navigate(`/payment/${bookingId}`);
  };

  return (
    <form onSubmit={handleBooking}>
      <h2>Confirm Booking</h2>
      {/* Add booking details here */}
      <button type="submit">Proceed to Payment</button>
    </form>
  );
}
