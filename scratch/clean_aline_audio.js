const fs = require('fs');
const path = require('path');

const filePath = path.join('c:', 'Users', 'dellv', '.gemini', 'antigravity', 'playground', '07 - OF', 'src', 'data', 'models.json');

try {
    const rawData = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(rawData);
    
    let modified = false;
    data.forEach(model => {
        if (model.username && model.username.toLowerCase().includes('aline')) {
            console.log(`Found model: ${model.username}`);
            if (model.chatConfig && model.chatConfig.audioMedia) {
                console.log('Removing audioMedia from chatConfig...');
                delete model.chatConfig.audioMedia;
                modified = true;
            }
            if (model.audioMedia) {
                console.log('Removing global audioMedia...');
                delete model.audioMedia;
                modified = true;
            }
        }
    });

    if (modified) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        console.log('Successfully updated models.json');
    } else {
        console.log('No audio found for Aline or model not found.');
    }
} catch (err) {
    console.error('Error processing file:', err);
}
