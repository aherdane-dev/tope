const fs = require('fs');
const path = require('path');

const logos = [
  { name: 'msc.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/MSC_Cruises_logo.svg/512px-MSC_Cruises_logo.svg.png' },
  { name: 'costa.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Costa_Cruises_Logo.svg/512px-Costa_Cruises_Logo.svg.png' },
  { name: 'royal.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Royal_Caribbean_International_logo.svg/512px-Royal_Caribbean_International_logo.svg.png' },
  { name: 'ncl.png', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fa/Norwegian_Cruise_Line_logo.svg/512px-Norwegian_Cruise_Line_logo.svg.png' },
  { name: 'celebrity.png', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Celebrity_Cruises_Logo.svg/512px-Celebrity_Cruises_Logo.svg.png' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');

async function downloadAll() {
  for (const logo of logos) {
    try {
      const response = await fetch(logo.url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = await response.arrayBuffer();
      fs.writeFileSync(path.join(dir, logo.name), Buffer.from(buffer));
      console.log(`Downloaded ${logo.name} - ${buffer.byteLength} bytes`);
    } catch (err) {
      console.error(`Error downloading ${logo.name}: ${err.message}`);
    }
  }
}

downloadAll();
