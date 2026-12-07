
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Express.js Server!');
});
app.get('/', (req, res) => {
    res.send('Welcome to Express.js Server!');
});
app.get('/signup', (req, res) => {
    res.send('Welcome to signup!');
});

// Test API route
app.get('/api', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is working!'
    });
});

// Example POST route
app.post('/api/data', (req, res) => {
    const data = req.body;

    res.status(200).json({
        success: true,
        message: 'Data received successfully',
        data: data
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
