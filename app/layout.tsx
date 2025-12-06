import type React from "react"
import type { Metadata } from "next"
import { Poppins, Playfair_Display, Great_Vibes } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
})

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
})

export const metadata: Metadata = {
  title: "BelleFood | Delicious Food Always - 24/7 Delivery",
  description:
    "Experience the best Nigerian cuisine with BelleFood. Fresh, hot, and delicious meals delivered to your doorstep. Fried Rice, Egusi, Yam Platter & more!",
  keywords: "BelleFood, Nigerian food, food delivery, Fried Rice, Egusi, Pounded Yam, Ikota, Lagos food",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} ${playfair.variable} ${greatVibes.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
