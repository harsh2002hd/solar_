const fs = require('fs');
const https = require('https');
const path = require('path');

const logos = [
  { name: 'waaree', url: 'https://logo.clearbit.com/waaree.com' },
  { name: 'adani', url: 'https://logo.clearbit.com/adanisolar.com' },
  { name: 'tatapower', url: 'https://logo.clearbit.com/tatapower.com' },
  { name: 'vikram', url: 'https://logo.clearbit.com/vikramsolar.com' },
  { name: 'havells', url: 'https://logo.clearbit.com/havells.com' },
  { name: 'luminous', url: 'https://logo.clearbit.com/luminousindia.com' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

logos.forEach(logo => {
  const dest = path.join(dir, `${logo.name}.png`);
  
  // Use clearbit, fallback to google if clearbit fails
  const download = (url, fallback) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, fallback);
      } else if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
      } else if (fallback) {
        download(fallback, null);
      } else {
        console.log(`Failed to download ${logo.name}`);
      }
    }).on('error', (err) => {
      if (fallback) download(fallback, null);
    });
  };

  download(logo.url, `https://www.google.com/s2/favicons?domain=${logo.url.split('clearbit.com/')[1]}&sz=128`);
});
