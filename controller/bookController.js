const Book = require('../model/Book');

// GET all books
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.find(); // fixed: was 'book' (wrong variable name)
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET single book by ID
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST — save a new book to MongoDB
exports.createBook = async (req, res) => {
    try {
        const book = new Book({
            title: req.body.title,
            author: req.body.author,
            price: req.body.price
        });

        const savedBook = await book.save(); // saves to MongoDB
        res.status(201).json(savedBook);     // fixed: was 'res.ststus'
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PUT — replace a book fully
exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { title: req.body.title, author: req.body.author, price: req.body.price },
            { new: true, runValidators: true }
        );
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PATCH — partially update a book
exports.patchBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE — remove a book
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id); // fixed: was findOneAndDelete
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
