// GitHub Pages neumí zmenšovat fotky za běhu, proto se WebP varianty připraví před buildem.
import { mkdir, readdir } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"
import { widths } from "../lib/image-widths.mjs"

const source = "public/svatby"
const target = "public/_optimized/svatby"

await mkdir(target, { recursive: true })
const files = (await readdir(source)).filter((file) => /\.jpe?g$/i.test(file))
await Promise.all(
  files.flatMap((file) =>
    widths.map((width) =>
      sharp(path.join(source, file))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(target, `${path.parse(file).name}-${width}.webp`)),
    ),
  ),
)
console.log(`Připraveno ${files.length * widths.length} variant fotek`)
