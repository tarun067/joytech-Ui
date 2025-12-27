const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'src/assets/data/products.json');
let products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));

// Map categories to image folders
const categoryImageMap = {
  'Wires & Cables': 'assets/images/wires-cables/wires-cables.svg',
  'Switchgear & Circuit Protection': 'assets/images/switchgear/switchgear.svg',
  'Industrial Automation & Control': 'assets/images/automation/automation.svg',
  'Lighting & Wiring Devices': 'assets/images/lighting/lighting.svg',
  'Electric Motors': 'assets/images/motors/motors.svg',
  'Safety Products': 'assets/images/safety/safety.svg',
  'IT Products': 'assets/images/it-products/it-products.svg'
};

// Update all products with correct image paths
products = products.map(product => {
  const categoryImage = categoryImageMap[product.category];
  return {
    ...product,
    images: categoryImage ? [categoryImage] : []
  };
});

// Write back to file
fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));

console.log('✓ Updated all product images with category-based paths');
console.log(`✓ Total products updated: ${products.length}`);
