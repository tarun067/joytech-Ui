const fs = require('fs');
const path = require('path');

// Create assets/images directory if it doesn't exist
const imagesDir = path.join(__dirname, 'src/assets/images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
  console.log('✓ Created images directory');
}

// SVG placeholder images with category-specific designs
const svgImages = {
  'wires-cables.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#FF6B6B"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">⚡ Wires & Cables</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">High Quality Electrical</text>
  </svg>`,
  
  'switchgear.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#4ECDC4"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🔌 Switchgear</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Circuit Protection</text>
  </svg>`,
  
  'automation.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#45B7D1"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">⚙️ Automation</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Industrial Control</text>
  </svg>`,
  
  'lighting.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#FFA502"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">💡 Lighting</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">LED & Wiring Devices</text>
  </svg>`,
  
  'motors.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#95E1D3"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🔧 Electric Motors</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">AC, DC & Geared Motors</text>
  </svg>`,
  
  'safety-helmet.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F38181"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🛡️ Safety Helmets</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Head Protection</text>
  </svg>`,
  
  'safety-goggles.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#AA96DA"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">👓 Safety Goggles</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Eye Protection</text>
  </svg>`,
  
  'safety-gloves.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#FCBAD3"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🧤 Safety Gloves</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Hand Protection</text>
  </svg>`,
  
  'safety-shoes.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#A8D8EA"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">👢 Safety Shoes</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Foot Protection</text>
  </svg>`,
  
  'safety-mask.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#FFAAA5"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">😷 Safety Masks</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Respiratory Protection</text>
  </svg>`,
  
  'safety-apparel.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#74B9FF"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">👔 Safety Apparel</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Body Protection</text>
  </svg>`,
  
  'laptop.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#6C5CE7"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">💻 Laptops</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">HP, Dell, Lenovo, Acer</text>
  </svg>`,
  
  'desktop.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#A29BFE"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🖥️ Desktops</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Workstations & PCs</text>
  </svg>`,
  
  'printer.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#FDA7DF"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🖨️ Printers</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Laser & Inkjet</text>
  </svg>`,
  
  'networking.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#55EFC4"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🌐 Networking</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Routers & Switches</text>
  </svg>`,
  
  'peripherals.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#FF7675"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🖱️ Peripherals</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">Mouse, Keyboard, USB</text>
  </svg>`,
  
  'storage.svg': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#74B9FF"/>
    <text x="50%" y="50%" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">💾 Storage</text>
    <text x="50%" y="70%" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">HDD, SSD, USB Drives</text>
  </svg>`
};

// Create SVG files
let created = 0;
for (const [filename, content] of Object.entries(svgImages)) {
  const filepath = path.join(imagesDir, filename);
  fs.writeFileSync(filepath, content);
  created++;
}

console.log(`✓ Created ${created} SVG placeholder images`);
console.log('✓ Images saved to: src/assets/images/');
console.log('\nNow update your products.json to use .svg extensions instead of .jpg');
