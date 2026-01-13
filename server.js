const express = require('express');
const path = require('path');

// Create an instance of Express application
const app = express();

// Define the port
const PORT = process.env.PORT || 3000;

// Route handler for GET requests to the root URL (/)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Route handler for GET requests to /contact
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/contact.html'));
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the homepage`);
    console.log(`Visit http://localhost:${PORT}/contact to view the contact page`);
});
