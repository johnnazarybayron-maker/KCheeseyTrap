// Endpoint to fetch all logs for the HTML Dashboard
app.get('/logs', (req, res) => {
    const sql = "SELECT * FROM logs ORDER BY captured_at DESC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send(err);
        }
        res.json(results); // Sends the data as a JSON list
    });
});
