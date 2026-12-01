// Crops the client's own photos from the audit screenshots (audit/screens) into AVIF/WebP variants in public/img.
// Run once: node scripts/prepare-images.mjs (sharp comes with Astro).
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const screens = path.resolve(here, "../../audit/screens");
const out = path.resolve(here, "../public/img");
const fold = path.join(screens, "home-desktop-fold.png");
const gallery = path.join(screens, "home-desktop-s06.png");

async function variants(src, region, name, widths, ratio) {
  for (const w of widths) {
    const h = Math.round(w / ratio);
    const base = sharp(src).extract(region).resize(w, h, { fit: "cover", position: "attention" })
      .modulate({ saturation: 0.96 }).sharpen({ sigma: 0.6 });
    await base.clone().avif({ quality: 58, effort: 6 }).toFile(path.join(out, `${name}-${w}.avif`));
    await base.clone().webp({ quality: 82, effort: 6 }).toFile(path.join(out, `${name}-${w}.webp`));
  }
}
// Facade: the slide area of the old homepage, without slider dots and the floating button.
const facade = { left: 130, top: 170, width: 1180, height: 626 };
await variants(fold, { left: 130, top: 190, width: 1180, height: 430 }, "facade-wide", [1180, 880, 600], 1180 / 430);
await variants(fold, { left: 420, top: 186, width: 800, height: 600 }, "facade-sign", [780, 560, 390], 4 / 3);
// Gallery thumbnails: ultrasound (diagnostics) and surgeons scrubbing in (operating rooms).
await variants(gallery, { left: 256, top: 28, width: 262, height: 222 }, "diagnostics", [262], 262 / 222);
await variants(gallery, { left: 922, top: 28, width: 262, height: 222 }, "surgery", [262], 262 / 222);
// Open Graph 1200x630.
await sharp(fold).extract(facade).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, "og-mediland.jpg"));
console.log("images ready");
