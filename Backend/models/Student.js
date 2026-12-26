const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    field: { type: String, required: true },
    enrolledAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', StudentSchema);
