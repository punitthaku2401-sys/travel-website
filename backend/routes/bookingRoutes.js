const express = require('express');
const {
  createBooking,
  getBookings,
  createOrder,
  verifyPaymentAndCreateBooking,
} = require('../controllers/bookingController');

const router = express.Router();

router.get('/', getBookings);
router.post('/', createBooking);
router.post('/create-order', createOrder);
router.post('/verify-payment', verifyPaymentAndCreateBooking);

module.exports = router;
