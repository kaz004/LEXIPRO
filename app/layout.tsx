import type React from "react"
import type { Metadata } from "next"
import { Inter, Newsreader } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"

const inter = Inter({ subsets: ["latin"] })
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: "LexiPro: legal workspace demo",
  description: "A demo legal workspace for lawyers and clients: cases, documents, appointments and an AI assistant."
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${serif.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
