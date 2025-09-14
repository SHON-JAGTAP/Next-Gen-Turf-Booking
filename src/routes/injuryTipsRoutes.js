const express = require('express');
const router = express.Router();
const InjuryFitnessController = require('../controllers/InjuryFitnessController');

router.post('/', InjuryFitnessController.createTip);
router.get('/', InjuryFitnessController.getTips);

module.exports = router;
