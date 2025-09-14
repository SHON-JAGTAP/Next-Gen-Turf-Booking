const db = require('../config/database');

class TurfSlot {
  static async create(slot) {
    const sql = 'INSERT INTO TurfSlot (turf_id, start_time, end_time, status) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(sql, [slot.turf_id, slot.start_time, slot.end_time, slot.status || 'available']);
    return result;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM TurfSlot WHERE slot_id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }

  static async findAllAvailable() {
    const sql = "SELECT * FROM TurfSlot WHERE status = 'available'";
    const [rows] = await db.execute(sql);
    return rows;
  }

  static async updateById(id, payload) {
    const sql = 'UPDATE TurfSlot SET turf_id = ?, start_time = ?, end_time = ?, status = ? WHERE slot_id = ?';
    const [result] = await db.execute(sql, [payload.turf_id, payload.start_time, payload.end_time, payload.status, id]);
    return result;
  }

  static async deleteById(id) {
    const sql = 'DELETE FROM TurfSlot WHERE slot_id = ?';
    const [result] = await db.execute(sql, [id]);
    return result;
  }
}

module.exports = TurfSlot;
