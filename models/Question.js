const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    q: String,
    opts: [String],
    ans: Number
});

module.exports = mongoose.model('Question', questionSchema);
