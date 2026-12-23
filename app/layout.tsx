import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// latin-ext je nutný kvůli české diakritice
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], variable: "--font-playfair" })

const title = "Alena Ceplová | Svatební fotografka"
const description =
  "Svatební fotografie Aleny Ceplové. Portfolio svateb z kostela, lesa, zasněženého sadu i jezera a kontakt pro domluvu termínu."

export const metadata: Metadata = {
  metadataBase: new URL("https://alenaceplova.cz"),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "cs_CZ",
    type: "website",
    images: [{ url: "/svatby/v-jezere.jpg", width: 1920, height: 1080, alt: "Novomanželé se líbají v jezeře" }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
