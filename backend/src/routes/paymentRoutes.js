const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/PaymentController');

router.post('/', PaymentController.createPayment);
router.get('/:id', PaymentController.getPayment);

module.exports = router;
