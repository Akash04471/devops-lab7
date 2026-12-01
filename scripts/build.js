const fs = require('node:fs');
const path = require('node:path');

const projectDirectory = path.resolve(__dirname, '..');
const outputDirectory = path.join(projectDirectory, 'dist');

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });
fs.copyFileSync(
  path.join(projectDirectory, 'index.html'),
  path.join(outputDirectory, 'index.html'),
);

console.log('Build successful: dist/index.html');
