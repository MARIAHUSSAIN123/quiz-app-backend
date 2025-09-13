const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    fatherName: String,
    email: String,
    contactNum: String,
    batchNum: String,
    trainerName: String,
    answers: [{ questionId: String, selected: Number }],
    score: Number,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);
