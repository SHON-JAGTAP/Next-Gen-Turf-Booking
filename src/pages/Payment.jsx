import React from 'react';
import { useParams } from 'react-router-dom';

export default function Payment() {
  const { bookingId } = useParams();

  const handlePayment = (e) => {
    e.preventDefault();
    // Integrate payment gateway (Razorpay/Stripe/PayPal API call)
    alert('Payment successful!');
  };

  return (
    <form onSubmit={handlePayment}>
      <h2>Payment</h2>
      <p>Booking ID: {bookingId}</p>
      {/* Add payment gateway widget here */}
      <button type="submit">Pay Now</button>
    </form>
  );
}
