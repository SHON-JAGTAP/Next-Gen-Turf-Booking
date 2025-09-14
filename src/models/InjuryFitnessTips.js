// models/InjuryFitnessTips.js
const db = require('../config/database');

class InjuryFitnessTips {
  static async create(tip) {
    const sql = 'INSERT INTO InjuryFitnessTips (title, content, created_at) VALUES (?, ?, NOW())';
    const [result] = await db.execute(sql, [tip.title, tip.content]);
    return result;
  }

  static async findAll() {
    const sql = 'SELECT * FROM InjuryFitnessTips ORDER BY created_at DESC';
    const [rows] = await db.execute(sql);
    return rows;
  }
}

module.exports = InjuryFitnessTips;
