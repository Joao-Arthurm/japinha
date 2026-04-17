import https from 'node:https';
import fs from 'node:fs';

https.get('https://onlyfans.com', (res) => {
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => {
    fs.writeFileSync('of-html.txt', data);
    console.log('Saved to of-html.txt');
    const homeMatch = data.match(/<symbol[^>]*id="icon-home"[^>]*>.*?<\/symbol>/s);
    const moreMatch = data.match(/<symbol[^>]*id="icon-menu-more"[^>]*>.*?<\/symbol>/s);
    console.log('HOME:', homeMatch ? homeMatch[0] : 'not found');
    console.log('MORE:', moreMatch ? moreMatch[0] : 'not found');
  });
});
