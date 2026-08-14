const fs = require('fs');
const https = require('https');
const path = require('path');

const logos = [
  { name: 'msc.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/MSC_Cruises_logo.svg/512px-MSC_Cruises_logo.svg.png' },
  { name: 'costa.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Costa_Cruises_Logo.svg/512px-Costa_Cruises_Logo.svg.png' },
  { name: 'royal.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Royal_Caribbean_International_logo.svg/512px-Royal_Caribbean_International_logo.svg.png' },
  { name: 'ncl.png', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fa/Norwegian_Cruise_Line_logo.svg/512px-Norwegian_Cruise_Line_logo.svg.png' },
  { name: 'celebrity.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Celebrity_Cruises_Logo.svg/512px-Celebrity_Cruises_Logo.svg.png' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

logos.forEach(logo => {
  const file = fs.createWriteStream(path.join(dir, logo.name));
  https.get(logo.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, function(response) {
    response.pipe(file);
    file.on('finish', function() {
      file.close();
      console.log(`Downloaded ${logo.name}`);
    });
  }).on('error', function(err) {
    fs.unlink(path.join(dir, logo.name), () => {});
    console.error(`Error downloading ${logo.name}: ${err.message}`);
  });
});
