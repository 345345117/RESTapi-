const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true   // fixed: was 'require'
    },
    author: {
        type: String,
        required: true   // fixed: was 'require'
    },
    price: {
        type: Number,
        required: true   // fixed: was 'requare'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Book', bookSchema);
