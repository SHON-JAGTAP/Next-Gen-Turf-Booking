const InjuryFitnessTips = require('../models/InjuryFitnessTips');

exports.createTip = async (req, res) => {
  try {
    const tip = await InjuryFitnessTips.create(req.body);
    res.status(201).json(tip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTips = async (req, res) => {
  try {
    const tips = await InjuryFitnessTips.findAll();
    res.json(tips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
