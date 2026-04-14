const Destination = require('../models/Destination');
const mongoose = require('mongoose');
const fallbackDestinations = require('../data/fallbackDestinations');
const isDbConnected = () => mongoose.connection.readyState === 1;

const ensureSeedData = async () => {
  if (!isDbConnected()) return;
  const count = await Destination.countDocuments();
  if (count === 0) {
    await Destination.insertMany(fallbackDestinations.map(({ _id, ...rest }) => rest));
  }
};

const getDestinations = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 15;
    if (!isDbConnected()) {
      return res.json(fallbackDestinations.slice(0, limit));
    }

    await ensureSeedData();
    const destinations = await Destination.find({}).sort({ createdAt: -1 }).limit(limit);
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const seedDestinations = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        message: 'Database not connected. Using in-memory destination data.',
        count: fallbackDestinations.length,
      });
    }

    const existing = await Destination.countDocuments();
    if (existing > 0) {
      return res.status(200).json({ message: 'Destinations already available', count: existing });
    }

    const created = await Destination.insertMany(fallbackDestinations.map(({ _id, ...rest }) => rest));
    res.status(201).json({ message: 'Destination seed completed', count: created.length, data: created });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDestinations, seedDestinations };
