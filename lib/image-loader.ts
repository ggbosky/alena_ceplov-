import { widths } from "./image-widths.mjs"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const size = widths.find((w) => w >= width) ?? widths[widths.length - 1]
  return `${basePath}/_optimized${src.replace(/\.jpe?g$/i, "")}-${size}.webp`
}
