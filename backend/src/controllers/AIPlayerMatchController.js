const AIPlayerMatch = require('../models/AIPlayerMatch');

exports.createMatch = async (req, res) => {
  try {
    // Ensure no undefined values are passed
    const matchData = { ...req.body };
    Object.keys(matchData).forEach(
      key => (matchData[key] === undefined ? matchData[key] = null : null)
    );

    const match = await AIPlayerMatch.create(matchData);
    res.status(201).json(match);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMatch = async (req, res) => {
  try {
    const match = await AIPlayerMatch.findById(req.params.id);
    res.json(match);
  } catch (err) {
    res.status(404).json({ error: 'Match not found' });
  }
};
