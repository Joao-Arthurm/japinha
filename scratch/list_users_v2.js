const fs = require('fs');
const path = require('path');
const filePath = path.join('c:', 'Users', 'dellv', '.gemini', 'antigravity', 'playground', '07 - OF', 'src', 'data', 'models.json');
try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    data.forEach((m, i) => {
        console.log(`Index ${i}: name=${m.profile?.name}, username=${m.profile?.username}, hasAudio=${!!m.chatConfig?.audioMedia}`);
    });
} catch(e) { console.error(e); }
