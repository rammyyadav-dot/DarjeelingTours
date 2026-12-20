// 100 pages for Assam and Kaziranga National Park. One row per page:
// n | cluster | package name (includes "from <origin>") | duration | short SEO title (the brand is appended)
// No prices: quotes are given in writing. Routes are sample ideas, not fixed itineraries.
export const AK_CLUSTERS = [
  { id: "ak", name: "Kaziranga safaris from Indian cities", audience: "India" },
  { id: "ah", name: "Assam heritage, tea and rivers from Indian cities", audience: "India" },
  { id: "ac", name: "Assam combined with other states, from Indian cities", audience: "India" },
  { id: "an", name: "Special-interest and group trips, from Indian cities", audience: "India" },
  { id: "bk", name: "Kaziranga safaris for international travellers", audience: "Abroad" },
  { id: "bh", name: "Assam heritage, tea and rivers for international travellers", audience: "Abroad" },
  { id: "bc", name: "Assam combined with other regions, for international travellers", audience: "Abroad" },
  { id: "bn", name: "Special-interest trips for international travellers", audience: "Abroad" },
] as const
export type AkCluster = (typeof AK_CLUSTERS)[number]["id"]

const RAW = `
1|ak|Kaziranga Rhino Safari Weekend from Kolkata|2N/3D|Kaziranga Safari from Kolkata
2|ak|Kaziranga Jeep Safari Tour from Delhi|3N/4D|Kaziranga Tour from Delhi
3|ak|Kaziranga Comfort Wildlife Lodge from Mumbai|3N/4D|Comfort Kaziranga from Mumbai
4|ak|Kaziranga Family Safari & Tea Tour from Bengaluru|4N/5D|Kaziranga Family Tour from Bengaluru
5|ak|Kaziranga Express Wildlife Break from Guwahati|2N/3D|Kaziranga Weekend from Guwahati
6|ak|Kaziranga & Brahmaputra Sunset from Hyderabad|4N/5D|Kaziranga Tour from Hyderabad
7|ak|Kaziranga Private 4x4 Safari from Chennai|4N/5D|Kaziranga 4x4 Safari from Chennai
8|ak|Kaziranga & Orchid Park Escape from Pune|3N/4D|Kaziranga Orchid Tour from Pune
9|ak|Kaziranga Pure-Veg Safari from Ahmedabad|4N/5D|Veg Kaziranga Tour from Ahmedabad
10|ak|Kaziranga Seniors’ Relaxed Safari from Surat|4N/5D|Seniors’ Kaziranga from Surat
11|ak|Kaziranga Honeymoon Jungle Villa from Jaipur|3N/4D|Kaziranga Honeymoon from Jaipur
12|ak|Kaziranga Budget Safari Trip from Patna|3N/4D|Budget Kaziranga from Patna
13|ak|Kaziranga & Pobitora Rhino Tour from Lucknow|4N/5D|Kaziranga & Pobitora from Lucknow
14|ak|Kaziranga Photography Expedition from Chandigarh|4N/5D|Kaziranga Photo Tour from Chandigarh
15|ak|Kaziranga & Kamakhya Temple Tour from Varanasi|3N/4D|Kaziranga & Kamakhya from Varanasi
16|ah|Majuli River Island & Satra Culture from Kolkata|3N/4D|Majuli Island Tour from Kolkata
17|ah|Upper Assam Colonial Tea Bungalows from Delhi|4N/5D|Assam Tea Bungalows from Delhi
18|ah|Brahmaputra River Cruise from Mumbai|4N/5D|Brahmaputra Cruise from Mumbai
19|ah|Jorhat, Majuli & Kaziranga Trio from Bengaluru|5N/6D|Jorhat & Kaziranga from Bengaluru
20|ah|Guwahati, Kamakhya & River Break from Patna|2N/3D|Guwahati & Kamakhya from Patna
21|ah|Manas National Park & Golden Langur from Kolkata|3N/4D|Manas Safari from Kolkata
22|ah|Sivasagar Ahom Kingdom Heritage from Delhi|4N/5D|Sivasagar Heritage from Delhi
23|ah|Dibrugarh Tea Planter Retreat from Hyderabad|4N/5D|Dibrugarh Tea Tour from Hyderabad
24|ah|Nameri Eco Camp & River Rafting from Pune|4N/5D|Nameri Eco Tour from Pune
25|ah|Bihu Harvest & Kaziranga Special from Kolkata|4N/5D|Assam Bihu Tour from Kolkata
26|ah|Kaziranga, Majuli & Sivasagar from Ahmedabad|6N/7D|Assam Grand Tour from Ahmedabad
27|ah|Haflong & Jatinga Hill Escape from Guwahati|3N/4D|Haflong Hills Tour from Guwahati
28|ah|Kaziranga & Manas Twin-Park Safari from Chennai|5N/6D|Kaziranga & Manas from Chennai
29|ah|Dibru-Saikhowa Birding & Horses from Kochi|5N/6D|Dibru-Saikhowa from Kochi
30|ah|Assam Tea Trail & River Cruise from Jaipur|6N/7D|Assam Tea & Cruise from Jaipur
31|ac|Assam & Meghalaya Twin-State from Delhi|6N/7D|Assam & Meghalaya from Delhi
32|ac|Kaziranga, Shillong & Cherrapunji from Mumbai|6N/7D|Kaziranga & Sohra from Mumbai
33|ac|Kaziranga, Dirang & Tawang Loop from Kolkata|7N/8D|Kaziranga & Tawang from Kolkata
34|ac|Assam, Meghalaya & Dawki River from Bengaluru|7N/8D|Assam & Dawki from Bengaluru
35|ac|Kaziranga, Shillong & Mawlynnong from Ahmedabad|6N/7D|Kaziranga & Shillong from Ahmedabad
36|ac|Complete Assam & Arunachal Circuit from Hyderabad|9N/10D|Assam & Arunachal from Hyderabad
37|ac|Kamakhya, Kaziranga & Shillong from Varanasi|5N/6D|Kamakhya & Kaziranga from Varanasi
38|ac|Kaziranga & Nagaland Hornbill Special from Delhi|6N/7D|Kaziranga & Hornbill from Delhi
39|ac|Darjeeling, Sikkim & Kaziranga Mega from Mumbai|10N/11D|Darjeeling & Kaziranga from Mumbai
40|ac|Kaziranga, Shillong & Laitlum from Pune|6N/7D|Kaziranga & Laitlum from Pune
41|an|Guwahati Rest & Kaziranga Break from Kolkata|4N/5D|Rest & Kaziranga from Kolkata
42|an|Kaziranga Corporate Wildlife Offsite from Bengaluru|3N/4D|Kaziranga Offsite from Bengaluru
43|an|Guwahati Convention & Rhino Incentive from Delhi|4N/5D|Guwahati MICE Tour from Delhi
44|an|Kaziranga Dealer & Pharma Incentive from Ahmedabad|4N/5D|Kaziranga Incentive from Ahmedabad
45|an|Kaziranga Women-Only Safari Group from Mumbai|4N/5D|Women-Only Kaziranga from Mumbai
46|an|Kaziranga Student Wildlife Study Tour from Patna|4N/5D|Student Kaziranga from Patna
47|an|Kaziranga Comfort Lodge Weekend from Guwahati|2N/3D|Kaziranga Lodge Weekend from Guwahati
48|an|Assam Tea-Estate Group Stay from Kolkata|3N/4D|Assam Estate Group Stay from Kolkata
49|an|Kaziranga Solo Backpacker Safari from Ranchi|3N/4D|Solo Kaziranga from Ranchi
50|an|Kaziranga & Majuli Senior Citizens from Surat|5N/6D|Seniors’ Kaziranga & Majuli from Surat
51|bk|Kaziranga Rhino Safari Classic from London|4N/5D|Kaziranga Safari from London
52|bk|Kaziranga Comfort Jungle Lodge from New York|4N/5D|Comfort Kaziranga from New York
53|bk|Kaziranga Jeep Safari Tour from Singapore|3N/4D|Kaziranga Tour from Singapore
54|bk|Kaziranga Private Wildlife Retreat from Dubai|4N/5D|Kaziranga Retreat from Dubai
55|bk|Kaziranga One-Horned Rhino Tour from Bangkok|3N/4D|Kaziranga Rhino Tour from Bangkok
56|bk|Kaziranga Photography Expedition from Berlin|5N/6D|Kaziranga Photo Tour from Berlin
57|bk|Kaziranga & Tea Estate Escape from Paris|5N/6D|Kaziranga & Tea from Paris
58|bk|Kaziranga Family Safari Holiday from Sydney|4N/5D|Kaziranga Family from Sydney
59|bk|Kaziranga Boutique Safari from Zurich|4N/5D|Kaziranga Boutique from Zurich
60|bk|Kaziranga Birding & Grassland Tour from Amsterdam|5N/6D|Kaziranga Birding from Amsterdam
61|bk|Kaziranga Wildlife & Culture from Tokyo|5N/6D|Kaziranga Culture from Tokyo
62|bk|Kaziranga Weekend Safari from Dhaka|2N/3D|Kaziranga Weekend from Dhaka
63|bk|Kaziranga & Orchid Park from Kuala Lumpur|3N/4D|Kaziranga Tour from Kuala Lumpur
64|bk|Kaziranga Conservation Lodge from Toronto|5N/6D|Kaziranga Lodge from Toronto
65|bk|Kaziranga Winter Safari from Doha|4N/5D|Kaziranga Winter from Doha
66|bh|Brahmaputra River Cruise from London|7N/8D|Brahmaputra Cruise from London
67|bh|Brahmaputra Boutique Sailing from Paris|5N/6D|Brahmaputra Sailing from Paris
68|bh|Upper Assam Planter Bungalows from New York|5N/6D|Assam Tea Estates from New York
69|bh|Majuli River Island & Satras from Tokyo|4N/5D|Majuli Island Tour from Tokyo
70|bh|Manas UNESCO Wildlife Safari from Berlin|5N/6D|Manas Safari from Berlin
71|bh|Dibru-Saikhowa & Tea Trail from Sydney|6N/7D|Assam Birding Tour from Sydney
72|bh|Guwahati, Kamakhya & River Sunset from Kathmandu|3N/4D|Kamakhya & Cruise from Kathmandu
73|bh|Sivasagar Ahom Heritage Tour from Singapore|4N/5D|Sivasagar Heritage from Singapore
74|bh|Nameri Eco Camp & Angling from Zurich|5N/6D|Nameri Eco Tour from Zurich
75|bh|Bihu Spring Harvest & Wildlife from Dubai|5N/6D|Assam Bihu Tour from Dubai
76|bh|Jorhat Heritage Tea Tasting from Melbourne|4N/5D|Jorhat Tea Tour from Melbourne
77|bh|Assam Tea & Silk Weaving Trail from Seoul|5N/6D|Assam Silk & Tea from Seoul
78|bh|Pobitora & Kaziranga Dual Safari from Hanoi|4N/5D|Pobitora & Kaziranga from Hanoi
79|bh|Brahmaputra & Kaziranga Comfort Tour from Abu Dhabi|6N/7D|Cruise & Kaziranga from Abu Dhabi
80|bh|Assam Cultural Immersion from Madrid|6N/7D|Assam Culture Tour from Madrid
81|bc|Kaziranga & Meghalaya Cloud Trail from London|7N/8D|Kaziranga & Meghalaya from London
82|bc|Assam, Shillong & Sohra from Singapore|6N/7D|Assam & Sohra from Singapore
83|bc|Kaziranga, Dirang & Tawang from New York|9N/10D|Kaziranga & Tawang from New York
84|bc|Assam & Laitlum Canyon from Dubai|6N/7D|Assam & Laitlum from Dubai
85|bc|Kaziranga & Nagaland Hornbill from Paris|7N/8D|Kaziranga & Hornbill from Paris
86|bc|Assam, Majuli & Ziro Valley from Berlin|9N/10D|Assam & Ziro Tour from Berlin
87|bc|Kaziranga & Bhutan Cross-Border from Bangkok|8N/9D|Kaziranga & Bhutan from Bangkok
88|bc|Darjeeling, Sikkim & Kaziranga from Sydney|11N/12D|Darjeeling & Kaziranga from Sydney
89|bc|Assam & Living Root Bridges from Amsterdam|7N/8D|Assam & Root Bridges from Amsterdam
90|bc|Kaziranga & Mon Konyak Heritage from Tokyo|8N/9D|Kaziranga & Mon from Tokyo
91|bn|Kaziranga Seniors’ Easy Safari from London|5N/6D|Seniors’ Kaziranga from London
92|bn|Kaziranga Pure-Veg Wildlife from Nairobi|5N/6D|Veg Kaziranga Tour from Nairobi
93|bn|Kaziranga Women-Only Safari from Melbourne|5N/6D|Women-Only Kaziranga from Melbourne
94|bn|Kaziranga & Manas Birding from San Francisco|9N/10D|Assam Birding from San Francisco
95|bn|Brahmaputra River Cruise & Lodge from Geneva|6N/7D|Brahmaputra Cruise from Geneva
96|bn|Kaziranga Tiger & Rhino Photo from Munich|6N/7D|Kaziranga Photo Tour from Munich
97|bn|Assam & Arunachal Overland from Vancouver|11N/12D|Assam Overland from Vancouver
98|bn|Kaziranga Eco-Conservation Stay from Stockholm|5N/6D|Kaziranga Eco Stay from Stockholm
99|bn|Kaziranga & Darjeeling Tea from Colombo|7N/8D|Kaziranga & Darjeeling from Colombo
100|bn|Grand Northeast & Kaziranga from Toronto|14N/15D|Grand Northeast Tour from Toronto
`

export type AkPage = {
  n: number; cluster: AkCluster; slug: string; name: string; duration: string; short: string
  origin: string; theme: string; abroad: boolean; places: string[]
  park: boolean; arunachal: boolean; nagaland: boolean; meghalaya: boolean; bhutan: boolean; east: boolean
}

const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const has = (s: string, ...w: string[]) => w.some(x => s.includes(x))

// Destination guides shown for a page, worked out from what its name mentions.
function placesFor(theme: string): string[] {
  const t = theme.toLowerCase()
  const out: string[] = []
  if (has(t, "darjeeling")) out.push("darjeeling")
  if (has(t, "sikkim")) out.push("gangtok")
  if (has(t, "guwahati", "kamakhya", "assam & meghalaya", "twin-state", "cultural immersion", "complete assam", "grand northeast", "convention", "assam, shillong", "assam, meghalaya")) out.push("guwahati")
  if (has(t, "kaziranga", "rhino", "pobitora", "assam & meghalaya", "twin-state", "bihu", "grand northeast", "assam & living", "assam & laitlum", "assam, majuli", "assam, shillong", "assam, meghalaya", "assam & arunachal", "assam cultural", "tea trail", "overland")) out.push("kaziranga")
  if (has(t, "majuli", "jorhat", "satra")) out.push("majuli")
  if (has(t, "manas")) out.push("manas")
  if (has(t, "sivasagar", "grand tour", "ahom")) out.push("sivasagar")
  if (has(t, "dibrugarh", "dibru", "upper assam", "tea bungalow", "planter")) out.push("dibrugarh")
  if (has(t, "nameri")) out.push("tezpur")
  if (has(t, "haflong", "jatinga")) out.push("haflong")
  if (has(t, "dirang", "tawang", "arunachal")) out.push("bomdila", "dirang", "tawang")
  if (has(t, "ziro")) out.push("ziro")
  if (has(t, "hornbill")) out.push("kohima")
  if (has(t, "konyak")) out.push("mon")
  if (has(t, "shillong", "meghalaya", "laitlum", "sohra", "cherrapunji", "root bridge", "dawki", "mawlynnong", "northeast & kaziranga")) out.push("shillong")
  if (has(t, "cherrapunji", "sohra", "meghalaya", "root bridge", "laitlum")) out.push("cherrapunji")
  if (has(t, "dawki")) out.push("dawki")
  if (has(t, "mawlynnong")) out.push("mawlynnong")
  if (has(t, "root bridge")) out.push("nongriat")
  if (has(t, "cruise", "sailing") && !out.includes("majuli")) out.push("guwahati", "majuli", "sivasagar")
  if (!out.length && has(t, "tea")) out.push("dibrugarh")
  return [...new Set(out)]
}

export const AK: AkPage[] = RAW.trim().split("\n").map(line => {
  const [n, cluster, name, duration, short] = line.split("|")
  const theme = name.replace(/ from .*$/, "")
  const t = theme.toLowerCase()
  let places = placesFor(theme)
  if (!places.length) places = ["guwahati", "kaziranga"]
  return {
    n: +n, cluster: cluster as AkCluster, slug: kebab(name), name, duration, short, origin: name.split(" from ").pop()!, theme,
    abroad: cluster.startsWith("b"), places,
    park: places.includes("kaziranga") || places.includes("manas"),
    arunachal: places.includes("tawang") || places.includes("ziro"),
    nagaland: places.includes("kohima") || places.includes("mon"),
    meghalaya: places.includes("shillong"),
    bhutan: has(t, "bhutan"),
    east: places.some(p => ["majuli", "sivasagar", "dibrugarh"].includes(p)),
  }
})

export const akBySlug = (slug: string) => AK.find(p => p.slug === slug)
