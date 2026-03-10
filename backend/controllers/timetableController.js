const Timetable = require('../models/Timetable');
const Room = require('../models/Room');

// 1. Naya Slot Add Karne ke liye (with Conflicts Check)
exports.addSlot = async (req, res) => {
    const { day, timeSlot, subject, faculty, room, batch, department } = req.body;
    try {
        const facultyConflict = await Timetable.findOne({ day, timeSlot, faculty });
        if (facultyConflict) return res.status(400).json({ msg: 'Faculty is already busy in another class!' });

        const roomConflict = await Timetable.findOne({ day, timeSlot, room });
        if (roomConflict) return res.status(400).json({ msg: 'This Room is already occupied!' });

        const batchConflict = await Timetable.findOne({ day, timeSlot, batch });
        if (batchConflict) return res.status(400).json({ msg: 'This Batch already has a class scheduled!' });

        const newSlot = new Timetable({ day, timeSlot, subject, faculty, room, batch, department });
        await newSlot.save();
        res.json({ msg: '✅ Slot added successfully', newSlot });
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};

// 2. LIVE Room Availability aur Faculty Tracking ke liye
exports.checkLiveStatus = async (req, res) => {
    const { day, timeSlot } = req.query; 
    try {
        const allRooms = await Room.find();
        const busySlots = await Timetable.find({ day, timeSlot }).populate('faculty', 'name');

        const availabilityData = allRooms.map(room => {
            const occupation = busySlots.find(slot => slot.room === room.roomNumber);
            return {
                roomNumber: room.roomNumber,
                block: room.block,
                capacity: room.capacity,
                isAvailable: !occupation,
                facultyName: occupation ? occupation.faculty.name : null,
                subject: occupation ? occupation.subject : null,
                batch: occupation ? occupation.batch : null
            };
        });
        res.json(availabilityData);
    } catch (err) {
        res.status(500).json({ msg: 'Error fetching availability' });
    }
};

// 3. Timetable Display ke liye
exports.getTimetable = async (req, res) => {
    try {
        const timetable = await Timetable.find().populate('faculty', 'name');
        res.json(timetable);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};