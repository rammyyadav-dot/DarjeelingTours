// Writes lib/lastmod.json: the date each group of pages last changed in git (YYYY-MM-DD).
// Files with uncommitted edits count as today. In a shallow clone or without git the committed file is kept,
// because a shallow history would give every page the same, misleading date.
import { execFileSync } from "node:child_process"
import { writeFileSync } from "node:fs"

const GROUPS = {
  dmc: ["app/dmc", "lib/dmc.json"],
  home: ["app/page.tsx", "app/site-footer.tsx", "app/home", "lib/home-data.ts"],
  about: ["app/about"],
  contact: ["app/contact"],
  destinations: ["app/destinations/page.tsx"],
  destination: ["app/destinations/[slug]", "lib/destinations.ts", "lib/data", "lib/images.ts"],
  guides: ["lib/guides-data.ts", "lib/guides.ts", "app/guides"],
  southHolidays: ["app/packages", "lib/south-holidays.ts", "lib/south-holiday-selections.json"],
  holidayCollection: ["app/packages", "lib/packages-catalogue.json", "lib/packages-catalogue.ts"],
  holidays: ["lib/holidays.json", "lib/holidays.ts", "app/holidays"],
  packages: ["app/northeast-india-tour-packages", "app/darjeeling-sikkim-tour-packages", "lib/home-data.ts"],
  things: ["lib/things.ts", "lib/destinations.ts", "lib/data", "app/things-to-do", "app/places-to-visit-in-north-east-india"],
  international: ["lib/international-data.ts", "app/international"],
  pokhara: ["lib/pokhara-data.ts", "lib/pokhara-routes.ts", "lib/pokhara.ts", "app/pokhara-tour-packages"],
  nepal: ["lib/nepal-plans.ts", "lib/nepal-india-plans.ts", "lib/nepal-holidays.ts", "lib/nepal-photos.json", "app/nepal-tour-packages"],
  bhutan: ["lib/bhutan-plans.ts", "lib/bhutan-india-plans.ts", "lib/bhutan-holidays.ts", "lib/bhutan-photos.json", "app/bhutan-tour-packages"],
  hill: ["lib/hill-plans.ts","lib/hill-india-plans.ts","lib/hill-holidays.ts","app/darjeeling-sikkim-tour-packages"],
  kailash: ["lib/kailash-plans.ts","lib/kailash-india-plans.ts","lib/kailash-holidays.ts","lib/kailash-photos.json","app/kailash-mansarovar-yatra"],
  tawang: ["lib/tawang-data.ts", "lib/destinations.ts", "lib/data", "app/tawang-meghalaya-tours"],
  assam: ["lib/assam-data.ts", "lib/destinations.ts", "lib/data", "app/assam-kaziranga-tours"],
  sikkim: ["lib/sikkim-data.ts", "lib/destinations.ts", "lib/data", "app/north-sikkim-gangtok-tours"],
  intents: ["lib/intent-pages.ts", "lib/assam-intents.ts", "lib/seo-pages-data.ts", "app/intent-page.tsx", "app/darjeeling-trip-ideas", "app/[slug]"],
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
try {
  if (git("rev-parse", "--is-shallow-repository") === "true") { console.log("lastmod: shallow clone, keeping lib/lastmod.json"); process.exit(0) }
  const today = new Date().toISOString().slice(0, 10)
  const out = {}
  for (const [key, paths] of Object.entries(GROUPS)) {
    out[key] = git("status", "--porcelain", "--", ...paths) ? today : git("log", "-1", "--format=%cs", "--", ...paths) || today
  }
  writeFileSync("lib/lastmod.json", JSON.stringify(out, null, 2) + "\n")
  console.log("lastmod:", JSON.stringify(out))
} catch (e) { console.log("lastmod: git unavailable, keeping lib/lastmod.json") }
