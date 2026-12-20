import { SITE_URL as origin } from "@/lib/site"
import localFont from "next/font/local"
import Motion from "./motion"
import Analytics from "./analytics"
import WhatsApp from "./whatsapp"
import SiteHeader from "./site-header"
import SiteFooter from "./site-footer"
import { navData } from "@/lib/nav"
import "./globals.css"

const display = localFont({ src: "./fonts/outfit.woff2", weight: "100 900", variable: "--font-display", display: "swap" })
const body = localFont({ src: "./fonts/inter.woff2", weight: "100 900", variable: "--font-body", display: "swap" })


const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": origin + "/#operator",
      name: "Darjeeling Tours", url: origin + "/",
      parentOrganization: { "@type": "Organization", name: "JobReady Business OS Private Limited" },
      areaServed: ["Darjeeling", "Northeast India"]
    },
    {
      "@type": "WebSite", name: "Darjeeling Tours", url: origin + "/",
      publisher: { "@id": origin + "/#operator" }
    }
  ]
}

export const metadata = {
  metadataBase: new URL(origin),
  title: "Darjeeling Tours | Northeast India, Tailor-Made for You Since 1988",
  description: "Northeast India, tailor-made for you since 1988. Trips across Darjeeling, Sikkim, Meghalaya, Assam, Arunachal, Nagaland, Manipur, Mizoram and Tripura.",
  openGraph: { siteName: "Darjeeling Tours", type: "website" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const nav = navData()
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body id="top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}/>
    <a className="skip" href="#content">Skip to content</a>
    <SiteHeader nav={nav}/>
    {children}
    <SiteFooter nav={nav}/>
    <Motion/>
    <WhatsApp/>
    <Analytics/>
  </body></html>
}
