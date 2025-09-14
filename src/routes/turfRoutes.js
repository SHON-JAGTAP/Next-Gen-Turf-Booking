const express = require('express');
const router = express.Router();
const TurfController = require('../controllers/TurfController');

router.post('/', TurfController.createTurf);
router.get('/:id', TurfController.getTurf);

module.exports = router;
