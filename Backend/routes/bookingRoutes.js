const express = require('express');
const router = express.Router();
const {
  createBooking, getMyBookings,
  getAllBookings, updateBookingStatus,
  cancelBooking, getDealerBookings
} = require('../controllers/bookingController');
const { protect, adminOnly, dealerOnly } = require('../middleware/authMiddleware');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/all', protect, adminOnly, getAllBookings);
router.get('/dealer', protect, dealerOnly, getDealerBookings);
router.put('/:id/status', protect, dealerOnly, updateBookingStatus);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;