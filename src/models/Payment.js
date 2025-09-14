// models/Payment.js
const db = require('../config/database');

class Payment {
  static async create(payment) {
    const sql = 'INSERT INTO Payment (booking_id, amount, payment_method, status, refund_policy) VALUES (?, ?, ?, ?, ?)';
    const [result] = await db.execute(sql, [payment.booking_id, payment.amount, payment.payment_method, payment.status || 'pending', payment.refund_policy]);
    return result;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM Payment WHERE payment_id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
}

module.exports = Payment;
