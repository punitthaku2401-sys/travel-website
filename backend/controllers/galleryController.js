const Gallery = require('../models/Gallery');

const getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find({});
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const uploadImage = async (req, res) => {
  const { title } = req.body;
  const image = req.file ? req.file.path : req.body.image;

  if (!title || !image) {
    return res.status(400).json({ message: 'Title and image are required' });
  }

  try {
    const galleryItem = new Gallery({ title, image });
    const savedItem = await galleryItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const seedGallery = async (req, res) => {
  try {
    const existing = await Gallery.countDocuments();
    if (existing > 0) {
      return res.status(200).json({ message: 'Gallery already has data', count: existing });
    }

    const seedData = [
      {
        title: 'Leh Ladakh',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'Spiti Valley',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'Goa Coastal Ride',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      },
    ];

    const created = await Gallery.insertMany(seedData);
    res.status(201).json({ message: 'Sample gallery created', count: created.length, data: created });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGallery, uploadImage, seedGallery };
