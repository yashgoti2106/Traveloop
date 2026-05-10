const router = require('express').Router();
const auth = require('../middleware/auth');
const { getAgenciesForTrip, requestQuote } = require('../controllers/agencyController');

router.get('/suggest/:tripId', auth, getAgenciesForTrip);
router.post('/quote', auth, requestQuote);

module.exports = router;
