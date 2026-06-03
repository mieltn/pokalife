import React from "react"
import type { Metadata, Viewport } from "next"
import { Hanken_Grotesk, Geist_Mono } from "next/font/google"

import "./globals.css"

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  weight: ["300", "400", "500", "600", "700"],
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})
export const metadata: Metadata = {
  title: "poka.jpg - art director & 3d designer",
  description:
    "portfolio of david krivets, art director and 3d designer. cgi, vfx, product video, commercials & advertising.",
}

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${hankenGrotesk.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
