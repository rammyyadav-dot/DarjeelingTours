import { MountainSnow, ArrowUpRight } from "lucide-react"
import "./globals.css"

export const metadata = {
  metadataBase: new URL("https://darjleeingtours.in"),
  title: "Darjeeling Tours | A guide to the hills",
  description: "Explore Darjeeling by heritage rail, through tea gardens and from Himalayan viewpoints.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <header>
      <a href="/" className="brand"><MountainSnow size={36}/>Darjeeling Tours</a>
      <nav><a href="/#experiences">Experiences</a><a href="/about">About</a>
        <a className="pill" href="/contact">Plan a trip <ArrowUpRight size={17}/></a>
      </nav>
    </header>
    {children}
  </body></html>
}
