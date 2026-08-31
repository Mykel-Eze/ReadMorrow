// Rasterizes the brand SVG into the PNG icons the PWA manifest needs.
// Run with: node scripts/generate-icons.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'public/icons');
const square = resolve(root, 'scripts/icon-source.svg');
const maskable = resolve(root, 'scripts/icon-maskable-source.svg');

const targets = [
  { src: square, size: 192, name: 'icon-192.png' },
  { src: square, size: 512, name: 'icon-512.png' },
  { src: square, size: 180, name: 'apple-touch-icon.png' },
  { src: maskable, size: 512, name: 'icon-maskable-512.png' },
];

await mkdir(outDir, { recursive: true });
for (const { src, size, name } of targets) {
  await sharp(src, { density: 384 })
    .resize(size, size)
    .png()
    .toFile(resolve(outDir, name));
  console.log(`✓ ${name} (${size}px)`);
}
