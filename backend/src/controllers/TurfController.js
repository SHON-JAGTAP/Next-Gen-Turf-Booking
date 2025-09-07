const Turf = require('../models/turf');
exports.createTurf = async (req, res) => {
  try {
    const turf = await Turf.create(req.body);
    res.status(201).json(turf);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTurf = async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    res.json(turf);
  } catch (err) {
    res.status(404).json({ error: 'Turf not found' });
  }
};
