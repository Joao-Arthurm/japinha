const fs = require('fs');
const path = require('path');
const filePath = path.join('c:', 'Users', 'dellv', '.gemini', 'antigravity', 'playground', '07 - OF', 'src', 'data', 'models.json');
try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    console.log(data.map(m => m.username));
} catch(e) { console.error(e); }
