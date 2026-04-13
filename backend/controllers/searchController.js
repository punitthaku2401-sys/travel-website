const Gallery = require('../models/Gallery');
const Booking = require('../models/Booking');

const searchAll = async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) {
      return res.json({ gallery: [], bookings: [], query: '' });
    }

    const regex = new RegExp(q, 'i');

    const [gallery, bookings] = await Promise.all([
      Gallery.find({ title: regex }).limit(12),
      Booking.find({
        $or: [
          { destination: regex },
          { bikeType: regex },
          { fullName: regex },
          { email: regex },
        ],
      }).limit(12),
    ]);

    res.json({ gallery, bookings, query: q });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { searchAll };

