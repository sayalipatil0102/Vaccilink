const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to serve static files from the root directory
// This allows index.html, css/, js/, images/ etc. to be accessed by the browser
app.use(express.static(path.join(__dirname, '')));

// Database connection placeholder
/* 
// We will connect to MySQL later when we build the backend functionality.
const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'vaccilink_db'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database.');
});
*/

// Main route
// This defines what happens when users visit the base URL (http://localhost:3000/)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Since we are using static HTML files without a templating engine (like EJS),
// express.static handles serving /parent/login.html, /vaccinator/login.html automatically.

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Open this URL in your browser to view the VacciLink project.');
});
