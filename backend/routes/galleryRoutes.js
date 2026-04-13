const express = require('express');
const multer = require('multer');
const { getGallery, uploadImage, seedGallery } = require('../controllers/galleryController');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.get('/', getGallery);
router.post('/', upload.single('image'), uploadImage);
router.post('/seed', seedGallery);

module.exports = router;
