const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    destination: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    bikeType: { type: String, required: true },
    travelers: { type: Number, required: true, min: 1 },
    specialRequest: { type: String, default: '' },
    paymentMethod: { type: String, enum: ['upi', 'card', 'cod'], required: true },
    paymentStatus: { type: String, enum: ['paid', 'pending'], required: true },
    amount: { type: Number, default: 0 },
    advancePaid: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' },
    transactionId: { type: String, default: '' },
    razorpayOrderId: { type: String, default: '' },
    status: { type: String, enum: ['booked', 'cancelled'], default: 'booked' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
