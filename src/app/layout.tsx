import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "JustCook - AI-Powered Recipe Manager & Meal Planner",
  description:
    "Organize recipes, plan meals, and generate smart grocery lists with cutting-edge AI technology. Clean, ad-free interface designed for modern home cooks.",
  keywords: [
    "recipe manager",
    "meal planner",
    "grocery list",
    "cooking app",
    "recipe organizer",
    "meal prep",
    "AI recipes",
  ],
  authors: [{ name: "JustCook" }],
  openGraph: {
    title: "JustCook - AI-Powered Recipe Manager & Meal Planner",
    description: "Turn recipe chaos into meal planning magic",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JustCook - AI-Powered Recipe Manager & Meal Planner",
    description: "Turn recipe chaos into meal planning magic",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
