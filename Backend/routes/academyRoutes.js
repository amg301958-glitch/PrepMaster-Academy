const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Score = require('../models/Score');

// 1. Register a New Student
router.post('/register', async (req, res) => {
    try {
        const { name, email, field } = req.body;
        const newStudent = new Student({ name, email, field });
        await newStudent.save();
        res.status(201).json({ success: true, message: 'Registration saved in MongoDB!' });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// 2. Get All Enrolled Students
router.get('/students', async (req, res) => {
    try {
        const students = await Student.find().sort({ enrolledAt: -1 });
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Save Mock Test Score
router.post('/save-score', async (req, res) => {
    try {
        const { subject, score, totalQuestions } = req.body;
        const newScore = new Score({ subject, score, totalQuestions });
        await newScore.save();
        res.status(201).json({ success: true, message: 'Quiz score recorded!' });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// 4. Get All Quiz Scores (For Admin Dashboard)
router.get('/scores', async (req, res) => {
    try {
        const scores = await Score.find().sort({ attemptedAt: -1 });
        res.status(200).json(scores);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Export router at the very bottom
module.exports = router;
