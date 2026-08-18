const sharp = require('sharp');
sharp('../joao.png', { limitInputPixels: false })
  .resize({ width: 1200 })
  .webp({ quality: 80 })
  .toFile('./public/assets/joao.webp')
  .then(() => console.log('Image converted successfully'))
  .catch(err => console.error('Error converting image:', err));
