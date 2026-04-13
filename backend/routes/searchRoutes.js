const express = require('express');
const { searchAll } = require('../controllers/searchController');

const router = express.Router();

// GET /api/search?q=keyword
router.get('/', searchAll);

module.exports = router;

