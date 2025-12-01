const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'registrations.json');

function readData() {
    try {
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(raw || '[]');
    } catch (e) {
        return [];
    }
}

function writeData(arr) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2), 'utf8');
}

app.post('/register', (req, res) => {
    const { name, email, consent, ts } = req.body || {};
    if (!name || !email || !consent) return res.status(400).json({ error: 'missing' });

    const data = readData();
    data.push({ name, email, consent, ts: ts || new Date().toISOString() });
    try {
        writeData(data);
        return res.json({ ok: true });
    } catch (e) {
        return res.status(500).json({ error: 'failed' });
    }
});

// Serve static files (index.html) for convenience in local testing
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
