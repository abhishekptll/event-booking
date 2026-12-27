const Booking = require('../models/Bookings');
const OTP = require('../models/OTP');
const Event = require('../models/Event');
const { sendOTPEmail, sendBookingEmail } = require('../utils/email');

exports.sendBookingOTP = async (req, res) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const email = req.user.email;
    await OTP.deleteMany({ email, action: 'event_booking' });
    await OTP.create({ email, otp, action: 'event_booking' });
    await sendOTPEmail(email, otp, 'event_booking');
    res.json({ message: 'OTP sent to email' });
};

exports.bookEvent = async (req, res) => {
    const { eventId, otp } = req.body;
    const email = req.user.email;
    if (!(await OTP.findOne({ email, otp, action: 'event_booking' }))) {
        return res.status(400).json({ error: 'Invalid or expired OTP' });
    }
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (event.availableSeats <= 0) return res.status(400).json({ error: 'No seats available' });
    if (await Booking.findOne({ userId: req.user._id, eventId, status: { $ne: 'cancelled' } })) {
        return res.status(400).json({ error: 'You have already booked this event' });
    }
    await Booking.create({ userId: req.user._id, eventId, amount: event.ticketPrice });
    await OTP.deleteMany({ email, action: 'event_booking' });
    res.status(201).json({ message: 'Booking created, waiting for admin confirmation' });
};

exports.confirmBooking = async (req, res) => {
    const { paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id).populate('userId', 'email');
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (booking.status !== 'pending') return res.status(400).json({ error: 'Booking is not pending' });
    const event = await Event.findById(booking.eventId);
    if (!event || event.availableSeats <= 0) return res.status(400).json({ error: 'No seats available' });

    booking.status = 'confirmed';
    booking.paymentStatus = paymentStatus;
    await booking.save();
    event.availableSeats -= 1;
    await event.save();
    await sendBookingEmail(booking.userId.email, event.title, booking._id);
    res.json({ message: 'Booking confirmed' });
};

exports.getMyBookings = async (req, res) => {
    res.json(await Booking.find({ userId: req.user._id }).populate('eventId'));
};

exports.cancelBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (String(booking.userId) !== String(req.user._id)) return res.status(403).json({ error: 'Unauthorized' });
    if (booking.status === 'confirmed') {
        await Event.findByIdAndUpdate(booking.eventId, { $inc: { availableSeats: 1 } });
    }
    await booking.deleteOne();
    res.json({ message: 'Booking cancelled' });
};