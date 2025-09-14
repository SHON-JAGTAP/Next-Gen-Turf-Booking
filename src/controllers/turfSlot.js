const TurfSlot = require('../models/turfSlot');

exports.createTurfSlot = async (req, res) => {
  try {
    const slot = await TurfSlot.create(req.body);
    res.status(201).json(slot);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTurfSlot = async (req, res) => {
  try {
    const slot = await TurfSlot.findById(req.params.id);
    if (slot) {
      res.json(slot);
    } else {
      res.status(404).json({ error: 'Slot not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listAvailableSlots = async (req, res) => {
  try {
    const slots = await TurfSlot.findAllAvailable();
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTurfSlot = async (req, res) => {
  try {
    const result = await TurfSlot.updateById(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTurfSlot = async (req, res) => {
  try {
    const result = await TurfSlot.deleteById(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
