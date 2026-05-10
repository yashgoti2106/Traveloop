const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  getAllTrips, getTripById, createTrip, deleteTrip, shareTrip, getPublicTrip
} = require('../controllers/tripController');

router.get('/', auth, getAllTrips);
router.post('/', auth, createTrip);
router.get('/public/:token', getPublicTrip);
router.get('/:id', auth, getTripById);
router.delete('/:id', auth, deleteTrip);
router.patch('/:id/share', auth, shareTrip);

module.exports = router;
