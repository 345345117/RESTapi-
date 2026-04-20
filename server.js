require('dotenv').config(); // must be first — loads .env before anything else

const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());

// Routes
const bookRoutes = require('./routes/books');
app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Book store API is running' });
});

const PORT = process.env.PORT || 3000;

// Connect to MongoDB, then start server
mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => console.log('DB Error:', err));
