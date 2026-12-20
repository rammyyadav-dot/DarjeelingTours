import { readFileSync } from "node:fs"
import { join } from "node:path"

const REGIONS: [RegExp, string][] = [
  [/sikkim|gangtok|lachung|lachen|yumthang|nathula|pelling|gurudongmar/i, "sikkim"],
  [/meghalaya|shillong|cherrapunji|sohra|laitlum|mawlynnong|dawki|root bridge/i, "meghalaya"],
  [/arunachal|tawang|ziro|dirang|bomdila|namdapha/i, "arunachal-pradesh"],
  [/assam|kaziranga|majuli|manas|guwahati|jorhat|kamakhya/i, "assam"],
  [/nagaland|kohima|hornbill|dzukou|mokokchung/i, "nagaland"],
  [/manipur|imphal|loktak|ukhrul/i, "manipur"],
  [/mizoram|aizawl/i, "mizoram"],
  [/tripura|agartala/i, "tripura"],
]

const cache = new Map<string, string>()
function bg(text: string) {
  const region = REGIONS.find(([re]) => re.test(text))?.[1] ?? "west-bengal"
  let h = 0
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const file = region + "-" + (h % 2) + ".jpg"
  if (!cache.has(file)) cache.set(file, "data:image/jpeg;base64," + readFileSync(join(process.cwd(), "lib/og-bg", file)).toString("base64"))
  return cache.get(file)!
}

export function card(heading: string, label: string) {
  return <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", width: "100%", height: "100%", background: "#102644", color: "#fff", padding: "60px 78px" }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={bg(heading + " " + label)} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
    <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", background: "linear-gradient(180deg, rgba(16,38,68,0.25) 0%, rgba(16,38,68,0.35) 40%, rgba(16,38,68,0.88) 100%)" }} />
    <div style={{ position: "absolute", top: 56, left: 78, fontSize: 28, letterSpacing: 5, fontWeight: 700, display: "flex" }}>DARJEELING TOURS</div>
    <div style={{ fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, display: "flex", fontSize: heading.length > 40 ? 52 : heading.length > 23 ? 62 : heading.length > 16 ? 78 : 96 }}>{heading}</div>
    <div style={{ marginTop: 20, fontSize: 32, display: "flex", color: "#ffd9ad" }}>{label}</div>
  </div>
}
