import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Solar System Info",
  description:
    "Explore detailed stats, imagery, and stories from every planet in our solar system.",
  icons: {
    icon: [
     
      { url: "/favicon.ico", sizes: "any" }
    ],
    shortcut: ["/space_pointer.png"],
    apple: [{ url: "/softwareLogo.png", sizes: "180x180", type: "image/png" }]
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

