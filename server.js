const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { google } = require('googleapis');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'registrations.json');
const REQUIRED_ENV = ['GOOGLE_SERVICE_ACCOUNT_EMAIL', 'GOOGLE_PRIVATE_KEY', 'GOOGLE_SPREADSHEET_ID'];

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

function getSheetsClient() {
    const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
    if (missing.length) {
        throw new Error(`Missing Google Sheets environment variables: ${missing.join(', ')}`);
    }

    const auth = new google.auth.JWT(
        process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        null,
        (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
        ['https://www.googleapis.com/auth/spreadsheets']
    );

    return google.sheets({ version: 'v4', auth });
}

async function appendRegistrationToSheet(registration) {
    const sheets = getSheetsClient();
    await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID,
        range: 'A1',
        valueInputOption: 'USER_ENTERED',
        insertDataOption: 'INSERT_ROWS',
        requestBody: {
            values: [[
                registration.name,
                registration.email,
                registration.isBroker ? 'Sí' : 'No',
                registration.isBroker ? registration.company || '' : '',
                registration.consent ? 'Sí' : 'No',
                registration.ts
            ]]
        }
    });
}

app.post('/register', async (req, res) => {
    const { name, email, consent, ts, isBroker = false, company = '' } = req.body || {};
    if (!name || !email || !consent) return res.status(400).json({ error: 'missing' });
    if (isBroker && !company) return res.status(400).json({ error: 'company_required' });

    const data = readData();
    const registration = {
        name,
        email,
        isBroker: Boolean(isBroker),
        company: isBroker ? company : '',
        consent,
        ts: ts || new Date().toISOString()
    };
    data.push(registration);
    try {
        writeData(data);
        await appendRegistrationToSheet(registration);
        return res.json({ ok: true });
    } catch (e) {
        console.error('Failed to store registration', e);
        return res.status(500).json({ error: 'failed' });
    }
});

// Serve static files (index.html) for convenience in local testing
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
