const Booking = require('../models/Booking');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const { calculateTripAmount, getAdvancePaymentAmount } = require('../utils/tripPricing');

const hasValidRazorpayKeys = () => {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  return (
    keyId &&
    keySecret &&
    !keyId.toLowerCase().startsWith('your_') &&
    !keySecret.toLowerCase().startsWith('your_')
  );
};

const getRazorpay = () => {
  if (!hasValidRazorpayKeys()) return null;
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID.trim(),
    key_secret: process.env.RAZORPAY_KEY_SECRET.trim(),
  });
};

const sanitizeBookingPayload = (payload = {}) => {
  const {
    fullName,
    email,
    phone,
    destination,
    startDate,
    endDate,
    bikeType,
    travelers,
    specialRequest,
    paymentMethod,
    amount,
    currency,
    razorpayOrderId,
  } = payload;

  return {
    fullName,
    email,
    phone,
    destination,
    startDate,
    endDate,
    bikeType,
    travelers: Math.max(1, Number(travelers) || 1),
    specialRequest: specialRequest || '',
    paymentMethod,
    amount: Number(amount) || calculateTripAmount(destination, travelers),
    currency: currency || 'INR',
    razorpayOrderId: razorpayOrderId || '',
  };
};

const getPaymentConfig = async (req, res) => {
  const configured = hasValidRazorpayKeys();
  res.json({
    configured,
    keyId: configured ? process.env.RAZORPAY_KEY_ID.trim() : '',
    message: configured
      ? 'Razorpay ready'
      : 'Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in backend/.env',
  });
};

const createBooking = async (req, res) => {
  try {
    const payload = sanitizeBookingPayload(req.body);
    const booking = await Booking.create({
      ...payload,
      user: req.user._id,
      paymentStatus: req.body.paymentStatus || 'pending',
      transactionId: req.body.transactionId || '',
    });
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    if (!hasValidRazorpayKeys()) {
      return res.status(400).json({
        message: 'Razorpay is not configured. Add valid keys in backend/.env and restart the server.',
      });
    }

    const razorpay = getRazorpay();
    const { destination, travelers, paymentMethod, notes = {} } = req.body;

    if (!destination) {
      return res.status(400).json({ message: 'Destination is required to create a payment order' });
    }

    const estimatedAmount = calculateTripAmount(destination, travelers);
    const advanceAmount = getAdvancePaymentAmount();

    const receipt = `tg_${Date.now()}`.slice(0, 40);
    const options = {
      amount: Math.round(advanceAmount * 100),
      currency: 'INR',
      receipt,
      notes: {
        ...notes,
        destination,
        travelers: String(travelers || 1),
        paymentMethod: paymentMethod || 'upi',
        userId: String(req.user._id),
      },
    };

    const order = await razorpay.orders.create(options);
    res.json({
      ...order,
      advanceAmount,
      estimatedAmount,
      keyId: process.env.RAZORPAY_KEY_ID.trim(),
    });
  } catch (error) {
    const detail = error?.error?.description || error.message;
    res.status(400).json({ message: detail || 'Unable to create Razorpay order' });
  }
};

const verifyPaymentAndCreateBooking = async (req, res) => {
  try {
    const { bookingData, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!bookingData || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing payment verification data' });
    }

    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!razorpaySecret || !hasValidRazorpayKeys()) {
      return res.status(400).json({ message: 'Razorpay secret is not configured on the server' });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', razorpaySecret)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: 'Payment verification failed. Signature mismatch.' });
    }

    const payload = sanitizeBookingPayload(bookingData);
    const booking = await Booking.create({
      ...payload,
      user: req.user._id,
      paymentStatus: 'paid',
      advancePaid: getAdvancePaymentAmount(),
      transactionId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
    });

    res.status(201).json({
      message: 'Payment successful and booking confirmed',
      booking,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    booking.status = 'cancelled';
    if (booking.paymentMethod === 'cod') {
      booking.paymentStatus = 'pending';
    }
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  createOrder,
  verifyPaymentAndCreateBooking,
  getBookingById,
  cancelBooking,
  getPaymentConfig,
};
