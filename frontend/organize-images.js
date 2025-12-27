const fs = require('fs');
const path = require('path');

// Define folder structure
const imageFolders = {
  'wires-cables': ['wires-cables', 'cables', 'electrical-wire'],
  'switchgear': ['switchgear', 'circuit-protection', 'breaker'],
  'automation': ['automation', 'industrial-automation', 'control-gear'],
  'lighting': ['lighting', 'wiring-devices', 'led-bulb'],
  'motors': ['motors', 'electric-motors', 'geared-motors'],
  'safety': ['safety-helmet', 'safety-goggles', 'safety-gloves', 'safety-shoes', 'safety-mask', 'safety-apparel'],
  'it-products': ['laptop', 'desktop', 'printer', 'networking', 'peripherals', 'storage']
};

// Create directory structure
const baseImagesDir = path.join(__dirname, 'src/assets/images');
const imageFolderPaths = {
  'wires-cables': path.join(baseImagesDir, 'wires-cables'),
  'switchgear': path.join(baseImagesDir, 'switchgear'),
  'automation': path.join(baseImagesDir, 'automation'),
  'lighting': path.join(baseImagesDir, 'lighting'),
  'motors': path.join(baseImagesDir, 'motors'),
  'safety': path.join(baseImagesDir, 'safety'),
  'it-products': path.join(baseImagesDir, 'it-products')
};

// Create folders
Object.entries(imageFolderPaths).forEach(([category, folderPath]) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log(`✓ Created folder: images/${category}/`);
  }
});

// SVG templates for each category
const svgTemplates = {
  'wires-cables': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#FF6B6B;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#EE5A6F;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad1)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">⚡</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">Wires & Cables</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">High Quality Electrical Products</text>
  </svg>`,

  'switchgear': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#4ECDC4;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#44A0A0;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad2)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">🔌</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">Switchgear</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">Circuit Protection Systems</text>
  </svg>`,

  'automation': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#45B7D1;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#3A9FB0;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad3)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">⚙️</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">Automation</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">Industrial Control Solutions</text>
  </svg>`,

  'lighting': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#FFA502;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#FF8C00;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad4)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">💡</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">Lighting</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">LED & Wiring Devices</text>
  </svg>`,

  'motors': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#95E1D3;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#6FCF97;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad5)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">🔧</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">Motors</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">Electric Motor Solutions</text>
  </svg>`,

  'safety-helmet': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#F38181;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#E06666;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad6)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">🛡️</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">Safety Products</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">Professional Protection Gear</text>
  </svg>`,

  'laptop': `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad7" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#6C5CE7;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#5A4CB8;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#grad7)"/>
    <circle cx="100" cy="100" r="40" fill="rgba(255,255,255,0.2)"/>
    <circle cx="320" cy="200" r="50" fill="rgba(255,255,255,0.15)"/>
    <text x="50%" y="40%" font-size="56" fill="white" text-anchor="middle" font-weight="bold">💻</text>
    <text x="50%" y="60%" font-size="28" fill="white" text-anchor="middle" font-weight="600">IT Products</text>
    <text x="50%" y="75%" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">Computers & Peripherals</text>
  </svg>`
};

// Create SVG files in each category folder
const categoryImageMapping = {
  'wires-cables': ['wires-cables.svg'],
  'switchgear': ['switchgear.svg'],
  'automation': ['automation.svg'],
  'lighting': ['lighting.svg'],
  'motors': ['motors.svg'],
  'safety': ['safety.svg'],
  'it-products': ['it-products.svg']
};

Object.entries(categoryImageMapping).forEach(([category, files]) => {
  const templateName = Object.keys(svgTemplates).find(key => key === category || key.startsWith(category.split('-')[0])) || 'wires-cables';
  const svgContent = svgTemplates[templateName] || svgTemplates['wires-cables'];
  
  files.forEach(filename => {
    const filePath = path.join(imageFolderPaths[category], filename);
    fs.writeFileSync(filePath, svgContent);
  });
  console.log(`✓ Created images in: images/${category}/`);
});

console.log('\n✓ Image folder structure created successfully!');
console.log('\nFolder structure:');
console.log('  assets/images/');
console.log('  ├── wires-cables/');
console.log('  ├── switchgear/');
console.log('  ├── automation/');
console.log('  ├── lighting/');
console.log('  ├── motors/');
console.log('  ├── safety/');
console.log('  └── it-products/');
