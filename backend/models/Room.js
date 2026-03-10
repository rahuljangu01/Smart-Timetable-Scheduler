const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
    roomNumber: { type: String, required: true, unique: true },
    capacity: { type: Number, required: true },
    type: { type: String, enum: ['Theory', 'Lab'], default: 'Theory' },
    block: { type: String, required: true } // E.g., Block-33, Block-34, Block-A
});

module.exports = mongoose.model('Room', RoomSchema);