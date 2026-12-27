const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose =require('mongoose');
const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const bookingRoutes = require('./routes/booking');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes); 
app.use('/api/bookings', bookingRoutes);

//mongodb connection
mongoose.connect(process.env.MONGODB_URI || 5000)
.then(()=>{
    console.log('connected to mongodb');
})
.catch((error)=>{
    console.log('error connecting to mongodb:',error);
    
})



const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})