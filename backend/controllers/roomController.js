const Room = require('../models/Room');

exports.addRoom = async (req, res) => {
    try {
        const { roomNumber, capacity, type } = req.body;
        const room = new Room({ roomNumber, capacity, type });
        await room.save();
        res.status(201).json({ msg: 'Room added successfully', room });
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};