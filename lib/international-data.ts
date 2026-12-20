// 100 pages for travellers coming from abroad. One row per page:
// n | cluster | package name (includes "from <origin>") | duration | short SEO title (the brand is appended)
// No prices: quotes are given in writing. Routes are sample ideas, not fixed itineraries.
import type { Cluster } from "./guides-data"

export const INTL_CLUSTERS = [
  { id: "short", name: "Darjeeling short breaks", guide: "dj" },
  { id: "combo", name: "Darjeeling and Gangtok", guide: "sk" },
  { id: "pelling", name: "Darjeeling, Pelling and Gangtok", guide: "sk" },
  { id: "north", name: "North Sikkim and Lachung", guide: "sk" },
  { id: "value", name: "Value and off-season Sikkim", guide: "sk" },
  { id: "day", name: "Day tours and short guided trips", guide: "dj" },
  { id: "offbeat", name: "Offbeat Darjeeling", guide: "dj" },
  { id: "mega", name: "Meghalaya and Assam", guide: "mg" },
  { id: "ne", name: "Arunachal and the Seven Sisters", guide: "ar" },
  { id: "special", name: "Special-interest trips", guide: "ec" },
  { id: "grand", name: "Cross-border and grand circuits", guide: "ne" },
] as const satisfies readonly { id: string; name: string; guide: Cluster }[]
export type IntlCluster = (typeof INTL_CLUSTERS)[number]["id"]

const RAW = `
1|short|Darjeeling 2N Quick Escape from Kathmandu|2N/3D|Darjeeling 2N Quick Escape from Kathmandu
2|short|Budget Darjeeling 3D/2N from Thimphu|2N/3D|Budget Darjeeling 3D/2N from Thimphu
3|short|Couple Heritage Trip from Dhaka|2N/3D|Darjeeling Couple Trip from Dhaka
4|short|Darjeeling Express Weekend from Paro|2N/3D|Darjeeling Weekend Trip from Paro
5|short|Family Trip to Darjeeling from London|3N/4D|Darjeeling Family Trip from London
6|short|Luxury Tea Estate Getaway from New York|2N/3D|Luxury Darjeeling Getaway from New York
7|short|Classic Queen of Hills from Bangkok|3N/4D|Darjeeling 3N/4D Tour from Bangkok
8|short|Darjeeling Tea & Toy Train from Singapore|3N/4D|Darjeeling Toy Train Tour from Singapore
9|short|Darjeeling & Mirik Combo from Kuala Lumpur|3N/4D|Darjeeling Mirik Tour from Kuala Lumpur
10|short|Darjeeling & Lamahatta Retreat from Dubai|4N/5D|Darjeeling & Lamahatta from Dubai
11|combo|Short Gangtok & Darjeeling from Kathmandu|3N/4D|Gangtok & Darjeeling from Kathmandu
12|combo|Weekend Gangtok to Darjeeling from Dhaka|3N/4D|Gangtok & Darjeeling from Dhaka
13|combo|North East Grandeur from London|4N/5D|Gangtok Darjeeling 4N/5D from London
14|combo|Darjeeling & Gangtok Lux from Paris|3N/4D|Luxury Sikkim Tour from Paris
15|combo|Splendid Sikkim & Darjeeling from Tokyo|5N/6D|Sikkim Darjeeling Tour from Tokyo
16|combo|Heritage Sikkim & Darjeeling from Seoul|5N/6D|Sikkim Darjeeling 5N/6D from Seoul
17|combo|Eastern Himalayas Explorer from Berlin|4N/5D|Eastern Himalayas Tour from Berlin
18|combo|Incredible Darjeeling & Gangtok from Sydney|6N/7D|Darjeeling & Gangtok from Sydney
19|combo|Darjeeling Couple Escape from Toronto|4N/5D|Darjeeling Couple Tour from Toronto
20|combo|Luxury Escapes in Gangtok from Zurich|4N/5D|Luxury Gangtok Tour from Zurich
21|combo|Amazing North East from Singapore|5N/6D|Amazing North East Tour from Singapore
22|combo|Royal Retreats of North East from Abu Dhabi|5N/6D|Royal North East Tour from Abu Dhabi
23|combo|Romantic Gangtok & Darjeeling from Rome|5N/6D|Romantic Sikkim Tour from Rome
24|pelling|Gangtok, Pelling & Darjeeling from London|6N/7D|Gangtok Pelling Tour from London
25|pelling|North East Delight with Pelling from Dubai|6N/7D|Pelling & Darjeeling from Dubai
26|pelling|Mesmerizing Northeast & Namchi from Bangkok|7N/8D|Namchi Pelling Tour from Bangkok
27|pelling|Couple Special – Kalimpong from Amsterdam|6N/7D|Gangtok Kalimpong from Amsterdam
28|pelling|Grand Week in North East from Melbourne|7N/8D|8-Day North East from Melbourne
29|pelling|Scintillating North East from Madrid|7N/8D|Scintillating North East from Madrid
30|pelling|Luxury Vacation in North East from San Francisco|7N/8D|Luxury North East from San Francisco
31|pelling|Darjeeling, Gangtok & Pelling from Doha|7N/8D|Sikkim Darjeeling Tour from Doha
32|pelling|Blissful Week in North East from Vienna|7N/8D|Pelling Special Tour from Vienna
33|pelling|Sikkim Honeymoon Special from Stockholm|7N/8D|Sikkim Honeymoon from Stockholm
34|pelling|Wonders of Sikkim & Darjeeling from Oslo|5N/6D|Wonders of Sikkim Tour from Oslo
35|pelling|Best of Sikkim & West Bengal from Brussels|6N/7D|Best of Sikkim Tour from Brussels
36|pelling|Fascinating Sikkim & Darjeeling from Lisbon|6N/7D|Fascinating Sikkim Tour from Lisbon
37|pelling|Sikkim & Darjeeling Group Tour from Manila|7N/8D|Sikkim Group Tour from Manila
38|pelling|Sikkim Luxury Sojourn from Geneva|7N/8D|Sikkim Luxury Sojourn from Geneva
39|pelling|Treasures of North East from Vancouver|8N/9D|Treasures of North East from Vancouver
40|pelling|Winter Special Sikkim Tour from Riyadh|6N/7D|Winter Sikkim Tour from Riyadh
41|pelling|Romance Beyond the Peaks from Milan|5N/6D|Luxury Honeymoon from Milan
42|pelling|Whispers of the Himalayas from Los Angeles|7N/8D|Premium Sikkim Tour from Los Angeles
43|north|Grand Week Lachung Special from London|7N/8D|Lachung Special Tour from London
44|north|Splendors of North East from Singapore|7N/8D|North Sikkim Tour from Singapore
45|north|Relaxing Week Pelling & Lachung from Tokyo|8N/9D|Pelling & Lachung from Tokyo
46|north|North East 4 Cities Special from Frankfurt|8N/9D|4-City Sikkim Tour from Frankfurt
47|north|Sikkim Serenity Journey from Auckland|7N/8D|Yumthang Valley Tour from Auckland
48|north|Mystic Himalayas Experience from Chicago|9N/10D|10-Day Sikkim Tour from Chicago
49|north|Lachen, Lachung & Gurudongmar from Hanoi|5N/6D|North Sikkim Tour from Hanoi
50|north|Yumthang Zero Point Snow from Colombo|4N/5D|Yumthang Snow Tour from Colombo
51|value|Sikkim Darjeeling Deluxe from Kuala Lumpur|7N/8D|Off-Season Sikkim from Kuala Lumpur
52|value|Sikkim Darjeeling Royal from Muscat|7N/8D|Royal Sikkim Tour from Muscat
53|value|Sikkim Darjeeling Royal from Bangkok|7N/8D|Royal Sikkim Tour from Bangkok
54|value|Deluxe Honeymoon Couple Tour from Taipei|6N/7D|Sikkim Honeymoon from Taipei
55|value|Royal Honeymoon Couple Tour from Copenhagen|6N/7D|Royal Honeymoon from Copenhagen
56|day|Private Tiger Hill Sunrise from Darjeeling|Half-Day|Tiger Hill Sunrise Tour
57|day|Full-Day 7-Point Sightseeing from Siliguri|Full-Day|Darjeeling 7-Point Tour from Siliguri
58|day|Half-Day Tea & Culture from Bagdogra|Half-Day|Tea & Culture Tour from Bagdogra
59|day|Full-Day Luxury Tour + Lunch from NJP|Full-Day|Luxury Day Tour from NJP
60|day|4-Day Darjeeling & Kalimpong from Thimphu|3N/4D|Darjeeling Kalimpong from Thimphu
61|day|Beauty of Darjeeling & Sikkim from Dubai|5N/6D|Darjeeling & Sikkim from Dubai
62|day|Queen of the Hills & Lakes from London|6N/7D|Queen of the Hills from London
63|offbeat|Darjeeling & Sittong Orange from Dhaka|3N/4D|Darjeeling & Sittong from Dhaka
64|offbeat|Lamahatta, Takdah & Tinchuley from Kathmandu|2N/3D|Lamahatta & Tinchuley from Kathmandu
65|offbeat|Chatakpur Eco Village Stay from Paro|2N/3D|Chatakpur Eco Stay from Paro
66|offbeat|Sandakphu Vintage Land Rover from Zurich|3N/4D|Sandakphu Land Rover from Zurich
67|offbeat|Sandakphu–Phalut Ridge Trek from Munich|5N/6D|Sandakphu Trek from Munich
68|offbeat|Darjeeling & Silk Route Zuluk from Seoul|5N/6D|Zuluk Silk Route from Seoul
69|offbeat|Darjeeling, Kalimpong & Dooars from Colombo|6N/7D|Darjeeling & Dooars from Colombo
70|mega|Shillong & Cherrapunji Escape from Singapore|3N/4D|Shillong & Cherrapunji from Singapore
71|mega|Meghalaya Waterfalls & Dawki from Dubai|4N/5D|Meghalaya & Dawki from Dubai
72|mega|Complete Meghalaya & Bridges from London|5N/6D|Root Bridge Tour from London
73|mega|Kaziranga Rhino Safari from Bangkok|2N/3D|Kaziranga Safari from Bangkok
74|mega|Classic Assam & Meghalaya from New York|6N/7D|Assam & Meghalaya from New York
75|mega|Guwahati, Kamakhya & Shillong from Dhaka|3N/4D|Kamakhya & Shillong from Dhaka
76|mega|Luxury Brahmaputra Cruise from Paris|4N/5D|Brahmaputra Cruise from Paris
77|mega|Majuli & Tea Bungalows from Amsterdam|4N/5D|Majuli & Assam Tea from Amsterdam
78|ne|Tawang & Sela Pass Circuit from London|6N/7D|Tawang & Sela Pass from London
79|ne|Kaziranga, Dirang & Tawang from Berlin|7N/8D|Kaziranga & Tawang from Berlin
80|ne|Best of Arunachal: Tawang & Ziro from Sydney|9N/10D|Tawang & Ziro Tour from Sydney
81|ne|Ziro Music Festival Glamping from Tokyo|4N/5D|Ziro Festival Tour from Tokyo
82|ne|Mechuka Valley Expedition from Toronto|6N/7D|Mechuka Valley Tour from Toronto
83|ne|Nagaland Hornbill Festival from Paris|4N/5D|Hornbill Festival from Paris
84|ne|Kohima, Khonoma & Dzukou Trek from Bangkok|5N/6D|Dzukou Valley Trek from Bangkok
85|ne|Manipur Loktak Lake Heritage from Hanoi|3N/4D|Loktak Lake Tour from Hanoi
86|ne|Mizoram Misty Hills & Falls from Kuala Lumpur|4N/5D|Mizoram Hills Tour from Kuala Lumpur
87|ne|Tripura Royal Palaces Tour from Dhaka|3N/4D|Tripura Palace Tour from Dhaka
88|special|Darjeeling Seniors’ Special from London|6N/7D|Seniors’ Darjeeling from London
89|special|Pure-Veg & Jain Darjeeling from Nairobi|6N/7D|Jain Darjeeling Tour from Nairobi
90|special|Women-Only Darjeeling Cohort from Melbourne|5N/6D|Women-Only Tour from Melbourne
91|special|Singalila Red Panda Safari from Zurich|5N/6D|Red Panda Safari from Zurich
92|special|Eaglenest Birding Sanctuary from San Francisco|7N/8D|Eaglenest Birding from San Francisco
93|special|Darjeeling Tea-Spa & Detox from Dubai|4N/5D|Darjeeling Wellness from Dubai
94|special|Teesta River Rafting Break from Kathmandu|3N/4D|Teesta Rafting Tour from Kathmandu
95|special|Guwahati to Tawang Bike Ride from Munich|8N/9D|Tawang Bike Ride from Munich
96|special|Darjeeling Student Study Tour from Thimphu|4N/5D|Student Study Tour from Thimphu
97|special|Tea-Estate Executive Offsite from Singapore|3N/4D|Corporate Offsite from Singapore
98|grand|Darjeeling, Sikkim & Bhutan from Bangkok|8N/9D|Darjeeling & Bhutan from Bangkok
99|grand|Nepal, Darjeeling & Sikkim from London|8N/9D|Nepal & Darjeeling from London
100|grand|Grand Seven Sisters Expedition from New York|14N/15D|Seven Sisters Tour from New York
`

export type IntlPage = {
  n: number; cluster: IntlCluster; slug: string; name: string; duration: string; short: string
  origin: string; theme: string; local: boolean; places: string[]
}

// Destination guides shown for each page, by page number.
const PLACES: Record<number, string> = {"1": "darjeeling", "2": "darjeeling", "3": "darjeeling", "4": "darjeeling", "5": "darjeeling", "6": "darjeeling", "7": "darjeeling", "8": "darjeeling", "9": "darjeeling mirik", "10": "darjeeling mirik", "11": "gangtok darjeeling", "12": "gangtok darjeeling", "13": "gangtok darjeeling", "14": "gangtok darjeeling", "15": "gangtok darjeeling", "16": "gangtok darjeeling", "17": "gangtok darjeeling", "18": "gangtok darjeeling", "19": "gangtok darjeeling", "20": "gangtok darjeeling", "21": "gangtok darjeeling", "22": "gangtok darjeeling", "23": "gangtok darjeeling", "24": "gangtok pelling darjeeling", "25": "pelling gangtok darjeeling", "26": "namchi pelling gangtok darjeeling", "27": "gangtok kalimpong darjeeling", "28": "gangtok pelling darjeeling", "29": "gangtok pelling darjeeling", "30": "gangtok pelling darjeeling", "31": "gangtok pelling darjeeling", "32": "gangtok pelling darjeeling", "33": "gangtok pelling darjeeling", "34": "gangtok pelling darjeeling", "35": "gangtok pelling darjeeling", "36": "gangtok pelling darjeeling", "37": "gangtok pelling darjeeling", "38": "gangtok pelling darjeeling", "39": "gangtok pelling darjeeling", "40": "gangtok pelling darjeeling", "41": "gangtok pelling darjeeling", "42": "gangtok pelling darjeeling", "43": "lachung-yumthang gangtok darjeeling", "44": "lachung-yumthang gangtok darjeeling", "45": "pelling lachung-yumthang gangtok darjeeling", "46": "gangtok lachung-yumthang pelling darjeeling", "47": "lachung-yumthang gangtok darjeeling", "48": "lachung-yumthang gangtok pelling darjeeling", "49": "lachen-gurudongmar lachung-yumthang gangtok", "50": "lachung-yumthang gangtok", "51": "gangtok pelling darjeeling", "52": "gangtok pelling darjeeling", "53": "gangtok pelling darjeeling", "54": "gangtok pelling darjeeling", "55": "gangtok pelling darjeeling", "56": "darjeeling", "57": "darjeeling", "58": "darjeeling", "59": "darjeeling", "60": "darjeeling kalimpong", "61": "gangtok pelling darjeeling", "62": "darjeeling gangtok pelling", "63": "darjeeling kalimpong", "64": "darjeeling kalimpong", "65": "darjeeling", "66": "darjeeling", "67": "darjeeling", "68": "zuluk gangtok darjeeling", "69": "darjeeling kalimpong dooars", "70": "shillong cherrapunji", "71": "shillong cherrapunji dawki mawlynnong", "72": "shillong cherrapunji nongriat mawlynnong dawki", "73": "kaziranga", "74": "kaziranga shillong cherrapunji", "75": "guwahati shillong", "76": "majuli kaziranga guwahati", "77": "majuli sivasagar", "78": "tawang dirang bomdila", "79": "kaziranga dirang tawang", "80": "tawang dirang ziro", "81": "ziro", "82": "mechuka", "83": "kohima khonoma", "84": "kohima khonoma dzukou-valley", "85": "imphal loktak-lake", "86": "aizawl reiek", "87": "agartala unakoti neermahal", "88": "darjeeling gangtok", "89": "darjeeling gangtok pelling", "90": "darjeeling gangtok", "91": "darjeeling", "92": "guwahati bomdila dirang", "93": "darjeeling kalimpong", "94": "darjeeling kalimpong", "95": "guwahati dirang tawang", "96": "darjeeling kalimpong gangtok", "97": "darjeeling", "98": "darjeeling gangtok pelling", "99": "darjeeling gangtok", "100": "guwahati kaziranga shillong tawang"}

const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const LOCAL = ["Darjeeling", "Siliguri", "Bagdogra", "NJP"]

export const INTL: IntlPage[] = RAW.trim().split("\n").map(line => {
  const [n, cluster, name, duration, short] = line.split("|")
  const origin = name.split(" from ").pop()!
  return { n: +n, cluster: cluster as IntlCluster, slug: kebab(name), name, duration, short, origin,
    theme: name.replace(/ from .*$/, ""), local: LOCAL.includes(origin), places: (PLACES[+n] || "darjeeling").split(" ") }
})

export const intlBySlug = (slug: string) => INTL.find(p => p.slug === slug)
export const intlIn = (c: IntlCluster) => INTL.filter(p => p.cluster === c)
