import sharp from 'sharp';
// Uso: node scripts/gen-icons.mjs  (genera favicon-32.png y apple-touch-icon.png desde public/favicon.svg)
const root = process.cwd();
const svg = `${root}/public/favicon.svg`;
await sharp(svg, { density: 300 }).resize(32, 32).png().toFile(`${root}/public/favicon-32.png`);
await sharp(svg, { density: 600 }).resize(180, 180).png().toFile(`${root}/public/apple-touch-icon.png`);
console.log('iconos ok');
