// Shrinks heavy images in /public in place (same file names, so no code changes).
// - JPEG: max 1920px wide, mozjpeg q80
// - PNG:  max 1600px wide (logos 1200px), palette-quantized
// - JFIF: re-encoded as .jpg next to the original (next/image cannot optimize .jfif)
// A file is only overwritten when the result is smaller. Originals stay in git history.
// Run: `node scripts/optimize-images.mjs`
import sharp from "sharp";
import { readdir, stat, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Windows: sharp keeps input files open via its cache, which blocks in-place writes
sharp.cache(false);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const MIN_BYTES = 120 * 1024;
const SKIP = new Set(["og-image.jpg", "logo-icon-2.jpg", "apple-touch-icon.png", "icon-192.png", "icon-512.png"]);

let saved = 0;
for (const name of await readdir(publicDir)) {
  if (SKIP.has(name)) continue;
  const file = path.join(publicDir, name);
  const ext = path.extname(name).toLowerCase();
  const { size } = await stat(file);
  if (![".jpg", ".jpeg", ".png", ".jfif"].includes(ext)) continue;
  if (ext !== ".jfif" && size < MIN_BYTES) continue;

  const isLogo = /logo/i.test(name);
  const img = sharp(file).rotate();
  let out;
  let target = file;
  if (ext === ".png") {
    out = await img
      .resize({ width: isLogo ? 1200 : 1600, withoutEnlargement: true })
      .png({ palette: true, quality: 85, compressionLevel: 9, effort: 10 })
      .toBuffer();
  } else {
    out = await img
      .resize({ width: 1920, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    if (ext === ".jfif") target = file.replace(/\.jfif$/i, ".jpg");
  }

  if (target !== file) {
    await writeFile(target, out);
    await unlink(file);
  } else if (out.length < size) {
    await writeFile(target, out);
  } else {
    continue;
  }
  saved += size - out.length;
  console.log(`${name} → ${path.basename(target)}  ${(size / 1024).toFixed(0)}KB → ${(out.length / 1024).toFixed(0)}KB`);
}
console.log(`Total saved: ${(saved / 1024 / 1024).toFixed(1)} MB`);
