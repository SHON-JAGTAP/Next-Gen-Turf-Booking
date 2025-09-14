

const RegisterUsers = require('../models/registerUsers'); // import your model

// Create/Register user
exports.createRegisterUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const result = await RegisterUsers.registerUser({ username, email, password });

    if (result.error) {
      return res.status(400).json({ error: result.error });
    }

    return res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Controller error:', err);
    return res.status(500).json({ error: 'Failed to register user' });
  }
};

// Get user by ID
exports.getUser = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await RegisterUsers.db.query( // you might expose db in RegisterUsers or import db here
      'SELECT id, username, email FROM users WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json(rows[0]); // return user without password
  } catch (err) {
    console.error('getUser error:', err);
    return res.status(500).json({ error: 'Failed to fetch user' });
  }
};
