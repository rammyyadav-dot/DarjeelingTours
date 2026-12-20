// Public site address, no trailing slash. Set NEXT_PUBLIC_SITE_URL in the Cloudflare
// build settings (or edit the fallback below) so sitemap.xml and robots.txt use real URLs.
const FALLBACK = "https://darjeelingtours.in"
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK).replace(/\/+$/, "")
