const bcrypt = require('bcrypt');
const User = require('../models/user');

exports.createUser = async (req, res) => {
  try {
    // validate
    if (!req.body || !req.body.password) {
      return res.status(400).json({ error: 'Password is required' });
    }

    // debug (remove in production)
    console.log('createUser body:', req.body);

    // hash (bcrypt will generate salt internally)
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

    // create user (store hashed password)
    const user = await User.create({
      ...req.body,
      password: hashedPassword, // or password_hash if that's your column name
    });

    // remove password from response
    const userObj = user.toJSON ? user.toJSON() : user;
    delete userObj.password;
    res.status(201).json(userObj);

  } catch (err) {
    console.error('createUser error:', err);
    res.status(500).json({ error: err.message });
  }
};




exports.getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id); // find by primary key

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Convert to plain object and remove password_hash
    const userObj = user.toJSON ? user.toJSON() : user;
    delete userObj.password_hash;

    res.json(userObj);

  } catch (err) {
    console.error('getUser error:', err);
    res.status(500).json({ error: err.message });
  }
};
