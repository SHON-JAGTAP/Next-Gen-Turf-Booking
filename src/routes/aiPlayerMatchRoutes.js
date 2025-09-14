const express = require('express');
const router = express.Router();
const AIPlayerMatchController = require('../controllers/AIPlayerMatchController');

router.post('/', AIPlayerMatchController.createMatch);
router.get('/:id', AIPlayerMatchController.getMatch);

module.exports = router;
