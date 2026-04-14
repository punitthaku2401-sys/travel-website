const Gallery = require('../models/Gallery');
const Booking = require('../models/Booking');
const Destination = require('../models/Destination');
const mongoose = require('mongoose');
const fallbackDestinations = require('../data/fallbackDestinations');

const searchAll = async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) {
      return res.json({ gallery: [], bookings: [], destinations: [], query: '' });
    }

    const regex = new RegExp(q, 'i');
    const isDbConnected = mongoose.connection.readyState === 1;

    if (!isDbConnected) {
      const destinations = fallbackDestinations
        .filter((item) => {
          const haystack = `${item.name} ${item.description} ${item.region} ${item.tags.join(' ')}`;
          return regex.test(haystack);
        })
        .slice(0, 12);
      return res.json({ gallery: [], bookings: [], destinations, query: q });
    }

    const [gallery, bookings, destinations] = await Promise.all([
      Gallery.find({ title: regex }).limit(12),
      Booking.find({
        $or: [
          { destination: regex },
          { bikeType: regex },
          { fullName: regex },
          { email: regex },
        ],
      }).limit(12),
      Destination.find({
        $or: [{ name: regex }, { description: regex }, { region: regex }, { tags: regex }],
      }).limit(12),
    ]);

    res.json({ gallery, bookings, destinations, query: q });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { searchAll };

