const express = require('express');
const router = express.Router();
const {protect, admin} = require('../middleware/auth');
const {getAllEvents, getEventById, createEvent, updateEvent, deleteEvent}= require('../controllers/eventController');

//get all events
router.get('/',getAllEvents);

//Get event by id
router.get('/:id',getEventById);

//Create Event (Admin Only)
router.post('/', protect, admin, createEvent);

//update event (Admin Only)
router.put('/:id', protect, admin, updateEvent);

//Delete Event (Admin Only)
router.delete('/:id', protect, admin, deleteEvent);

module.exports = router;

