// models/User.js

const db = require('../config/database');

class User {
  static async create(user) {
    const sql = 'INSERT INTO User (name, email, phone, password_hash) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(sql, [user.name, user.email, user.phone, user.password_hash]);
    return result;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM User WHERE user_id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
}

module.exports = User;
