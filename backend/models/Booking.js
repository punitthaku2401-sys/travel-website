const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema(
  {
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
    transactionId: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
