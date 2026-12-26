import { isRetired } from "./seo-policy"
// 100 pages for Tawang and the Meghalaya plateau (Laitlum Canyon, Cherrapunji/Sohra). One row per page:
// n | cluster | package name (includes "from <origin>") | duration | short SEO title (the brand is appended)
// No prices: quotes are given in writing. Routes are sample ideas, not fixed itineraries.
export const TM_CLUSTERS = [
  { id: "dt", name: "Tawang from Indian cities", audience: "India" },
  { id: "dm", name: "Laitlum Canyon and Sohra from Indian cities", audience: "India" },
  { id: "dc", name: "Tawang and Meghalaya combined, from Indian cities", audience: "India" },
  { id: "dn", name: "Special-interest and group trips, from Indian cities", audience: "India" },
  { id: "it", name: "Tawang for international travellers", audience: "Abroad" },
  { id: "im", name: "Laitlum Canyon and Sohra for international travellers", audience: "Abroad" },
  { id: "ic", name: "Tawang and Meghalaya combined, for international travellers", audience: "Abroad" },
  { id: "in", name: "Special-interest trips for international travellers", audience: "Abroad" },
] as const
export type TmCluster = (typeof TM_CLUSTERS)[number]["id"]

const RAW = `
1|dt|Tawang Monastery & Sela Pass from Delhi|6N/7D|Tawang Tour from Delhi
2|dt|Tawang & Dirang Valley Escape from Mumbai|6N/7D|Tawang Escape from Mumbai
3|dt|Tawang Snow & Bum La Tour from Kolkata|5N/6D|Tawang Snow Tour from Kolkata
4|dt|Tawang & Sangti Valley Comfort Stay from Bengaluru|7N/8D|Comfort Tawang from Bengaluru
5|dt|Tawang Winter Expedition from Guwahati|4N/5D|Tawang Winter Tour from Guwahati
6|dt|Tawang & Madhuri Lake Circuit from Hyderabad|7N/8D|Tawang Lake Tour from Hyderabad
7|dt|Tawang Heritage & War Memorial from Chennai|7N/8D|Tawang Heritage from Chennai
8|dt|Tawang & Bomdila Family Tour from Pune|6N/7D|Tawang Family Tour from Pune
9|dt|Tawang Pure-Veg Tour from Ahmedabad|7N/8D|Veg Tawang Tour from Ahmedabad
10|dt|Tawang Seniors’ Special Pace from Surat|7N/8D|Seniors’ Tawang from Surat
11|dt|Tawang & Ziro Valley Explorer from Jaipur|9N/10D|Tawang & Ziro from Jaipur
12|dt|Tawang Rail-Road Value Trip from Patna|6N/7D|Tawang Trip from Patna
13|dt|Tawang & Sela Tunnel Drive from Lucknow|7N/8D|Tawang Drive from Lucknow
14|dt|Tawang Motorcycle Route from Chandigarh|8N/9D|Tawang Bike Ride from Chandigarh
15|dt|Tawang Honeymoon in the Clouds from Goa|6N/7D|Tawang Honeymoon from Goa
16|dm|Laitlum Canyon & Sohra Mist Tour from Kolkata|3N/4D|Laitlum Canyon from Kolkata
17|dm|Cherrapunji, Sohra & Laitlum from Delhi|4N/5D|Cherrapunji Tour from Delhi
18|dm|Laitlum Canyon Cliffside Comfort from Mumbai|4N/5D|Sohra Comfort Tour from Mumbai
19|dm|Sohra Waterfalls & Laitlum Rim from Bengaluru|5N/6D|Sohra & Laitlum from Bengaluru
20|dm|Laitlum Canyon Sunrise Weekend from Guwahati|2N/3D|Laitlum Weekend from Guwahati
21|dm|Cherrapunji & Dawki River Camp from Hyderabad|4N/5D|Cherrapunji & Dawki from Hyderabad
22|dm|Living Root Bridges & Sohra from Chennai|5N/6D|Root Bridges from Chennai
23|dm|Meghalaya Caves & Laitlum Trek from Pune|4N/5D|Meghalaya Trek from Pune
24|dm|Pure-Veg Shillong & Sohra Tour from Ahmedabad|5N/6D|Veg Meghalaya from Ahmedabad
25|dm|Laitlum Canyon Monsoon Escape from Kochi|4N/5D|Monsoon Sohra from Kochi
26|dm|Shillong, Laitlum & Mawlynnong from Indore|4N/5D|Shillong & Laitlum from Indore
27|dm|Cherrapunji & Krang Suri Trail from Bhopal|4N/5D|Krang Suri Tour from Bhopal
28|dm|Laitlum Ridge Honeymoon Stay from Jaipur|4N/5D|Sohra Honeymoon from Jaipur
29|dm|Sohra & Dawki Family Circuit from Nagpur|5N/6D|Meghalaya Family from Nagpur
30|dm|Cherrapunji & Shillong Offsite from Vadodara|3N/4D|Sohra Offsite from Vadodara
31|dc|Tawang, Kaziranga & Sohra Grand from Delhi|9N/10D|Tawang & Sohra from Delhi
32|dc|Tawang & Laitlum Plateau Combo from Mumbai|9N/10D|Tawang & Laitlum from Mumbai
33|dc|Complete Arunachal & Meghalaya from Kolkata|8N/9D|Arunachal & Sohra from Kolkata
34|dc|Northeast Comfort Circuit (Tawang & Sohra) from Bengaluru|10N/11D|Northeast Circuit from Bengaluru
35|dc|Kaziranga, Tawang & Cherrapunji from Ahmedabad|9N/10D|Kaziranga & Sohra from Ahmedabad
36|dc|Tawang & Laitlum Canyon Group Tour from Patna|8N/9D|Tawang & Sohra from Patna
37|dc|Kamakhya, Tawang & Sohra Circuit from Varanasi|8N/9D|Sacred Northeast from Varanasi
38|dc|Tawang & Meghalaya for Women Travellers from Pune|8N/9D|Northeast for Women from Pune
39|dc|Tawang & Cherrapunji Seniors’ Tour from Surat|9N/10D|Seniors’ Northeast from Surat
40|dc|Tawang, Darjeeling & Sohra Mega from Delhi|12N/13D|Darjeeling & Tawang from Delhi
41|dn|Laitlum Canyon Caving & Camping from Siliguri|3N/4D|Laitlum Camping from Siliguri
42|dn|Tawang Comfort Lodge Stay from Guwahati|4N/5D|Tawang Lodge Stay from Guwahati
43|dn|Sohra Wellness & Waterfall Retreat from Mumbai|4N/5D|Sohra Retreat from Mumbai
44|dn|Tawang Birding & Eaglenest Trail from Bengaluru|8N/9D|Tawang Birding from Bengaluru
45|dn|Meghalaya Plateau Executive Offsite from Bengaluru|3N/4D|Meghalaya Offsite from Bengaluru
46|dn|Tawang & Bomdila Group Incentive Trip from Delhi|5N/6D|Tawang Incentive from Delhi
47|dn|Cherrapunji & Laitlum Photo Tour from Kolkata|4N/5D|Sohra Photo Tour from Kolkata
48|dn|Tawang Winter Snow Photography from Ranchi|6N/7D|Tawang Snow Photo from Ranchi
49|dn|Laitlum Canyon & Shillong Group Weekend from Guwahati|2N/3D|Shillong Group Weekend from Guwahati
50|dn|Darjeeling, Tawang & Sohra All-In from Bhubaneswar|11N/12D|East & Tawang from Bhubaneswar
51|it|Tawang Monastery & Sela Pass from London|6N/7D|Tawang Tour from London
52|it|Tawang & Dirang Cultural Tour from Bangkok|6N/7D|Tawang Tour from Bangkok
53|it|Tawang Heritage & Passes from Singapore|7N/8D|Tawang Tour from Singapore
54|it|Tawang & Sangti Comfort Retreat from Dubai|6N/7D|Comfort Tawang from Dubai
55|it|Tawang Buddhist Circuit from Tokyo|7N/8D|Tawang Buddhist Tour from Tokyo
56|it|Tawang & Bomdila Monastery Tour from Seoul|6N/7D|Tawang Tour from Seoul
57|it|Tawang High-Pass Expedition from New York|8N/9D|Tawang Expedition from New York
58|it|Tawang & Bum La Overland from Paris|7N/8D|Tawang Overland from Paris
59|it|Tawang Alpine Valley Tour from Berlin|7N/8D|Tawang Valley Tour from Berlin
60|it|Tawang & Monpa Heritage Trail from Sydney|8N/9D|Tawang Heritage from Sydney
61|it|Tawang Snow & Monasteries from Toronto|7N/8D|Tawang Snow from Toronto
62|it|Tawang Boutique Lodge Tour from Zurich|6N/7D|Tawang Boutique from Zurich
63|it|Tawang & Madhuri Lake Escape from Kuala Lumpur|6N/7D|Tawang Escape from Kuala Lumpur
64|it|Tawang Winter Expedition from Doha|6N/7D|Tawang Winter from Doha
65|it|Tawang & Ziro Frontier Tour from Amsterdam|9N/10D|Tawang & Ziro from Amsterdam
66|im|Laitlum Canyon & Sohra Tour from Singapore|4N/5D|Laitlum Canyon from Singapore
67|im|Cherrapunji & Laitlum Rim from London|5N/6D|Cherrapunji Tour from London
68|im|Laitlum Canyon Cliffside Escape from Dubai|4N/5D|Sohra Comfort Tour from Dubai
69|im|Sohra Waterfalls & Root Bridges from Bangkok|4N/5D|Sohra Waterfalls from Bangkok
70|im|Laitlum Canyon & Shillong from Dhaka|3N/4D|Laitlum Canyon from Dhaka
71|im|Meghalaya Plateau & Dawki from Kuala Lumpur|5N/6D|Meghalaya Tour from Kuala Lumpur
72|im|Cherrapunji Eco-Lodge Tour from Paris|5N/6D|Cherrapunji Eco from Paris
73|im|Laitlum Ridge & Caves Tour from Berlin|5N/6D|Laitlum Ridge from Berlin
74|im|Sohra Cloud Sanctuary from New York|6N/7D|Sohra Sanctuary from New York
75|im|Meghalaya Waterfall Trail from Melbourne|5N/6D|Meghalaya Trail from Melbourne
76|im|Laitlum Canyon & Mawlynnong from Hanoi|4N/5D|Mawlynnong & Laitlum from Hanoi
77|im|Cherrapunji Monsoon Escape from Abu Dhabi|4N/5D|Monsoon Sohra from Abu Dhabi
78|im|Laitlum Canyon Trek & Stays from Zurich|5N/6D|Laitlum Trek from Zurich
79|im|Sohra & Nongriat Bridges from Toronto|6N/7D|Nongriat Bridges from Toronto
80|im|Meghalaya Plateau Heritage from Colombo|4N/5D|Meghalaya Heritage from Colombo
81|ic|Tawang & Laitlum Plateau Grand from London|10N/11D|Tawang & Laitlum from London
82|ic|Tawang, Kaziranga & Sohra from Singapore|10N/11D|Tawang & Sohra from Singapore
83|ic|Arunachal & Meghalaya Comfort Tour from New York|11N/12D|Northeast Tour from New York
84|ic|Tawang & Cherrapunji Circuit from Dubai|9N/10D|Tawang & Sohra from Dubai
85|ic|Tawang & Laitlum Canyon Tour from Paris|10N/11D|Tawang & Laitlum from Paris
86|ic|Eastern Frontier Explorer from Sydney|11N/12D|Frontier Tour from Sydney
87|ic|Tawang & Sohra Cultural Tour from Tokyo|10N/11D|Tawang & Sohra from Tokyo
88|ic|Meghalaya & Tawang Discovery from Berlin|10N/11D|Meghalaya & Tawang from Berlin
89|ic|Tawang & Laitlum Ridge Tour from Bangkok|9N/10D|Tawang & Laitlum from Bangkok
90|ic|Grand Tawang & Sohra Journey from Toronto|11N/12D|Tawang & Sohra from Toronto
91|in|Tawang & Dirang Tour from Paro|9N/10D|Tawang Tour from Paro
92|in|Darjeeling, Tawang & Sohra from Kathmandu|11N/12D|Darjeeling & Tawang from Kathmandu
93|in|Laitlum Canyon & Shillong from Thimphu|4N/5D|Laitlum Canyon from Thimphu
94|in|Eaglenest & Tawang Birding from London|9N/10D|Tawang Birding from London
95|in|Sohra Wellness & Waterfall Retreat from Geneva|5N/6D|Sohra Wellness from Geneva
96|in|Tawang Private Comfort Tour from Dubai|5N/6D|Private Tawang Tour from Dubai
97|in|Laitlum Photo Expedition from Munich|5N/6D|Laitlum Photo from Munich
98|in|Tawang Moto Expedition from Madrid|9N/10D|Tawang Moto from Madrid
99|in|Pure-Veg Tawang & Sohra from Nairobi|9N/10D|Veg Northeast from Nairobi
100|in|Complete Seven Sisters & Tawang from San Francisco|14N/15D|Seven Sisters Tour from San Francisco
`

export type TmPage = {
  n: number; cluster: TmCluster; slug: string; name: string; duration: string; short: string
  origin: string; theme: string; abroad: boolean; places: string[]
  tawang: boolean; meghalaya: boolean; laitlum: boolean
}

const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const has = (s: string, ...words: string[]) => words.some(w => s.includes(w))

// Destination guides shown for a page, worked out from what its name mentions.
function placesFor(theme: string): string[] {
  const t = theme.toLowerCase()
  const out: string[] = []
  const tawang = has(t, "tawang", "arunachal", "seven sisters", "eaglenest", "eastern frontier")
  const meg = has(t, "laitlum", "sohra", "cherrapunji", "meghalaya", "shillong", "dawki", "mawlynnong", "nongriat", "root bridge", "krang suri", "northeast", "eastern frontier", "seven sisters")
  if (has(t, "darjeeling")) out.push("darjeeling")
  if (has(t, "kamakhya", "seven sisters")) out.push("guwahati")
  if (has(t, "kaziranga", "seven sisters")) out.push("kaziranga")
  if (tawang) out.push("bomdila", "dirang", "tawang")
  if (has(t, "ziro")) out.push("ziro")
  if (meg) out.push("shillong", "cherrapunji")
  if (has(t, "dawki")) out.push("dawki")
  if (has(t, "mawlynnong")) out.push("mawlynnong")
  if (has(t, "nongriat", "root bridge")) out.push("nongriat")
  if (has(t, "krang suri")) out.push("jowai")
  return [...new Set(out)]
}

export const TM: TmPage[] = RAW.trim().split("\n").map((line): TmPage => {
  const [n, cluster, name, duration, short] = line.split("|")
  const theme = name.replace(/ from .*$/, "")
  const t = theme.toLowerCase()
  const places = placesFor(theme)
  return {
    n: +n, cluster: cluster as TmCluster, slug: kebab(name), name, duration, short, origin: name.split(" from ").pop()!, theme,
    abroad: ["it", "im", "ic", "in"].includes(cluster), places,
    tawang: places.includes("tawang"), meghalaya: places.includes("shillong"),
    laitlum: has(t, "laitlum", "sohra", "cherrapunji", "northeast", "eastern frontier", "seven sisters", "meghalaya"),
  }
}).filter(p => !isRetired("/tawang-meghalaya-tours/" + p.slug))

export const tmBySlug = (slug: string) => TM.find(p => p.slug === slug)
export const tmIn = (c: TmCluster) => TM.filter(p => p.cluster === c)
