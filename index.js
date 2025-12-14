// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

// GET endpoint
app.get('/hello', (req, res) => {
    res.json({ message: "Hello, GET works!" });
});

// POST endpoint
app.post('/hello', (req, res) => {
    const data = req.body;
    res.json({ message: "Hello, POST works!", yourData: data });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
