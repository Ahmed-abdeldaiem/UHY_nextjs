// One-off asset generator: builds the 1200×630 Open Graph / social share image
// (WhatsApp, LinkedIn, Facebook, X, Google Discover). Run: `node scripts/generate-og-image.mjs`
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const W = 1200;
const H = 630;

const background = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a1040"/>
      <stop offset="0.55" stop-color="#3D1A5C"/>
      <stop offset="1" stop-color="#592194"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="#ff9100"/>
  <text x="${W / 2}" y="470" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
        font-size="40" font-weight="600" fill="#ffffff" fill-opacity="0.92">Audit · Tax · Advisory — Egypt</text>
  <text x="${W / 2}" y="525" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
        font-size="26" fill="#ffffff" fill-opacity="0.7">Member firm of BOKS International</text>
</svg>`);

const logo = await sharp(path.join(publicDir, "logowhite-1.png"))
  .resize({ width: 900 })
  .toBuffer();
const { height: logoH } = await sharp(logo).metadata();

await sharp(background)
  .composite([{ input: logo, top: Math.round(230 - logoH / 2), left: (W - 900) / 2 }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(path.join(publicDir, "og-image.jpg"));

console.log("Wrote public/og-image.jpg");
