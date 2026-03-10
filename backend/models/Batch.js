const mongoose = require('mongoose');
const BatchSchema = new mongoose.Schema({
    name: { type: String, required: true },
    semester: { type: Number, required: true },
    department: { type: String, required: true }
});
module.exports = mongoose.model('Batch', BatchSchema);