const express = require('express');
const { getDestinations, seedDestinations } = require('../controllers/destinationController');

const router = express.Router();

router.get('/', getDestinations);
router.post('/seed', seedDestinations);

module.exports = router;
