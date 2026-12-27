const express = require('express');
const router = express.Router();
const {protect, admin} = require('../middleware/auth');
const {bookEvent, sendBookingOTP, getMyBookings, confirmBooking, cancelBooking} = require('../controllers/bookingController');

const Booking = require('../models/Bookings');

router.get('/', protect, admin, async (req, res) => {
    try {
        res.json(await Booking.find().populate('eventId').populate('userId', 'name email'));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// const {protect} = require('../middleware/auth');

router.post('/', protect, bookEvent);
router.post('/send-otp',protect, sendBookingOTP);
router.get('/my', protect, getMyBookings);
router.put('/:id/confirm', protect, admin, confirmBooking);
router.delete('/:id', protect, cancelBooking);

module.exports = router;