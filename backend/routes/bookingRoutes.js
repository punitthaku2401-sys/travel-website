const express = require('express');
const {
  createBooking,
  getBookings,
  createOrder,
  verifyPaymentAndCreateBooking,
  getBookingById,
  cancelBooking,
  getPaymentConfig,
} = require('../controllers/bookingController');
const { verifyAuthToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(verifyAuthToken);
router.get('/payment-config', getPaymentConfig);
router.get('/', getBookings);
router.get('/:id', getBookingById);
router.post('/', createBooking);
router.post('/create-order', createOrder);
router.post('/verify-payment', verifyPaymentAndCreateBooking);
router.delete('/:id', cancelBooking);

module.exports = router;
