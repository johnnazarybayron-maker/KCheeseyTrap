const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve index.html from /public folder

// Initialize SQLite Database
const db = new sqlite3.Database('./keys.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        // Create table if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            key TEXT,
            timestamp TEXT,
            window_title TEXT,
            url TEXT
        )`);
    }
});

// API Endpoint to receive logs
app.post('/api/log', (req, res) => {
    const { key, timestamp, window_title, url } = req.body;
    
    const sql = `INSERT INTO logs (key, timestamp, window_title, url) VALUES (?, ?, ?, ?)`;
    
    db.run(sql, [key, timestamp, window_title || '', url || ''], function(err) {
        if (err) {
            console.error('Error inserting log:', err.message);
            return res.status(500).json({ error: 'Database error' });
        }
        res.status(200).json({ message: 'Log saved', id: this.lastID });
    });
});

// API Endpoint to retrieve logs (for the dashboard)
app.get('/api/logs', (req, res) => {
    db.all("SELECT * FROM logs ORDER BY id DESC LIMIT 100", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});