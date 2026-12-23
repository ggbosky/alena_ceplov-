import { widths } from "./lib/image-widths.mjs"

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Na GitHub Pages web běží v podsložce s názvem repozitáře, jinde v kořeni.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: widths,
    imageSizes: [],
  },
}

export default nextConfig
