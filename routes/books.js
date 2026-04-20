const express = require('express');
const router = express.Router();
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    patchBook,
    deleteBook
} = require('../controller/bookController');

// GET  /books        — all books from MongoDB
router.get('/', getAllBooks);

// GET  /books/:id    — single book
router.get('/:id', getBookById);

// POST /books        — save new book to MongoDB
router.post('/', createBook);

// PUT  /books/:id    — full replace
router.put('/:id', updateBook);

// PATCH /books/:id   — partial update
router.patch('/:id', patchBook);

// DELETE /books/:id  — remove book
router.delete('/:id', deleteBook);

module.exports = router;
