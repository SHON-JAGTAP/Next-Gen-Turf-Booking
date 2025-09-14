// models/Turf.js
const db = require('../config/database');

class Turf {
  static async create(turf) {
    const sql = 'INSERT INTO Turf (name, location, contact_info) VALUES (?, ?, ?)';
    const [result] = await db.execute(sql, [turf.name, turf.location, turf.contact_info]);
    return result;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM Turf WHERE turf_id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
}

module.exports = Turf;
