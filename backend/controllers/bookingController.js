const Booking = require('../models/Booking');
const crypto = require('crypto');
const Razorpay = require('razorpay');

const razorpay =
  process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
      })
    : null;

const hasValidRazorpayKeys =
  process.env.RAZORPAY_KEY_ID &&
  process.env.RAZORPAY_KEY_SECRET &&
  !process.env.RAZORPAY_KEY_ID.startsWith('your_') &&
  !process.env.RAZORPAY_KEY_SECRET.startsWith('your_');

const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(500).json({ message: 'Razorpay keys not configured on server' });
    }
    if (!hasValidRazorpayKeys) {
      return res.status(400).json({ message: 'Set real Razorpay keys in backend/.env first' });
    }

    const { amount = 1 } = req.body;
    const options = {
      amount: Math.round(Number(amount) * 100),
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const verifyPaymentAndCreateBooking = async (req, res) => {
  try {
    const { bookingData, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({ message: 'Razorpay secret missing on server' });
    }
    if (!hasValidRazorpayKeys) {
      return res.status(400).json({ message: 'Set real Razorpay keys in backend/.env first' });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: 'Payment verification failed' });
    }

    const booking = await Booking.create({
      ...bookingData,
      paymentStatus: 'paid',
      transactionId: razorpay_payment_id,
    });

    res.status(201).json({ message: 'Payment successful and booking confirmed', booking });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings, createOrder, verifyPaymentAndCreateBooking };
