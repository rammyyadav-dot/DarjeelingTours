import Script from "next/script"

// Google Analytics 4. Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) in the Cloudflare build
// variables, or put the ID in FALLBACK. With no valid ID nothing is loaded.
const FALLBACK = ""
const raw = (process.env.NEXT_PUBLIC_GA_ID || FALLBACK).trim()
export const GA_ID = /^G-[A-Z0-9]+$/i.test(raw) ? raw : ""

export default function Analytics() {
  if (!GA_ID) return null
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive"/>
    <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
  </>
}
