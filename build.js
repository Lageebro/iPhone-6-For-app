const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const destDir = path.join(__dirname, 'www');

// Create www folder if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir);
}

// Copy files
const filesToCopy = ['index.html', 'logo.png', 'sw.js'];
filesToCopy.forEach(file => {
  const src = path.join(srcDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(destDir, file));
    console.log(`Copied ${file} to www/`);
  }
});

// Create 2.png (referenced as logo inside index.html) by copying logo.png
const logoSrc = path.join(srcDir, 'logo.png');
if (fs.existsSync(logoSrc)) {
  fs.copyFileSync(logoSrc, path.join(destDir, '2.png'));
  console.log('Duplicated logo.png as 2.png in www/ for UI compatibility');
}

console.log('Build completed successfully!');
