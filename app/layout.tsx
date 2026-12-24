import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Raleway } from "next/font/google"
import "./globals.css"

// latin-ext je nutný kvůli české diakritice
const raleway = Raleway({ subsets: ["latin", "latin-ext"], variable: "--font-raleway" })
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
})

const title = "Alena Ceplová | Svatební fotografka"
const description =
  "Svatební fotografie Aleny Ceplové. Portfolio svateb z kostela, lesa, zasněženého sadu i jezera a kontakt pro domluvu termínu."

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://alenaceplova.cz"),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "cs_CZ",
    type: "website",
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/svatby/v-jezere.jpg`, width: 1920, height: 1080, alt: "Novomanželé se líbají v jezeře" }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs" className={`${raleway.variable} ${cormorant.variable}`}>
      <body className="font-sans lining-nums antialiased">
        {children}
      </body>
    </html>
  )
}
