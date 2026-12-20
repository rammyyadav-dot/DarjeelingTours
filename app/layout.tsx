import { Outfit, Inter } from "next/font/google"
import Motion from "./motion"
import Analytics from "./analytics"
import WhatsApp from "./whatsapp"
import SiteHeader from "./site-header"
import SiteFooter from "./site-footer"
import { navData } from "@/lib/nav"
import { SITE_URL } from "@/lib/site"
import "./globals.css"

const display = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" })

const site = SITE_URL

export const metadata = {
  ...(site ? { metadataBase: new URL(site) } : {}),
  title: "Darjeeling Tours | Northeast India travel guide",
  description: "Discover 64 destinations across Sikkim, Meghalaya, Assam, Arunachal, Nagaland, Manipur, Mizoram, Tripura and the hills of North Bengal.",
  openGraph: { siteName: "Darjeeling Tours", type: "website" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const nav = navData()
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body id="top">
    <a className="skip" href="#content">Skip to content</a>
    <SiteHeader nav={nav}/>
    {children}
    <SiteFooter nav={nav}/>
    <Motion/>
    <WhatsApp/>
    <Analytics/>
  </body></html>
}
