// One-off asset generator: builds crawler-friendly favicons (ICO + PNG) from
// the brand mark. Google Search is unreliable with JPEG favicons, so we ship a
// real /favicon.ico plus PNG sizes. Run: `node scripts/generate-favicons.mjs`
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const source = path.join(publicDir, "logo-icon-2.jpg");

/** Resize the brand mark to a square PNG buffer on a white background. */
async function pngBuffer(size) {
  return sharp(source)
    .resize(size, size, { fit: "contain", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .png()
    .toBuffer();
}

/** Pack PNG buffers into a single multi-resolution .ico (PNG-encoded entries). */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + 16 * images.length;
  const entries = [];
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

async function main() {
  const icoSizes = [16, 32, 48];
  const icoImages = await Promise.all(
    icoSizes.map(async (size) => ({ size, data: await pngBuffer(size) })),
  );
  await writeFile(path.join(publicDir, "favicon.ico"), buildIco(icoImages));

  const pngTargets = [
    ["favicon-48x48.png", 48],
    ["favicon-96x96.png", 96],
    ["apple-touch-icon.png", 180],
    ["icon-192.png", 192],
    ["icon-512.png", 512],
  ];
  for (const [name, size] of pngTargets) {
    await writeFile(path.join(publicDir, name), await pngBuffer(size));
  }

  console.log("Generated: favicon.ico + " + pngTargets.map((p) => p[0]).join(", "));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
