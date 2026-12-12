import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Regenerates public/og-default.jpg (1200x630) from the brand logo.
// Brand palette: navy #1f3550 / #16202f, accent orange #fa6723.
const ROOT = process.cwd();
const LOGO = path.join(ROOT, 'src', 'assets', 'brand', 'logo-white.png');
const OUT = path.join(ROOT, 'public', 'og-default.jpg');

const W = 1200;
const H = 630;

const logoBuf = fs.readFileSync(LOGO);
const logoMeta = await sharp(logoBuf).metadata();
const logoWidth = 800;
const logoHeight = Math.round((logoWidth * logoMeta.height) / logoMeta.width);
const logoX = Math.round((W - logoWidth) / 2);
const logoY = 205;
const logoDataUri = `data:image/png;base64,${logoBuf.toString('base64')}`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1f3550"/>
      <stop offset="1" stop-color="#16202f"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.42" r="0.6">
      <stop offset="0" stop-color="#2a4a74" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#2a4a74" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <image href="${logoDataUri}" x="${logoX}" y="${logoY}" width="${logoWidth}" height="${logoHeight}"/>
  <rect x="${Math.round((W - 72) / 2)}" y="${logoY + logoHeight + 34}" width="72" height="4" rx="2" fill="#fa6723"/>
  <text x="${W / 2}" y="${logoY + logoHeight + 78}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" letter-spacing="6" fill="#c9d6e6">CONTACT CENTER</text>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(OUT);
console.log('OK:', OUT, `(${W}x${H})`);
