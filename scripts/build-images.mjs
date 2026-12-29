// Writes web-sized images into public/ from the originals in assets/.
// The site is a static export (no image server), so every size the page
// uses has to exist as a file. Runs before `dev` and `build`; unchanged
// images are skipped, so repeat runs are quick.
//
//   assets/logo.png             -> public/logo.png (640 px wide)
//   assets/reviews/review-N.jpg -> public/reviews/thumb/N.jpg (360 px, gallery)
//                                  public/reviews/N.jpg       (720 px, lightbox)
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import sharp from "sharp";

const jobs = [{ from: "assets/logo.png", to: "public/logo.png", width: 640, format: "png" }];

for (const file of readdirSync("assets/reviews")) {
  const n = file.match(/^review-(\d+)\.jpg$/)?.[1];
  if (!n) continue;
  const from = `assets/reviews/${file}`;
  jobs.push({ from, to: `public/reviews/thumb/${n}.jpg`, width: 360, format: "jpeg" });
  jobs.push({ from, to: `public/reviews/${n}.jpg`, width: 720, format: "jpeg" });
}

mkdirSync("public/reviews/thumb", { recursive: true });

let written = 0;
for (const { from, to, width, format } of jobs) {
  if (existsSync(to) && statSync(to).mtimeMs >= statSync(from).mtimeMs) continue;
  const img = sharp(from).rotate().resize({ width, withoutEnlargement: true });
  await (format === "png"
    ? img.png({ compressionLevel: 9, palette: true })
    : img.jpeg({ quality: 72, mozjpeg: true, progressive: true })
  ).toFile(to);
  written++;
}

console.log(`build-images: ${written} written, ${jobs.length - written} up to date`);
