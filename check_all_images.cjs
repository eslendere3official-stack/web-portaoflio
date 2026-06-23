const fs = require('fs');
const path = require('path');

const dir = './public/images';
try {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stats = fs.statSync(filePath);
    const buf = fs.readFileSync(filePath);
    const magic = buf.length >= 12 ? buf.toString('hex', 0, 12) : buf.toString('hex');
    console.log(`${file}: size=${stats.size} bytes, magic=${magic}`);
  });
} catch (e) {
  console.error(e.message);
}
