// models/Booking.js
const db = require('../config/database');

class Booking {
  static async create(booking) {
    const sql = 'INSERT INTO Booking (user_id, slot_id, payment_status, booking_status) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(sql, [booking.user_id, booking.slot_id, booking.payment_status || 'pending', booking.booking_status || 'booked']);
    return result;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM Booking WHERE booking_id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
}

module.exports = Booking;
