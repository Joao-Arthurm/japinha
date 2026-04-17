const https = require('https');
https.get('https://onlyfans.com', (res) => {
  let data = '';
  res.on('data', c => { data += c; });
  res.on('end', () => {
    const homeMatch = data.match(/<symbol[^>]*id="icon-home"[^>]*>.*?<\/symbol>/);
    const moreMatch = data.match(/<symbol[^>]*id="icon-menu-more"[^>]*>.*?<\/symbol>/);
    console.log('---HOME---');
    console.log(homeMatch ? homeMatch[0] : 'not found');
    console.log('---MORE---');
    console.log(moreMatch ? moreMatch[0] : 'not found');
  });
}).on('error', err => {
  console.log('Error: ', err.message);
});
