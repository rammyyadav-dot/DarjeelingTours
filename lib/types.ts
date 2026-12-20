export const INTERESTS = ["Mountains", "Wildlife", "Culture", "Adventure", "Spiritual", "Lakes & Falls"] as const
export type Interest = (typeof INTERESTS)[number]

export const STATES = [
  "West Bengal", "Sikkim", "Meghalaya", "Assam", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Tripura",
] as const
export type State = (typeof STATES)[number]

export type Dest = {
  slug: string
  name: string
  state: State
  tag: string          // short card line
  blurb: string        // intro paragraph
  interests: Interest[]
  days: number         // suggested trip length
  best: string         // best months
  season: string       // season notes / what to avoid
  attractions: [string, string][]   // [name, why go]
  stays: string[]
  air: string
  rail: string
  road: string
  permit?: string
  p: number            // index into the state's photo pool
}

export const DURATIONS = [
  { key: "short", label: "1–2 days", test: (d: number) => d <= 2 },
  { key: "mid", label: "3 days", test: (d: number) => d === 3 },
  { key: "long", label: "4+ days", test: (d: number) => d >= 4 },
] as const

export const STATE_INFO: Record<State, { line: string; hub: string }> = {
  "West Bengal": { line: "Tea hills, a UNESCO railway and the Dooars forests", hub: "Bagdogra (IXB) / New Jalpaiguri (NJP)" },
  "Sikkim": { line: "Monasteries, glacial lakes and the Silk Route", hub: "Pakyong (PYG) / Bagdogra (IXB)" },
  "Meghalaya": { line: "Living root bridges, caves and the wettest hills on Earth", hub: "Guwahati (GAU), then Shillong" },
  "Assam": { line: "One-horned rhinos, river islands and tea estates", hub: "Guwahati (GAU) / Dibrugarh (DIB)" },
  "Arunachal Pradesh": { line: "Himalayan monasteries and the land of the first light", hub: "Tezpur (TEZ) / Dibrugarh (DIB)" },
  "Nagaland": { line: "Naga heritage, high ridges and the Hornbill Festival", hub: "Dimapur (DMU)" },
  "Manipur": { line: "A floating national park and a storied valley", hub: "Imphal (IMF)" },
  "Mizoram": { line: "Blue-hill ridgelines and a gentle, singing culture", hub: "Aizawl – Lengpui (AJL)" },
  "Tripura": { line: "Palaces, water temples and rock-cut gods", hub: "Agartala (IXA)" },
}
