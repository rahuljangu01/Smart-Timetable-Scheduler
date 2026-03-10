const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. Database Connect Karein
connectDB();

// 2. Middleware Setup
app.use(cors());
app.use(express.json());

// 3. Sabhi Routes Define Karein
// User Registration aur Login ke liye
app.use('/api/auth', require('./routes/authRoutes'));

// Classrooms/Rooms manage karne ke liye
app.use('/api/rooms', require('./routes/roomRoutes'));

// Subjects manage karne ke liye
app.use('/api/subjects', require('./routes/subjectRoutes'));

// Timetable generate aur view karne ke liye
app.use('/api/timetable', require('./routes/timetableRoutes'));

// 4. Test Route (Sirf check karne ke liye ki server chal raha hai)
app.get('/', (req, res) => {
    res.send("🚀 Smart Classroom & Timetable Scheduler API is running...");
});

// 5. Port Configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server started on port ${PORT}`);
});