const fs = require('fs');
const path = require('path');

const sourceDir = 'C:\\Users\\91635\\.gemini\\antigravity\\brain\\82e01dc9-bbb3-4874-bc6d-230c36ad1cc2';
const destDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const files = fs.readdirSync(sourceDir);
files.forEach(file => {
  if (file.endsWith('.png')) {
    // The filename has a timestamp like hero_solar_1784147426170.png
    // We want to rename it to hero_solar.png
    const newName = file.replace(/_\d+\.png$/, '.png');
    fs.copyFileSync(path.join(sourceDir, file), path.join(destDir, newName));
  }
});
console.log('Images copied and renamed successfully.');
