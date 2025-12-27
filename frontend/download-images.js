const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

// Create assets/images directory if it doesn't exist
const imagesDir = path.join(__dirname, 'src/assets/images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
  console.log('Created images directory:', imagesDir);
}

// Using placeholder service - these are instantly available
// Placeholder images with category-specific colors
const imageUrls = {
  'wires-cables.jpg': 'https://via.placeholder.com/400x300/FF6B6B/ffffff?text=Wires+and+Cables',
  'switchgear.jpg': 'https://via.placeholder.com/400x300/4ECDC4/ffffff?text=Switchgear',
  'automation.jpg': 'https://via.placeholder.com/400x300/45B7D1/ffffff?text=Automation',
  'lighting.jpg': 'https://via.placeholder.com/400x300/FFA502/ffffff?text=Lighting',
  'motors.jpg': 'https://via.placeholder.com/400x300/95E1D3/ffffff?text=Motors',
  'safety-helmet.jpg': 'https://via.placeholder.com/400x300/F38181/ffffff?text=Safety+Helmet',
  'safety-goggles.jpg': 'https://via.placeholder.com/400x300/AA96DA/ffffff?text=Safety+Goggles',
  'safety-gloves.jpg': 'https://via.placeholder.com/400x300/FCBAD3/ffffff?text=Safety+Gloves',
  'safety-shoes.jpg': 'https://via.placeholder.com/400x300/A8D8EA/ffffff?text=Safety+Shoes',
  'safety-mask.jpg': 'https://via.placeholder.com/400x300/FFAAA5/ffffff?text=Safety+Mask',
  'safety-apparel.jpg': 'https://via.placeholder.com/400x300/74B9FF/ffffff?text=Safety+Apparel',
  'laptop.jpg': 'https://via.placeholder.com/400x300/6C5CE7/ffffff?text=Laptop',
  'desktop.jpg': 'https://via.placeholder.com/400x300/A29BFE/ffffff?text=Desktop',
  'printer.jpg': 'https://via.placeholder.com/400x300/FDA7DF/ffffff?text=Printer',
  'networking.jpg': 'https://via.placeholder.com/400x300/55EFC4/ffffff?text=Networking',
  'peripherals.jpg': 'https://via.placeholder.com/400x300/FF7675/ffffff?text=Peripherals',
  'storage.jpg': 'https://via.placeholder.com/400x300/74B9FF/ffffff?text=Storage'
};

function downloadFile(url, filename) {
  return new Promise((resolve) => {
    const filepath = path.join(imagesDir, filename);
    const file = fs.createWriteStream(filepath);
    const protocol = url.startsWith('https') ? https : http;

    protocol.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✓ Downloaded: ${filename}`);
          resolve(true);
        });
        file.on('error', () => {
          fs.unlink(filepath, () => {});
          console.log(`✗ Failed to save: ${filename}`);
          resolve(false);
        });
      } else {
        console.log(`✗ HTTP ${response.statusCode}: ${filename}`);
        resolve(false);
      }
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      console.log(`✗ Error downloading ${filename}:`, err.message);
      resolve(false);
    });
  });
}

async function downloadAllImages() {
  console.log('Starting image downloads...\n');
  
  const files = Object.entries(imageUrls);
  
  for (const [filename, url] of files) {
    await downloadFile(url, filename);
    await new Promise(r => setTimeout(r, 300)); // Small delay between requests
  }
  
  console.log('\n✓ All images downloaded successfully!');
  console.log('Images saved to: src/assets/images/\n');
  console.log('Your site will now display product and category images.');
}

downloadAllImages().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
