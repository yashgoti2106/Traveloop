const router = require('express').Router();
const auth = require('../middleware/auth');
const { generateItinerary } = require('../controllers/itineraryController');

router.post('/generate', auth, generateItinerary);

module.exports = router;
