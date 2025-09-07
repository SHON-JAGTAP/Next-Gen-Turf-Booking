// models/AIPlayerMatch.js
const db = require('../config/database');

class AIPlayerMatch {
  static async create(match) {
    const sql = 'INSERT INTO AIPlayerMatch (user_ids, team_suggestions, created_at) VALUES (?, ?, NOW())';
    const [result] = await db.execute(sql, [match.user_ids, match.team_suggestions]);
    return result;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM AIPlayerMatch WHERE match_id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }
}

module.exports = AIPlayerMatch;
