// 100 pages for Gangtok and North Sikkim. One row per page:
// n | cluster | package name (includes "from <origin>") | duration | short SEO title (the brand is appended)
// No prices: quotes are given in writing. Routes are sample ideas, not fixed itineraries.
export const SK_CLUSTERS = [
  { id: "sn", name: "North Sikkim and Gangtok from Indian cities", audience: "India" },
  { id: "sr", name: "Gangtok, the Silk Route and nearby hubs from Indian cities", audience: "India" },
  { id: "sc", name: "Sikkim combined with Darjeeling and more, from Indian cities", audience: "India" },
  { id: "sx", name: "Special-interest and group trips, from Indian cities", audience: "India" },
  { id: "gn", name: "North Sikkim and Gangtok for international travellers", audience: "Abroad" },
  { id: "gc", name: "Gangtok culture and offbeat trips for international travellers", audience: "Abroad" },
  { id: "gb", name: "Sikkim combined with other regions, for international travellers", audience: "Abroad" },
  { id: "gx", name: "Special-interest trips for international travellers", audience: "Abroad" },
] as const
export type SkCluster = (typeof SK_CLUSTERS)[number]["id"]

const RAW = `
1|sn|Gangtok, Lachen & Lachung Snow Tour from Kolkata|5N/6D|North Sikkim Tour from Kolkata
2|sn|Gurudongmar Lake & Yumthang Valley from Delhi|5N/6D|Gurudongmar Tour from Delhi
3|sn|Comfort Gangtok & Lachung Retreat from Mumbai|5N/6D|Comfort North Sikkim from Mumbai
4|sn|North Sikkim Family Snow Escape from Bengaluru|6N/7D|North Sikkim Family from Bengaluru
5|sn|Express Gangtok & Tsomgo Weekend from Siliguri|2N/3D|Gangtok Weekend from Siliguri
6|sn|Lachung & Zero Point Snow Special from Hyderabad|5N/6D|Lachung Snow Tour from Hyderabad
7|sn|Gangtok, Nathula & North Sikkim from Chennai|6N/7D|Nathula & North Sikkim from Chennai
8|sn|Complete North Sikkim & Gangtok from Pune|6N/7D|Gangtok & North Sikkim from Pune
9|sn|Pure-Veg North Sikkim Tour from Ahmedabad|6N/7D|Veg North Sikkim from Ahmedabad
10|sn|Gangtok & Yumthang Valley Value from Surat|5N/6D|Yumthang Tour from Surat
11|sn|North Sikkim Honeymoon in the Snow from Jaipur|5N/6D|North Sikkim Honeymoon from Jaipur
12|sn|Budget Gangtok, Lachen & Lachung from Patna|5N/6D|Budget North Sikkim from Patna
13|sn|Gangtok, Tsomgo & Baba Mandir from Lucknow|4N/5D|Gangtok & Tsomgo from Lucknow
14|sn|North Sikkim & Katao Valley Tour from Chandigarh|6N/7D|Katao & North Sikkim from Chandigarh
15|sn|Gangtok & Rumtek Monastery Tour from Varanasi|4N/5D|Gangtok & Rumtek from Varanasi
16|sr|Gangtok & Zuluk Silk Route Loop from Kolkata|5N/6D|Zuluk Silk Route from Kolkata
17|sr|Nathula Pass & Old Silk Route from Delhi|6N/7D|Nathula & Zuluk from Delhi
18|sr|Gangtok, Ravangla & Namchi Circuit from Mumbai|5N/6D|Gangtok & Namchi from Mumbai
19|sr|Gangtok, Tsomgo & Nathula Escape from Bengaluru|3N/4D|Gangtok & Nathula from Bengaluru
20|sr|Short Gangtok & MG Marg Break from Patna|3N/4D|Gangtok 3N/4D from Patna
21|sr|Gangtok & Changu Lake Winter Tour from Ranchi|3N/4D|Tsomgo Lake Tour from Ranchi
22|sr|Comfort Gangtok Spa Stay from Delhi|3N/4D|Comfort Gangtok from Delhi
23|sr|Gangtok Boutique Honeymoon Villa from Hyderabad|4N/5D|Gangtok Honeymoon from Hyderabad
24|sr|Gangtok Seniors’ Relaxed Monasteries from Pune|4N/5D|Seniors’ Gangtok from Pune
25|sr|Gangtok, Lachung & Hot Springs from Kolkata|4N/5D|Lachung & Hot Springs from Kolkata
26|sr|Gangtok & Dzongu Lepcha Village from Bengaluru|5N/6D|Dzongu & Gangtok from Bengaluru
27|sr|Gangtok, Zuluk & Nathang Valley from Ahmedabad|6N/7D|Nathang Valley from Ahmedabad
28|sr|Gangtok & Buddha Park Weekend from Bhubaneswar|3N/4D|Gangtok & Ravangla from Bhubaneswar
29|sr|Gangtok, Lachen & Chopta Valley from Indore|6N/7D|Lachen & Chopta from Indore
30|sr|Gangtok & Yumthang Rhododendron from Bhopal|5N/6D|Yumthang Spring from Bhopal
31|sc|Gangtok, North Sikkim & Pelling from Delhi|7N/8D|North Sikkim & Pelling from Delhi
32|sc|North Sikkim, Gangtok & Darjeeling from Mumbai|8N/9D|North Sikkim & Darjeeling from Mumbai
33|sc|Grand Sikkim & Darjeeling Circuit from Kolkata|8N/9D|Grand Sikkim Tour from Kolkata
34|sc|Lachung, Pelling & Darjeeling Comfort Tour from Bengaluru|8N/9D|Comfort Sikkim Circuit from Bengaluru
35|sc|Gangtok, Lachung & Kalimpong from Ahmedabad|7N/8D|Sikkim & Kalimpong from Ahmedabad
36|sc|Lachen, Lachung & Pelling Skywalk from Hyderabad|7N/8D|Pelling & Lachung from Hyderabad
37|sc|Complete 4-Hub Sikkim Explorer from Chennai|8N/9D|4-Hub Sikkim Tour from Chennai
38|sc|Gangtok, North Sikkim & Mirik from Pune|8N/9D|Sikkim & Mirik from Pune
39|sc|North Sikkim, Gangtok & Kurseong from Jaipur|8N/9D|Sikkim & Kurseong from Jaipur
40|sc|Darjeeling, Gangtok & Lachung Group from Patna|7N/8D|Darjeeling & Lachung from Patna
41|sx|Gangtok Corporate Offsite from Mumbai|3N/4D|Gangtok Offsite from Mumbai
42|sx|North Sikkim Motorcycle Route (Gangtok–Gurudongmar) from Delhi|6N/7D|North Sikkim Bike Trip from Delhi
43|sx|Gangtok & Lachung Women-Only Group from Bengaluru|5N/6D|Women-Only Sikkim from Bengaluru
44|sx|Sikkim Student Geo-Study Tour from Kolkata|5N/6D|Student Sikkim Tour from Kolkata
45|sx|North Sikkim Astro & Snow Photo Tour from Pune|6N/7D|Sikkim Photo Tour from Pune
46|sx|Gangtok Comfort Suite Weekend from Siliguri|2N/3D|Gangtok Suite Weekend from Siliguri
47|sx|Gangtok Dealer & Sales Incentive from Ahmedabad|4N/5D|Gangtok Incentive from Ahmedabad
48|sx|Lachung Winter Wellness & Hot Spring from Delhi|5N/6D|Lachung Wellness from Delhi
49|sx|North Sikkim Solo Backpacker Shared from Ranchi|5N/6D|Solo North Sikkim from Ranchi
50|sx|Gangtok & Pelling Seniors’ Easy Pace from Surat|6N/7D|Seniors’ Sikkim from Surat
51|gn|Gangtok, Lachung & Yumthang Tour from London|6N/7D|North Sikkim Tour from London
52|gn|Gangtok & North Sikkim Comfort Tour from New York|6N/7D|Comfort North Sikkim from New York
53|gn|Gangtok & Yumthang Snow Escape from Singapore|5N/6D|Yumthang Snow Escape from Singapore
54|gn|Gangtok & Lachung Private Retreat from Dubai|5N/6D|Lachung Retreat from Dubai
55|gn|Gangtok Monasteries & Tsomgo Lake from Bangkok|4N/5D|Gangtok & Tsomgo from Bangkok
56|gn|North Sikkim Alpine Photo Tour from Berlin|7N/8D|North Sikkim Photo from Berlin
57|gn|Gangtok & Yumthang Valley from Paris|6N/7D|Yumthang Valley from Paris
58|gn|Family Gangtok & Lachung Holiday from Sydney|6N/7D|Family Sikkim Tour from Sydney
59|gn|Gangtok Boutique Lodge & Lakes from Zurich|5N/6D|Boutique Gangtok from Zurich
60|gn|Gangtok & Rhododendron Trail from Amsterdam|6N/7D|Sikkim Bloom Tour from Amsterdam
61|gn|Gangtok Buddhist Heritage & Peaks from Tokyo|6N/7D|Gangtok Buddhist Tour from Tokyo
62|gn|Gangtok & Tsomgo Express Break from Dhaka|3N/4D|Gangtok Weekend from Dhaka
63|gn|Gangtok & Lachung Snow Tour from Kuala Lumpur|5N/6D|Lachung Snow Tour from Kuala Lumpur
64|gn|North Sikkim Conservation & Peaks from Toronto|7N/8D|North Sikkim Tour from Toronto
65|gn|Gangtok & Lachung Winter Escape from Doha|5N/6D|Gangtok Winter from Doha
66|gc|Gangtok & Rumtek Monastery Tour from Seoul|4N/5D|Rumtek & Gangtok from Seoul
67|gc|Gangtok, Namchi & Ravangla from London|5N/6D|Gangtok & Ravangla from London
68|gc|Dzongu Lepcha Sanctuary & Gangtok from Paris|6N/7D|Dzongu Village Tour from Paris
69|gc|Gangtok & Old Silk Route Views from New York|6N/7D|Gangtok Silk Route from New York
70|gc|Gangtok Wellness & Spa Retreat from Dubai|4N/5D|Gangtok Wellness from Dubai
71|gc|Gangtok & Tsomgo Day Excursion from Kathmandu|3N/4D|Gangtok & Tsomgo from Kathmandu
72|gc|Gangtok, Kalimpong & Tea Estates from Singapore|5N/6D|Gangtok & Kalimpong from Singapore
73|gc|Gangtok & Himalayan Birding from Berlin|7N/8D|Sikkim Birding Tour from Berlin
74|gc|Gangtok & Organic Farmstay Trail from Zurich|5N/6D|Sikkim Organic Tour from Zurich
75|gc|Gangtok Culinary & Momo Trail from Bangkok|4N/5D|Gangtok Food Tour from Bangkok
76|gc|Gangtok & Pelling Monastery Loop from Tokyo|6N/7D|Gangtok & Pelling from Tokyo
77|gc|Gangtok Spring Festival & Lakes from Melbourne|6N/7D|Sikkim Spring Tour from Melbourne
78|gc|Gangtok & Zuluk Sunrise Drive from Hanoi|5N/6D|Gangtok & Zuluk from Hanoi
79|gc|Gangtok Comfort Spa Stay from Abu Dhabi|4N/5D|Gangtok Comfort from Abu Dhabi
80|gc|Gangtok Cultural Immersion from Madrid|5N/6D|Gangtok Culture from Madrid
81|gb|Gangtok, Lachung & Darjeeling from London|8N/9D|Sikkim & Darjeeling from London
82|gb|North Sikkim & Pelling Skywalk from Singapore|7N/8D|Lachung & Pelling from Singapore
83|gb|Grand Sikkim & Darjeeling Comfort Tour from New York|9N/10D|Grand Sikkim Tour from New York
84|gb|Gangtok, Lachung & Kalimpong from Dubai|7N/8D|Sikkim & Kalimpong from Dubai
85|gb|Darjeeling, Gangtok & Yumthang from Paris|8N/9D|Darjeeling & Yumthang from Paris
86|gb|Eastern Himalaya 4-Hub Circuit from Sydney|9N/10D|Eastern Himalaya from Sydney
87|gb|Sikkim & Bhutan Cross-Border from Bangkok|9N/10D|Sikkim & Bhutan from Bangkok
88|gb|Nepal, Darjeeling & Gangtok from Berlin|10N/11D|Nepal & Gangtok from Berlin
89|gb|Gangtok, Lachung & Kaziranga from Amsterdam|9N/10D|Sikkim & Kaziranga from Amsterdam
90|gb|Gangtok, North Sikkim & Meghalaya from Tokyo|11N/12D|Sikkim & Meghalaya from Tokyo
91|gx|Gangtok & Lachung Seniors’ Pace from London|6N/7D|Seniors’ Sikkim from London
92|gx|Pure-Veg Gangtok–Lachung from Nairobi|6N/7D|Veg Sikkim Tour from Nairobi
93|gx|Women-Only Gangtok & Lachung from Melbourne|6N/7D|Women-Only Sikkim from Melbourne
94|gx|Singalila, Gangtok & Lachung from San Francisco|9N/10D|Singalila & Sikkim from San Francisco
95|gx|Gangtok Private Comfort Tour from Geneva|4N/5D|Private Gangtok Tour from Geneva
96|gx|Yumthang Valley Photo Expedition from Munich|6N/7D|Yumthang Photo from Munich
97|gx|Gangtok to Lachung Guided Moto Ride from Madrid|7N/8D|Sikkim Moto Ride from Madrid
98|gx|Sikkim Eco-Village & Homestays from Stockholm|6N/7D|Sikkim Eco Stay from Stockholm
99|gx|Gangtok & Darjeeling Heritage from Colombo|6N/7D|Gangtok & Darjeeling from Colombo
100|gx|Grand Eastern Himalaya & Sikkim from Toronto|12N/13D|Grand Sikkim Tour from Toronto
`

export type SkPage = {
  n: number; cluster: SkCluster; slug: string; name: string; duration: string; short: string
  origin: string; theme: string; abroad: boolean; places: string[]
  north: boolean; nathula: boolean; tsomgo: boolean; bhutan: boolean; nepal: boolean
}

const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const has = (s: string, ...w: string[]) => w.some(x => s.includes(x))

// Destination guides shown for a page, worked out from what its name mentions.
function placesFor(theme: string, abroad: boolean): string[] {
  const t = theme.toLowerCase()
  const out: string[] = []
  if (has(t, "darjeeling", "kurseong", "singalila", "grand sikkim", "eastern himalaya", "4-hub", "grand eastern")) out.push("darjeeling")
  if (has(t, "gangtok", "sikkim", "nathula", "tsomgo", "rumtek", "dzongu", "eastern himalaya", "4-hub", "grand", "north sikkim", "yumthang", "lachung")) out.push("gangtok")
  if (!abroad && has(t, "lachen", "gurudongmar", "chopta", "north sikkim")) out.push("lachen-gurudongmar")
  if (has(t, "lachung", "yumthang", "zero point", "katao", "north sikkim", "rhododendron", "alpine")) out.push("lachung-yumthang")
  if (has(t, "zuluk", "silk route", "nathang")) out.push("zuluk")
  if (has(t, "pelling", "skywalk", "4-hub", "eastern himalaya", "grand sikkim")) out.push("pelling")
  if (has(t, "kalimpong")) out.push("kalimpong")
  if (has(t, "mirik")) out.push("mirik")
  if (has(t, "ravangla", "buddha park")) out.push("ravangla")
  if (has(t, "namchi")) out.push("namchi")
  if (has(t, "kaziranga")) out.push("kaziranga")
  if (has(t, "meghalaya")) out.push("shillong", "cherrapunji")
  return [...new Set(out)]
}

export const SK: SkPage[] = RAW.trim().split("\n").map(line => {
  const [n, cluster, name, duration, short] = line.split("|")
  const theme = name.replace(/ from .*$/, "")
  const t = theme.toLowerCase()
  const abroad = ["gn", "gc", "gb", "gx"].includes(cluster)
  let places = placesFor(theme, abroad)
  if (!places.length) places = ["gangtok"]
  return {
    n: +n, cluster: cluster as SkCluster, slug: kebab(name), name, duration, short, origin: name.split(" from ").pop()!, theme,
    abroad, places,
    north: places.includes("lachung-yumthang") || places.includes("lachen-gurudongmar"),
    nathula: has(t, "nathula"),
    tsomgo: has(t, "tsomgo", "changu", "baba mandir"),
    bhutan: has(t, "bhutan"), nepal: has(t, "nepal"),
  }
})

export const skBySlug = (slug: string) => SK.find(p => p.slug === slug)
