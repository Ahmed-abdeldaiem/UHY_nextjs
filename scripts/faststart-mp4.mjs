// Moves an MP4's "moov" index in front of "mdat" (like `qt-faststart` /
// ffmpeg `-movflags +faststart`) so browsers can start playback before the
// whole file has downloaded. Chunk offsets (stco/co64) are shifted accordingly.
// Run: `node scripts/faststart-mp4.mjs <in.mp4> [out.mp4]` (out defaults to in)
import { readFile, writeFile } from "node:fs/promises";

const CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl", "edts", "dinf", "udta", "mvex"]);

function readBoxes(buf, start, end) {
  const boxes = [];
  let pos = start;
  while (pos + 8 <= end) {
    let size = buf.readUInt32BE(pos);
    const type = buf.toString("latin1", pos + 4, pos + 8);
    let header = 8;
    if (size === 1) {
      size = Number(buf.readBigUInt64BE(pos + 8));
      header = 16;
    } else if (size === 0) {
      size = end - pos;
    }
    if (size < header || pos + size > end) throw new Error(`Malformed box "${type}" at ${pos}`);
    boxes.push({ type, start: pos, size, header });
    pos += size;
  }
  return boxes;
}

function shiftChunkOffsets(moov, delta) {
  const walk = (start, end) => {
    for (const box of readBoxes(moov, start, end)) {
      const body = box.start + box.header;
      if (CONTAINERS.has(box.type)) {
        walk(body, box.start + box.size);
      } else if (box.type === "stco") {
        const count = moov.readUInt32BE(body + 4);
        for (let i = 0; i < count; i++) {
          const at = body + 8 + i * 4;
          const next = moov.readUInt32BE(at) + delta;
          if (next > 0xffffffff) throw new Error("Offset overflow: stco → co64 upgrade not supported");
          moov.writeUInt32BE(next, at);
        }
      } else if (box.type === "co64") {
        const count = moov.readUInt32BE(body + 4);
        for (let i = 0; i < count; i++) {
          const at = body + 8 + i * 8;
          moov.writeBigUInt64BE(moov.readBigUInt64BE(at) + BigInt(delta), at);
        }
      }
    }
  };
  walk(0, moov.length);
}

export async function faststart(input, output = input) {
  const buf = await readFile(input);
  const top = readBoxes(buf, 0, buf.length);
  const moovIdx = top.findIndex((b) => b.type === "moov");
  const mdatIdx = top.findIndex((b) => b.type === "mdat");
  if (moovIdx < 0 || mdatIdx < 0) throw new Error("moov or mdat box not found");
  if (moovIdx < mdatIdx) return false; // already faststart

  const moovBox = top[moovIdx];
  const moov = Buffer.from(buf.subarray(moovBox.start, moovBox.start + moovBox.size));
  // Everything from mdat onwards moves forward by the size of moov
  shiftChunkOffsets(moov, moovBox.size);

  const parts = [];
  for (const [i, box] of top.entries()) {
    if (i === moovIdx) continue;
    if (i === mdatIdx) parts.push(moov);
    parts.push(buf.subarray(box.start, box.start + box.size));
  }
  await writeFile(output, Buffer.concat(parts));
  return true;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [input, output] = process.argv.slice(2);
  if (!input) throw new Error("Usage: node scripts/faststart-mp4.mjs <in.mp4> [out.mp4]");
  console.log((await faststart(input, output)) ? "moov moved to front" : "already faststart");
}
