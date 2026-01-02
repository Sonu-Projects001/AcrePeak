console.log(">>> System: Initializing AcrePeak Engine...");

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'database.json');

console.log(">>> System: Dependencies loaded successfully.");

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database Initialization
if (!fs.existsSync(DB_FILE)) {
    console.log(">>> System: No database found. Creating new database.json...");
    fs.writeJsonSync(DB_FILE, { leads: [] });
}

// API Routes
app.post('/api/contact', async (req, res) => {
    try {
        const data = await fs.readJson(DB_FILE);
        const newLead = { id: Date.now(), ...req.body, timestamp: new Date() };
        data.leads.push(newLead);
        await fs.writeJson(DB_FILE, data, { spaces: 2 });
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`============================================`);
    console.log(` SUCCESS: AcrePeak Server is now LIVE`);
    console.log(` URL: http://localhost:${PORT}`);
    console.log(` Monitoring: database.json`);
    console.log(`============================================`);
    console.log(`Press Ctrl+C to shut down the server.`);
});