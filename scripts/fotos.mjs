// Runs automatically before every `npm run build`.
// For every photo in public/fotos it makes the smaller "-1280" copy
// that phones load, and prints each photo's size (w and h) so you
// can copy them into lib/content.js. It also makes .webp copies of
// both sizes, which modern browsers load instead (smaller files).
import { readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = "public/fotos";
for (const dir of readdirSync(root)) {
  const folder = join(root, dir);
  if (!statSync(folder).isDirectory()) continue;
  for (const file of readdirSync(folder)) {
    if (!/\.jpe?g$/i.test(file) || /-1280\.jpe?g$/i.test(file)) continue;
    const src = join(folder, file);
    const small = src.replace(/\.(jpe?g)$/i, "-1280.$1");
    const { width, height } = await sharp(src).metadata();
    if (!existsSync(small)) {
      await sharp(src).resize(1280, 1280, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, progressive: true, mozjpeg: true }).withIccProfile("srgb").toFile(small);
      console.log(`made phone copy: ${small}`);
    }
    // WebP copies: same pictures, about a third smaller, for faster pages.
    for (const jpg of [src, small]) {
      const webp = jpg.replace(/\.jpe?g$/i, ".webp");
      if (!existsSync(webp)) await sharp(jpg).webp({ quality: 80 }).toFile(webp);
    }
    console.log(`${dir}/${file}  w: ${width}, h: ${height}`);
  }
}
