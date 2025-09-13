const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// POST student submission
router.post('/', async (req, res) => {
    const { name, fatherName, email, contactNum, batchNum, trainerName, answers, score } = req.body;
    const student = new Student({ name, fatherName, email, contactNum, batchNum, trainerName, answers, score });
    try {
        const savedStudent = await student.save();
        res.status(201).json(savedStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
