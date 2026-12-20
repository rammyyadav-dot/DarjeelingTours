import type { State } from "./types"
import { POOLS, photo } from "./images"

// ─────────────────────────────────────────────────────────────────────────────
// EDIT HERE. Everything below that is a marketing number (prices, per-day rates,
// the exchange rate) is an INDICATIVE PLACEHOLDER, not a quote. Replace with your
// real rates before relying on it. Prices are shown as "indicative" on the page.
// ─────────────────────────────────────────────────────────────────────────────
export const FX_INR_PER_USD = 85

export type Currency = "INR" | "USD"
export const money = (inr: number, cur: Currency) =>
  cur === "INR" ? "₹" + inr.toLocaleString("en-IN") : "$" + (Math.round(inr / FX_INR_PER_USD / 10) * 10).toLocaleString("en-US")

export const THEMES = [
  { id: "all", label: "All Regions" },
  { id: "snow", label: "Snow & Monasteries" },
  { id: "tea", label: "Tea & Heritage" },
  { id: "water", label: "Waterfalls & Caves" },
  { id: "wild", label: "Wildlife & Rivers" },
] as const
export type Theme = (typeof THEMES)[number]["id"]

export type Region = {
  state: State; name: string; short: string; codes: string; code: string
  season: string; months: number[]; vibe: string; themes: Theme[]
  img: number; days: number; perDay: [number, number]; group: "east" | "hub" | "deep"
}

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const wrap = (a: number, b: number) => (a <= b ? range(a, b) : [...range(a, 12), ...range(1, b)])

export const REGIONS: Region[] = [
  { state: "West Bengal", name: "Darjeeling & Kalimpong", short: "Darjeeling", codes: "IXB", code: "IXB", season: "Mar–May · Oct–Nov", months: [3, 4, 5, 10, 11],
    vibe: "Tea estates, the toy train and Kanchenjunga at dawn.", themes: ["tea"], img: 0, days: 3, perDay: [6500, 12000], group: "east" },
  { state: "Sikkim", name: "Sikkim", short: "Sikkim", codes: "PYG · IXB", code: "IXB", season: "Mar–Jun · Oct–Nov", months: [3, 4, 5, 6, 10, 11],
    vibe: "Monasteries, glacial lakes and high Himalayan passes.", themes: ["snow"], img: 0, days: 4, perDay: [7000, 13000], group: "east" },
  { state: "Meghalaya", name: "Meghalaya", short: "Meghalaya", codes: "GAU", code: "GAU", season: "Oct–May", months: wrap(10, 5),
    vibe: "Living root bridges, caves and roaring waterfalls.", themes: ["water"], img: 0, days: 3, perDay: [6000, 11000], group: "hub" },
  { state: "Assam", name: "Assam", short: "Assam", codes: "GAU · DIB", code: "GAU", season: "Nov–Apr", months: wrap(11, 4),
    vibe: "One-horned rhinos, tea bungalows and the Brahmaputra.", themes: ["wild", "tea"], img: 0, days: 3, perDay: [6500, 12000], group: "hub" },
  { state: "Arunachal Pradesh", name: "Arunachal Pradesh", short: "Arunachal", codes: "TEZ · DIB", code: "TEZ", season: "Mar–Oct", months: range(3, 10),
    vibe: "Tawang, Ziro and remote valleys. Permits needed.", themes: ["snow"], img: 0, days: 5, perDay: [7500, 13500], group: "hub" },
  { state: "Nagaland", name: "Nagaland", short: "Nagaland", codes: "DMU", code: "DMU", season: "Oct–May", months: wrap(10, 5),
    vibe: "Naga heritage, high ridges and the Hornbill Festival.", themes: ["tea"], img: 0, days: 3, perDay: [6000, 10500], group: "hub" },
  { state: "Manipur", name: "Manipur", short: "Manipur", codes: "IMF", code: "IMF", season: "Oct–Mar", months: wrap(10, 3),
    vibe: "A floating national park and a storied valley.", themes: ["wild", "water"], img: 0, days: 3, perDay: [5500, 10000], group: "deep" },
  { state: "Mizoram", name: "Mizoram", short: "Mizoram", codes: "AJL", code: "AJL", season: "Oct–Mar", months: wrap(10, 3),
    vibe: "Blue-hill ridgelines, bamboo forests and tall falls.", themes: ["water"], img: 0, days: 3, perDay: [5500, 10000], group: "deep" },
  { state: "Tripura", name: "Tripura", short: "Tripura", codes: "IXA", code: "IXA", season: "Oct–Mar", months: wrap(10, 3),
    vibe: "Palaces, water temples and rock-cut gods.", themes: ["tea"], img: 0, days: 3, perDay: [5500, 10000], group: "deep" },
]

export const regionOf = (s: State) => REGIONS.find(r => r.state === s)!
export const regionPhoto = (r: Region, w: number, i = r.img) => {
  const p = POOLS[r.state]; const it = p[i % p.length]
  return { src: photo(it.id, w), alt: it.alt }
}

export const STYLES = ["Luxury", "Honeymoon", "Family", "Adventure", "Wellness"] as const
export type Style = (typeof STYLES)[number]
export const PACKAGE_TABS = ["All", "Honeymoon", "Luxury", "Family", "Offbeat", "Wellness"] as const

export type Pkg = {
  id: string; title: string; days: number; nights: number; route: string[]; states: State[]
  styles: (Style | "Offbeat")[]; badge: string; price: number; imgs: [State, number][]; href: string; blurb: string
}

export const PACKAGES: Pkg[] = [
  { id: "twin-hill", title: "Darjeeling & Gangtok, Twin-Hill Journey", days: 7, nights: 6, route: ["IXB", "Darjeeling", "Gangtok", "IXB"], states: ["West Bengal", "Sikkim"],
    styles: ["Family", "Luxury"], badge: "Popular route", price: 42000, href: "/guides/darjeeling-gangtok-tour-package",
    blurb: "Tea hills, the toy train, monasteries and Tsomgo Lake in one smooth route.", imgs: [["West Bengal", 2], ["Sikkim", 1], ["West Bengal", 1]] },
  { id: "tea-honeymoon", title: "Darjeeling Tea-Estate Honeymoon", days: 5, nights: 4, route: ["IXB", "Darjeeling", "Kalimpong"], states: ["West Bengal"],
    styles: ["Honeymoon", "Luxury"], badge: "Private vehicle", price: 38000, href: "/guides/darjeeling-honeymoon-package",
    blurb: "Estate bungalows, Kanchenjunga sunrises and a quiet orchid-filled Kalimpong.", imgs: [["West Bengal", 0], ["West Bengal", 5], ["West Bengal", 3]] },
  { id: "meghalaya", title: "Meghalaya Cloud Country", days: 5, nights: 4, route: ["GAU", "Shillong", "Cherrapunji", "Dawki"], states: ["Meghalaya"],
    styles: ["Family", "Honeymoon"], badge: "Seasonal pick", price: 32000, href: "/guides/meghalaya-tour-package",
    blurb: "Root bridges, waterfalls, caves and the clear Umngot river.", imgs: [["Meghalaya", 0], ["Meghalaya", 1], ["Meghalaya", 2]] },
  { id: "kaziranga", title: "Kaziranga & Majuli Island", days: 6, nights: 5, route: ["GAU", "Kaziranga", "Majuli"], states: ["Assam"],
    styles: ["Family", "Offbeat"], badge: "Wildlife", price: 36000, href: "/guides/assam-tour-package",
    blurb: "Rhino safaris, tea country and the world's largest river island.", imgs: [["Assam", 0], ["Assam", 1], ["Assam", 2]] },
  { id: "tawang", title: "Tawang & Dirang Frontier", days: 7, nights: 6, route: ["TEZ", "Dirang", "Tawang"], states: ["Arunachal Pradesh"],
    styles: ["Offbeat", "Adventure"], badge: "Permit guidance", price: 48000, href: "/guides/tawang-monastery-tour",
    blurb: "Over Sela Pass to one of India's largest monasteries.", imgs: [["Arunachal Pradesh", 0], ["Arunachal Pradesh", 1], ["Arunachal Pradesh", 2]] },
  { id: "north-sikkim", title: "North Sikkim: Lachung & Gurudongmar", days: 6, nights: 5, route: ["IXB", "Gangtok", "Lachen", "Lachung"], states: ["Sikkim"],
    styles: ["Adventure", "Offbeat"], badge: "Permit guidance", price: 44000, href: "/guides/north-sikkim-tour-package",
    blurb: "Snow valleys and a sacred high-altitude lake, with permits prepared.", imgs: [["Sikkim", 0], ["Sikkim", 2], ["Sikkim", 3]] },
  { id: "wellness", title: "Darjeeling Slow Wellness Retreat", days: 5, nights: 4, route: ["IXB", "Darjeeling", "Mirik"], states: ["West Bengal"],
    styles: ["Wellness", "Luxury"], badge: "Quiet stay", price: 40000, href: "/guides/wellness-retreats-in-darjeeling",
    blurb: "Tea rituals, forest walks and unhurried mornings in the hills.", imgs: [["West Bengal", 4], ["West Bengal", 3], ["West Bengal", 0]] },
  { id: "nagaland", title: "Nagaland: Kohima & Dzükou Valley", days: 6, nights: 5, route: ["DMU", "Kohima", "Dzükou"], states: ["Nagaland"],
    styles: ["Offbeat", "Adventure"], badge: "Festival season", price: 41000, href: "/guides/nagaland-tour-package",
    blurb: "Naga villages, WWII history and a high green valley of lilies.", imgs: [["Nagaland", 0], ["Nagaland", 1], ["Nagaland", 2]] },
]

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export const LUXURY_GUIDE: Partial<Record<State, string>> = {
  "West Bengal": "luxury-hotels-in-darjeeling", Sikkim: "luxury-sikkim-tour", Meghalaya: "luxury-resorts-in-meghalaya", Assam: "luxury-tea-bungalow-assam",
}

export type Circuit = { days: number; transit: number; airports: string[]; low: number; high: number; jumps: number; note: string }
export function circuit(states: State[]): Circuit {
  const rs = states.map(regionOf)
  const base = rs.reduce((n, r) => n + r.days, 0)
  const groups = rs.map(r => r.group)
  const jumps = groups.filter((g, i) => i > 0 && g !== groups[i - 1]).length
  const airports = rs.map(r => r.code).filter((c, i, a) => a.indexOf(c) === i)
  const low = rs.reduce((n, r) => n + r.days * r.perDay[0], 0)
  const high = rs.reduce((n, r) => n + r.days * r.perDay[1], 0)
  const note = jumps
    ? "These regions are in different parts of the Northeast. Expect a domestic flight or a long road day between them."
    : rs.length > 1 ? "These regions connect by road with a short transfer day." : "A single-region trip. Add another region to build a circuit."
  return { days: base + jumps, transit: jumps, airports, low, high, jumps, note }
}

export const EXPERIENCES = [
  { id: "toy-train", title: "Toy train joyride", place: "Darjeeling to Ghum", photo: "1671711847762-b8308b444a42", alt: "A steam locomotive of the heritage railway puffing smoke beside green tea terraces", badge: "Private option",
    info: "Take a heritage joy ride via the Batasia Loop. Check the timetable and choose a steam or diesel service before booking.",
    facts: [["Best time", "Mar–May and Oct–Nov"], ["Plan for", "About 2 hours return"], ["Good to know", "Services follow the railway's timetable and can change."]] },
  { id: "tea", title: "Private tea-estate tasting", place: "Happy Valley, Darjeeling", photo: "1765419102897-0f2328de11e2", alt: "A road winding over bright green tea-covered hills", badge: "Private option",
    info: "Walk down from town to the estate for hillside views. Confirm visitor hours and factory operations before setting out.",
    facts: [["Best time", "Mar–May (first flush) and Oct–Nov"], ["Plan for", "Half a day with a tasting"], ["Good to know", "Factory visits depend on the season and the estate."]] },
  { id: "tiger-hill", title: "Chauffeured Tiger Hill sunrise", place: "Tiger Hill, Darjeeling", photo: "1716741054532-6e047f4018a6", alt: "Kanchenjunga glowing amber in the first light of dawn", badge: "Private option",
    info: "Arrange a pre-dawn ride and pack warm layers. On clear mornings the first light catches the summit of Kanchenjunga.",
    facts: [["Best time", "Oct–Nov and Mar–Apr for clearer skies"], ["Plan for", "A pre-dawn start, back for breakfast"], ["Good to know", "Cloud can hide the view. Allow a second morning if you can."]] },
] as const
