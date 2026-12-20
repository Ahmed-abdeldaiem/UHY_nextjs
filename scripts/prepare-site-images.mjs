// Builds the website image set from the staging library in
// public/New_Images_For_Website (not committed) into public/images (committed).
//
// - Copies only the photos the site uses, with clean, stable names
// - Resizes (longest side ≤ 2000px) and re-encodes as progressive mozjpeg
// - Builds wide "hero composites" from portrait photos: the sharp photo sits on
//   one side, the other side is a soft blurred extension of the same photo
//   (that side sits under the hero text). One version per reading direction, so
//   photos are never mirrored (no reversed signs or book titles in Arabic).
//
// Run: `node scripts/prepare-site-images.mjs`
import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { faststart } from "./faststart-mp4.mjs";

sharp.cache(false); // Windows: avoid holding file handles open

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const SRC = path.join(publicDir, "New_Images_For_Website");
const OUT = path.join(publicDir, "images");

/** [source (relative to staging), target (relative to public/images)] */
const copies = [
  // Home hero
  ["partners/mohamed-arafa-desk-portrait-4.jpg", "hero/arafa-desk.jpg"],
  ["partners/waled-mounir-desk-1.jpg", "hero/mounir-desk.jpg"],
  ["team/team-line-uhy-sign-landscape.jpg", "hero/team-line.jpg"],
  // About
  ["team/team-group-uhy-sign-landscape.jpg", "about/team-group-uhy-sign.jpg"],
  ["partners/partners-together-boks-wall-4.jpg", "about/partners-boks-wall.jpg"],
  ["team/team-group-boks-wall-2.jpg", "about/team-group-boks-wall.jpg"],
  // Life at the office (About gallery)
  ["work/meeting-room-waled-flipchart-presenting.jpg", "office-life/flipchart-presenting.jpg"],
  ["work/team-open-office-wide.jpg", "office-life/open-office.jpg"],
  ["work/meeting-room-partners-briefing-wide.jpg", "office-life/partners-briefing.jpg"],
  ["work/team-boks-sign-desk.jpg", "office-life/boks-sign-desk.jpg"],
  ["work/meeting-room-mohamed-whiteboard-writing.jpg", "office-life/whiteboard.jpg"],
  ["work/team-rollup-notes.jpg", "office-life/rollup-notes.jpg"],
  // Alexandria office (Locations)
  ["office/entrance-sign-stone-wall.jpg", "office/entrance-sign.jpg"],
  ["office/lobby-waiting-meeting-room.jpg", "office/lobby.jpg"],
  ["office/meeting-room-sign-table.jpg", "office/meeting-room.jpg"],
  ["office/waiting-area.jpg", "office/waiting-area.jpg"],
  // Expertise hero
  ["work/meeting-room-full-team-landscape.jpg", "expertise/team-meeting.jpg"],
  // Services (one real photo per service page)
  ["partners/mohamed-arafa-desk-writing-1.jpg", "services/audit-and-review.jpg"],
  ["work/accounting-dept-door-team-2.jpg", "services/bookkeeping.jpg"],
  ["partners/waled-mounir-laptop-2.jpg", "services/tax.jpg"],
  ["partners/waled-mounir-office-door-2.jpg", "services/transfer-pricing.jpg"],
  ["work/meeting-room-three-members-rollup.jpg", "services/internal-audit.jpg"],
  ["partners/mohamed-arafa-office-door-2.jpg", "services/fraud-examination.jpg"],
  ["work/team-boks-sign-laptop-back.jpg", "services/financial-assessment.jpg"],
  ["work/meeting-room-waled-reviewing-notes.jpg", "services/feasibility-studies.jpg"],
  ["work/meeting-room-waled-leading-1.jpg", "services/management-consulting.jpg"],
  ["work/meeting-room-team-meeting-2.jpg", "services/corporate-governance.jpg"],
  ["partners/waled-mounir-phone-call.jpg", "services/contract-consulting.jpg"],
  ["work/meeting-room-full-team-wide.jpg", "services/corporate-institutions.jpg"],
  // Team headshots (01 Mohamed Arafa, 02 Waled Mounir, 03–11 team)
  ...Array.from({ length: 11 }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return [`team/team-member-${n}.jpg`, `team/member-${n}.jpg`];
  }),
];

/** Portrait photos turned into wide hero backgrounds. focusY: 0 = top, 1 = bottom. */
const composites = [
  { src: "partners/mohamed-arafa-desk-portrait-4.jpg", out: "hero/arafa-desk-wide", focusY: 0.42 },
  { src: "partners/waled-mounir-desk-1.jpg", out: "hero/mounir-desk-wide", focusY: 0.4 },
  { src: "office/reception-sign-stone-wall.jpg", out: "office/reception-wide", focusY: 0.38 },
  { src: "partners/waled-mounir-boks-wall-welcome.jpg", out: "contact/welcome-wide", focusY: 0.43 },
];

const jpeg = (img) => img.jpeg({ quality: 80, mozjpeg: true, progressive: true });

async function copyOne(from, to) {
  const target = path.join(OUT, to);
  await mkdir(path.dirname(target), { recursive: true });
  await jpeg(
    sharp(path.join(SRC, from)).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }),
  ).toFile(target);
}

async function buildComposite({ src, out, focusY }) {
  const W = 2400;
  const H = 1100;
  const panelW = 1180;
  const feather = 280;
  const file = path.join(SRC, src);
  const { width, height } = await sharp(file).metadata();

  // Sharp panel: crop the source to the panel's aspect around focusY
  const cropH = Math.min(height, Math.round(width * (H / panelW)));
  const top = Math.max(0, Math.min(height - cropH, Math.round(height * focusY - cropH / 2)));
  const panel = await sharp(file)
    .extract({ left: 0, top, width, height: cropH })
    .resize(panelW, H)
    .toBuffer();

  // Soft background: same photo, blurred and dimmed (sits under the hero text)
  const background = await sharp(file)
    .resize(W, H, { fit: "cover", position: "attention" })
    .blur(90)
    .modulate({ brightness: 0.6, saturation: 0.8 })
    .toBuffer();

  for (const dir of ["ltr", "rtl"]) {
    // ltr: photo on the right (text on the left); rtl: photo on the left
    const stops =
      dir === "ltr"
        ? `<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${feather / panelW}" stop-color="#fff" stop-opacity="1"/>`
        : `<stop offset="${1 - feather / panelW}" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>`;
    const mask = Buffer.from(
      `<svg width="${panelW}" height="${H}"><defs><linearGradient id="m" x1="0" x2="1">${stops}</linearGradient></defs><rect width="100%" height="100%" fill="url(#m)"/></svg>`,
    );
    const feathered = await sharp(panel).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
    const target = path.join(OUT, `${out}-${dir}.jpg`);
    await mkdir(path.dirname(target), { recursive: true });
    await jpeg(
      sharp(background).composite([{ input: feathered, left: dir === "ltr" ? W - panelW : 0, top: 0 }]),
    ).toFile(target);
  }
}

for (const [from, to] of copies) await copyOne(from, to);
for (const c of composites) await buildComposite(c);

// Office tour video (already compressed) — clean, URL-safe name
await mkdir(path.join(publicDir, "videos"), { recursive: true });
const videoOut = path.join(publicDir, "videos", "uhy-office-tour.mp4");
await copyFile(path.join(SRC, "Uhy Office Video Branded.mp4"), videoOut);
await faststart(videoOut); // index first → playback starts before the full download

console.log(`Done: ${copies.length} photos, ${composites.length * 2} hero composites, 1 video → public/images, public/videos`);
