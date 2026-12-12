import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
// Legacy site export (not committed). Extract the original WordPress download to
// `_legacy/www.dpservices.eu/` before running this script.
const SRC = path.join(ROOT, '_legacy', 'www.dpservices.eu', 'wp-content', 'uploads');
const OUT = path.join(ROOT, 'src', 'assets');
const BRAND = path.join(OUT, 'brand');
const PHOTOS = path.join(OUT, 'photos');
const CLIENTS = path.join(OUT, 'clients');

function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function stripMeta(buf) {
  return sharp(buf).rotate().toBuffer();
}

// Copy + lightly normalize source images (keep original dimensions; Astro <Picture> optimizes at build).
const copies = [
  ['2021/12/DP-services-logo-white-1.png', 'brand/logo-white.png'],
  ['2022/09/Shutter-scaled.jpg', 'photos/hero-office.jpg'],
  ['2022/09/AdobeStock_493691676-1-scaled.jpg', 'photos/team-1.jpg'],
  ['2022/09/AdobeStock_493691676-2-scaled.jpg', 'photos/team-2.jpg'],
  ['2022/08/Untitled-1.png', 'photos/team-3.png'],
  ['2018/12/10-Emission-dappel-1200x500-1-1200x500.jpg', 'photos/callcenter-floor.jpg'],
  ['2022/09/AdobeStock_493691676-1200x500.jpg', 'blog/personeelstekort.jpg'],
  ['2021/10/20230106_154728-1200x500.webp', 'blog/marokko.webp'],
  ['2018/12/Callcenter-Tanger-1-4-1200x500.webp', 'blog/tanger.webp'],
  ['2023/02/notre-personel-new-1-1-1200x500.webp', 'blog/klantenservice.webp'],
  ['2018/12/10-Emission-dappel-1200x500-1-1200x500.jpg', 'blog/blije-medewerkers.jpg'],
  ['2021/12/kpn-logo-png-1.png', 'clients/kpn.png'],
  ['2021/12/Proximus-Logo.wine_-1.png', 'clients/proximus.png'],
  ['2021/12/Logo_TotalEnergies.svg-1.png', 'clients/totalenergies.png'],
  ['2021/12/vodqafon_png-removebg-preview.png', 'clients/vodafone.png'],
  ['2021/12/essent-600.png', 'clients/essent.png'],
  ['2021/12/citroenlogo-freelogovectors.net-bsx1n4.png', 'clients/citroen.png'],
  ['2021/12/eneco-logo-1.png', 'clients/eneco.png'],
];

for (const [src, dest] of copies) {
  const from = path.join(SRC, src);
  const to = path.join(OUT, dest);
  if (!fs.existsSync(from)) {
    console.log('MISSING:', src);
    continue;
  }
  ensure(path.dirname(to));
  const buf = await stripMeta(fs.readFileSync(from));
  fs.writeFileSync(to, buf);
  console.log('OK:', dest);
}

// Generate a navy version of the logo for light backgrounds.
async function recolorLogo() {
  const white = path.join(BRAND, 'logo-white.png');
  if (!fs.existsSync(white)) return;
  const meta = await sharp(white).metadata();
  const { width, height } = meta;
  // navy #1F3550 (brand dark)
  const color = await sharp({
    create: { width, height, channels: 4, background: { r: 31, g: 53, b: 80, alpha: 1 } },
  })
    .png()
    .toBuffer();
  const navy = await sharp(color)
    .composite([{ input: white, blend: 'dest-in' }])
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(BRAND, 'logo-navy.png'), navy);
  console.log('OK: brand/logo-navy.png');
}
await recolorLogo();

// Generate favicon (simple rounded "DP" monogram would be ideal, but keep it simple:
// reuse the white logo flattened on navy for a clear square favicon).
async function favicon() {
  const white = path.join(BRAND, 'logo-white.png');
  if (!fs.existsSync(white)) return;
  const meta = await sharp(white).metadata();
  const size = 512;
  const logoResized = await sharp(white).resize({ width: Math.round(size * 0.7), fit: 'inside' }).toBuffer();
  const navy = { r: 31, g: 53, b: 80, alpha: 1 };
  const base = await sharp({ create: { width: size, height: size, channels: 4, background: navy } }).png().toBuffer();
  const logoMeta = await sharp(logoResized).metadata();
  const left = Math.round((size - logoMeta.width) / 2);
  const top = Math.round((size - logoMeta.height) / 2);
  const fav = await sharp(base).composite([{ input: logoResized, left, top }]).png().toBuffer();
  fs.writeFileSync(path.join(ROOT, 'public', 'favicon.png'), fav);
  console.log('OK: public/favicon.png');
}
ensure(path.join(ROOT, 'public'));
await favicon();

console.log('DONE');
