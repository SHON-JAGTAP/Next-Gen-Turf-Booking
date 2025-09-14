const express = require('express');
const router = express.Router();
const BookingController = require('../controllers/BookingController');

router.post('/', BookingController.createBooking);
router.get('/:id', BookingController.getBooking);

module.exports = router;
