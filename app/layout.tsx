import { MountainSnow, ArrowUpRight } from "lucide-react"
import { Outfit, Inter } from "next/font/google"
import Motion from "./motion"
import "./globals.css"

const display = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" })

export const metadata = {
  title: "Darjeeling Tours | A guide to the hills",
  description: "Explore Darjeeling by heritage rail, through tea gardens and from Himalayan viewpoints.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>
    <a className="skip" href="#content">Skip to content</a>
    <header>
      <a href="/" className="brand"><MountainSnow size={30} strokeWidth={1.5}/>Darjeeling Tours</a>
      <nav><a href="/#experiences">Experiences</a><a href="/about">About</a>
        <a className="pill" href="/contact">Plan a trip <ArrowUpRight size={17}/></a>
      </nav>
    </header>
    {children}
    <footer>
      <a href="/">Darjeeling Tours</a>
      <span className="credit">Photography via Unsplash contributors</span>
      <a href="/contact">Plan a trip ↗</a>
    </footer>
    <Motion/>
  </body></html>
}
