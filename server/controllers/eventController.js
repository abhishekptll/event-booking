const Event =require('../models/Event');

exports.getAllEvents = async (req, res) => {
    try  {

        const filters = {};
        if(req.query.category) {
            filters.category = req.query.category;
        }
        if(req.query.location) {
            filters.location = req.query.location;
        }

        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

exports.getEventById = async (req,res) =>{
    try {
        const event = await Event.findById(req.params.id);
        if(!event) {
            return res.status(404).json({error: 'Event not found'});
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};




exports.createEvent = async (req, res) => {
    try {
        const event = await Event.create({
            ...req.body,
            availableSeats: req.body.totalSeats,
            createBy: req.user._id
        });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const { title, description, date, location, category, totalSeats, ticketPrice, imageUrl } = req.body;
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ error: 'Event not found' });

        const booked = event.totalSeats - event.availableSeats;
        event.set({ title, description, date, location, category, totalSeats, ticketPrice, imageUrl });
        event.availableSeats = Math.max(event.totalSeats - booked, 0);
        await event.save();
        res.json(event);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteEvent = async (req, res) =>{
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if(!event){
            return res.status(404).json({error: 'event not found'});
        }
        res.json({message:'Event deleted successfully'});
    }
    catch(error) {
        res.status(500).json({error:error.message});
    }
}

