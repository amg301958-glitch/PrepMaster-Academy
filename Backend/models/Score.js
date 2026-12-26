const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    attemptedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Score', ScoreSchema);
