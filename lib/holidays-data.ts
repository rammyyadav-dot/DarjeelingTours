// 100 "from your city" holiday ideas. One row per page:
// code | departure city | title | nights/days | sample route | segment | highlights
// Search-volume data stays in the planning sheet, not on the site. Routes are samples, not fixed itineraries; no prices or named suppliers.
const RAW = `
DL-01|Delhi|Darjeeling & Gangtok Holidays from Delhi|5N/6D|DEL → IXB → Gangtok → Darjeeling|Family / Leisure|Private vehicle, Tsomgo Lake and the toy train
DL-02|Delhi|Luxury Darjeeling Tea Bungalows from Delhi|4N/5D|DEL → IXB → Darjeeling|Luxury|Heritage planter bungalows and tea tastings
DL-03|Delhi|North Sikkim Snow & Lakes Tour from Delhi|6N/7D|DEL → IXB → Lachung → Lachen|Adventure / Snow|Yumthang Valley, Zero Point and permit guidance
DL-04|Delhi|Meghalaya Waterfalls & Caves from Delhi|5N/6D|DEL → GAU → Shillong → Sohra|Family / Couples|Nohkalikai Falls, caves and Umiam Lake
DL-05|Delhi|Tawang & Sela Pass Expedition from Delhi|7N/8D|DEL → GAU → Dirang → Tawang|Bucket list|Monasteries, high passes and permit guidance
DL-06|Delhi|Kaziranga Rhino Safari & Tea Tour from Delhi|4N/5D|DEL → GAU → Kaziranga|Wildlife / Eco|Park safaris, jungle lodges and tea estates
DL-07|Delhi|Hornbill Festival Tour from Delhi|5N/6D|DEL → DMU → Kohima → Kisama|Festival / Culture|Early-December tribal festival, with stays arranged well ahead
MB-01|Mumbai|Darjeeling Honeymoon Packages from Mumbai|5N/6D|BOM → IXB → Darjeeling → Gangtok|Honeymoon|Heritage stays, misty views and the toy train
MB-02|Mumbai|Darjeeling Escape with Faster Arrival from Mumbai|3N/4D|BOM → IXB → Darjeeling|Luxury / Short break|A short, comfortable trip with transfers kept to a minimum
MB-03|Mumbai|Brahmaputra River Cruise Holidays from Mumbai|5N/6D|BOM → GAU → River cruise|Luxury|Boutique river cruising, river islands and wildlife
MB-04|Mumbai|Meghalaya Monsoon Escapes from Mumbai|4N/5D|BOM → GAU → Shillong → Cherrapunji|Couples / Scenic|Hill stays and waterfalls at their fullest
MB-05|Mumbai|Pelling, Gangtok & Darjeeling from Mumbai|6N/7D|BOM → IXB → Pelling → Darjeeling|Multi-generation family|Skywalk, monasteries and a relaxed pace
MB-06|Mumbai|Arunachal Ziro & Tawang Tour from Mumbai|9N/10D|BOM → GAU → Tawang → Ziro|Offbeat / Explorer|Apatani valley, high passes and permit guidance
MB-07|Mumbai|Darjeeling Tea & Wellness Break from Mumbai|4N/5D|BOM → IXB → Darjeeling|Wellness|Slow days in tea country and a digital detox
BL-01|Bengaluru|Darjeeling, Pelling & Gangtok from Bengaluru|6N/7D|BLR → IXB → Gangtok → Pelling|Family / Leisure|Three hill towns on one easy route
BL-02|Bengaluru|Shillong & Cherrapunji Retreats from Bengaluru|4N/5D|BLR → GAU → Shillong → Sohra|Couples / Friends|Pine lakes, cafes and living root bridges
BL-03|Bengaluru|First-Flush Tea Harvest Tour from Bengaluru|4N/5D|BLR → IXB → Darjeeling|Culinary / Tea lovers|Estate walks and spring-harvest tastings
BL-04|Bengaluru|Ziro Music Festival Packages from Bengaluru|4N/5D|BLR → GAU → DIB → Ziro|Festival|Festival camping, inner-line permits and transfers
BL-05|Bengaluru|Eaglenest Birding Tour from Bengaluru|7N/8D|BLR → GAU → Eaglenest|Eco / Birding|Himalayan birds with local naturalist guides
BL-06|Bengaluru|Executive Leadership Offsite from Bengaluru|3N/4D|BLR → IXB → Darjeeling|MICE / Corporate|Tea-estate venue and a boardroom-style setup
KL-01|Kolkata|Weekend Darjeeling Packages from Kolkata|2N/3D|CCU → IXB → Darjeeling|Short break|A quick hill getaway from eastern India
KL-02|Kolkata|Darjeeling & Kalimpong Tours from Kolkata|4N/5D|CCU → NJP → Darjeeling → Kalimpong|Family|Toy train, Mirik and orchid nurseries
KL-03|Kolkata|Sandakphu Trek & Land Rover from Kolkata|5N/6D|CCU → NJP → Sandakphu|Adventure|Ridge views toward Everest and Kanchenjunga
KL-04|Kolkata|Sikkim Silk Route & Zuluk from Kolkata|4N/5D|CCU → NJP → Zuluk → Gangtok|Road trip|Hairpin bends and sunrise viewpoints
KL-05|Kolkata|Kaziranga & Shillong Circuits from Kolkata|5N/6D|CCU → GAU → Kaziranga → Shillong|Wildlife / Family|Rhinos, tea estates and waterfalls
KL-06|Kolkata|Mechuka Valley Trips from Kolkata|6N/7D|CCU → DIB → Mechuka|Offbeat|Remote meadows and village bridges
KL-07|Kolkata|Bihu Harvest & River Tours from Kolkata|4N/5D|CCU → GAU → Jorhat → Kaziranga|Cultural / Spring|Folk dance, river life and heritage bungalows
HY-01|Hyderabad|Darjeeling & Gangtok Tours from Hyderabad|5N/6D|HYD → IXB → Gangtok → Darjeeling|Family / Couples|Private vehicle and curated sightseeing
HY-02|Hyderabad|Pelling Skywalk Escapes from Hyderabad|4N/5D|HYD → IXB → Pelling → Gangtok|Scenic / Leisure|Kanchenjunga views and the Pelling skywalk
HY-03|Hyderabad|Shillong Strategy Retreats from Hyderabad|3N/4D|HYD → GAU → Shillong|MICE / Teams|Lakeside offsites and team evenings
HY-04|Hyderabad|Kaziranga Lodge Tours from Hyderabad|4N/5D|HYD → GAU → Kaziranga|Wildlife|Naturalist-led drives and lodge stays
HY-05|Hyderabad|North Sikkim Group Trips from Hyderabad|5N/6D|HYD → NJP → Gangtok → Lachung|Friends / Solo|Shared-vehicle options and bonfire evenings
HY-06|Hyderabad|Dawki River Camping Trips from Hyderabad|4N/5D|HYD → GAU → Dawki → Shillong|Adventure|Clear rivers, kayaking and riverside tents
CH-01|Chennai|Darjeeling Heritage Tours from Chennai|5N/6D|MAA → IXB → Darjeeling → Kalimpong|Multi-generation / Luxury|Colonial-era stays and private guides
CH-02|Chennai|Living Root Bridge Treks from Chennai|5N/6D|MAA → GAU → Sohra → Nongriat|Adventure|The double-decker root bridge hike
CH-03|Chennai|Loktak Lake & Manipur Tours from Chennai|4N/5D|MAA → IMF → Loktak → Imphal|Offbeat / Nature|Floating islands and a wetland national park
CH-04|Chennai|Mishmi Hills Birding Tours from Chennai|8N/9D|MAA → GAU → DIB → Mishmi|Eco / Birding|Eastern Himalayan birds with local guides
CH-05|Chennai|Darjeeling Sunrise Photo Tours from Chennai|4N/5D|MAA → IXB → Darjeeling|Photography|Tiger Hill and tea-garden shoots
CH-06|Chennai|Sikkim Monastery Circuits from Chennai|6N/7D|MAA → IXB → Rumtek → Pemayangtse|Spiritual|Chanting, murals and alpine valleys
PN-01|Pune|Darjeeling, Mirik & Gangtok from Pune|5N/6D|PNQ → IXB → Mirik → Gangtok|Family|A balanced hill route with lake boating
PN-02|Pune|Meghalaya Caving Expeditions from Pune|5N/6D|PNQ → GAU → Sohra → Jaintia|Adventure|Limestone caves and waterfalls with guides
PN-03|Pune|Dirang & Sangti Valley Tours from Pune|5N/6D|PNQ → GAU → Dirang → Sangti|Quiet travel|Orchards, hot springs and winter cranes
PN-04|Pune|Slow Darjeeling Homestays from Pune|4N/5D|PNQ → IXB → Tinchuley → Darjeeling|Eco / Slow|Village homestays and organic meals
PN-05|Pune|Sikkim Silk Route Drives from Pune|5N/6D|PNQ → NJP → Zuluk → Gangtok|Road trip|High passes and small hill stays
AH-01|Ahmedabad|Jain & Pure-Veg Sikkim Tours from Ahmedabad|6N/7D|AMD → IXB → Gangtok → Darjeeling|Jain / Vegetarian family|Vegetarian and Jain meal requests arranged in advance
AH-02|Ahmedabad|Seniors' Darjeeling Escapes from Ahmedabad|6N/7D|AMD → IXB → Darjeeling → Gangtok|Senior travellers|Gentle pacing and easy-access rooms where available
AH-03|Ahmedabad|Assam & Tawang Family Tours from Ahmedabad|8N/9D|AMD → GAU → Kaziranga → Tawang|Family|Rhinos and Tibetan Buddhist monasteries
AH-04|Ahmedabad|Pelling & Darjeeling Combos from Ahmedabad|5N/6D|AMD → IXB → Pelling → Darjeeling|Couples / Family|Peak views and tea gardens
AH-05|Ahmedabad|Shillong & Kaziranga Groups from Ahmedabad|6N/7D|AMD → GAU → Kaziranga → Shillong|Group / Leisure|Vegetarian meals on request and private vehicles
SR-01|Surat|Complete Eastern Himalaya Tour from Surat|10N/11D|STV → IXB → Lachung → Darjeeling|Bucket list|Snow, monasteries and tea estates in one trip
SR-02|Surat|Seniors' Assam & Meghalaya from Surat|6N/7D|STV → GAU → Kaziranga → Shillong|Senior travellers|Comfortable vehicles and an escort option
SR-03|Surat|Gangtok Winter Packages from Surat|5N/6D|STV → IXB → Gangtok → Lachung|Winter season|Snow excursions, subject to road conditions
JP-01|Jaipur|Luxury Sikkim & Darjeeling from Jaipur|6N/7D|JAI → IXB → Gangtok → Darjeeling|Luxury|Spa stays and heritage estates
JP-02|Jaipur|Majuli & Assam Heritage Tours from Jaipur|5N/6D|JAI → GAU → Jorhat → Majuli|Cultural / Slow|Monasteries, mask-making and tea bungalows
JP-03|Jaipur|Pure-Veg Meghalaya for Families from Jaipur|6N/7D|JAI → GAU → Kaziranga → Shillong|Jain / Vegetarian family|Vegetarian dining arranged in advance
PT-01|Patna|Toy Train & Darjeeling Tours from Patna|3N/4D|PAT → NJP → Darjeeling|Rail / Family|Overnight rail legs and a toy train ride
PT-02|Patna|Manas Wildlife Safaris from Patna|4N/5D|PAT → GAU → Manas|Wildlife / Eco|A UNESCO-listed reserve in the Bhutan foothills
PT-03|Patna|Hill Recovery Stays from Patna|7N/8D|PAT → IXB → Recovery stay|Quiet recovery|Calm rooms and unhurried days, planned around your doctor's advice
PT-04|Patna|Student Tea-Science Tours from Patna|5N/6D|PAT → NJP → Darjeeling → Kurseong|Students|Tea workshops and ecology walks
PT-05|Patna|Gangtok & Tsomgo Escapes from Patna|4N/5D|PAT → NJP → Gangtok|Family / Value|A rail-and-road circuit
VN-01|Varanasi|Kamakhya & Guwahati Breaks from Varanasi|2N/3D|VNS → GAU → Guwahati|Spiritual|Temple visits and a river sunset
VN-02|Varanasi|Monastery Circuits from Varanasi|6N/7D|VNS → IXB → Rumtek → Ghoom|Spiritual|Morning chants and heritage walks
VN-03|Varanasi|Kalimpong & Darjeeling Tours from Varanasi|5N/6D|VNS → NJP → Kalimpong → Darjeeling|Family|Scenic valleys and monasteries
PR-01|Prayagraj|Shakti & Monastery Tours from Prayagraj|7N/8D|IXD → GAU → Kamakhya → Tawang|Pilgrimage|Hindu and Buddhist sites on one circuit
PR-02|Prayagraj|Darjeeling & Gangtok Trips from Prayagraj|5N/6D|IXD → IXB → Darjeeling → Gangtok|Family|An accessible hill holiday
LK-01|Lucknow|Yumthang Valley Spring Tours from Lucknow|5N/6D|LKO → NJP → Lachung → Gangtok|Spring season|Rhododendrons in bloom, subject to season
LK-02|Lucknow|Meghalaya & Assam Holidays from Lucknow|6N/7D|LKO → GAU → Shillong → Kaziranga|Family|Waterfalls and rhino safaris
CD-01|Chandigarh|South Sikkim & Temi Tea from Chandigarh|4N/5D|IXC → IXB → Namchi → Ravangla|Slow travel|Buddha Park and tea slopes
CD-02|Chandigarh|Tawang Motorcycle Rides from Chandigarh|8N/9D|IXC → GAU → Tawang → GAU|Adventure / Bikers|Guided rides with a support vehicle
KC-01|Kochi|West Sikkim Ridge Retreats from Kochi|5N/6D|COK → IXB → Pelling → Darjeeling|Couples / Quiet|Quieter ridges with Kanchenjunga views
KC-02|Kochi|Orchid & Botanical Tours from Kochi|5N/6D|COK → IXB → Kalimpong → Gangtok|Eco / Botanical|Orchids and plant nurseries
GO-01|Goa|Meghalaya Cloud Honeymoons from Goa|5N/6D|GOI → GAU → Shillong → Sohra|Honeymoon|Hill stays and misty canyon views
GO-02|Goa|Darjeeling Tea Bungalows from Goa|4N/5D|GOI → IXB → Darjeeling|Luxury / Couples|Colonial-era stays and tea tastings
IN-01|Indore|Dawki & Shnongpdeng Camps from Indore|4N/5D|IDR → GAU → Dawki → Shillong|Friends / Youth|Kayaking and riverside tents
IN-02|Indore|Darjeeling & Gangtok Classics from Indore|5N/6D|IDR → IXB → Gangtok → Darjeeling|Family|Two classic hill stations
BH-01|Bhopal|Jaintia Hills & Krang Suri from Bhopal|4N/5D|BHO → GAU → Shillong → Jowai|Offbeat|Turquoise falls and caves
RN-01|Ranchi|Tea Hills & Recovery Breaks from Ranchi|5N/6D|IXR → IXB → Siliguri → Darjeeling|Quiet recovery|Rest in the hills, planned around your doctor's advice
RN-02|Ranchi|Gangtok & Pelling Trips from Ranchi|5N/6D|IXR → NJP → Pelling → Gangtok|Family|Easy rail connections from the east
BB-01|Bhubaneswar|Kaziranga & Shillong Tours from Bhubaneswar|5N/6D|BBI → GAU → Kaziranga → Shillong|Wildlife / Family|Safaris and waterfalls
BB-02|Bhubaneswar|Darjeeling & Kurseong Escapes from Bhubaneswar|4N/5D|BBI → IXB → Darjeeling|Couples / Leisure|Tea hills and the toy train
NG-01|Nagpur|Arunachal 4x4 Frontier Tours from Nagpur|10N/11D|NAG → GAU → Tawang → Ziro|Overland|High passes with support vehicles
NG-02|Nagpur|Sikkim & Darjeeling Tours from Nagpur|5N/6D|NAG → IXB → Gangtok → Darjeeling|Family|The classic mountain circuit
VD-01|Vadodara|North Sikkim Snow Tours from Vadodara|6N/7D|BDQ → IXB → Lachung → Gangtok|Adventure / Snow|High lakes, with heated stays chosen for the cold
VD-02|Vadodara|Darjeeling Heritage Breaks from Vadodara|4N/5D|BDQ → IXB → Darjeeling|Couples|Estate bungalows and mountain views
GW-01|Guwahati|Tawang & Sela Pass Tours from Guwahati|5N/6D|GAU → Dirang → Tawang|Bucket list|Road departure from the regional hub
GW-02|Guwahati|Kaziranga Weekend Safaris from Guwahati|2N/3D|GAU → Kaziranga|Short break|A quick wildlife getaway
GW-03|Guwahati|Shillong & Dawki Short Trips from Guwahati|2N/3D|GAU → Shillong → Dawki|Weekend|Clear river and pine hills
GW-04|Guwahati|Majuli Island Cultural Tours from Guwahati|3N/4D|GAU → Jorhat → Majuli|Cultural|Monasteries and river ferries
GW-05|Guwahati|Health Checkup & Safari Breaks from Guwahati|3N/4D|GAU → Kaziranga|Executive / Wellness|Rest and wildlife, with your own checkup booked directly by you
GW-06|Guwahati|Conference & MICE Packages in Guwahati|2N/3D|GAU → Guwahati venues|MICE / Corporate|Summits, AV needs and delegate logistics
DL-08|Delhi|Darjeeling Autumn Photo Tours from Delhi|4N/5D|DEL → IXB → Darjeeling → Sandakphu|Oct–Nov special|Clear autumn skies over Kanchenjunga
MB-08|Mumbai|Darjeeling Wedding & Celebration Stays from Mumbai|3N/4D|BOM → IXB → Darjeeling|Celebrations|Heritage-estate venues for small gatherings
BL-07|Bengaluru|Tibetan Healing Retreats from Bengaluru|5N/6D|BLR → PYG → Gangtok|Wellness|Tibetan medicine traditions and spa days
KL-08|Kolkata|Executive Break & Rhino Tours from Kolkata|4N/5D|CCU → GAU → Kaziranga|Executive / Wellness|A lodge break with safaris
HY-07|Hyderabad|Mountain Biking Circuits from Hyderabad|5N/6D|HYD → IXB → Darjeeling → Kalimpong|Adventure / MTB|Ridge trails with a support van
CH-07|Chennai|Mizoram Misty Hills Tours from Chennai|4N/5D|MAA → GAU → AJL → Reiek|Offbeat|Bamboo ridges and waterfalls
PN-06|Pune|Tripura Royal Palaces Tours from Pune|3N/4D|PNQ → GAU → IXA → Neermahal|Heritage|A lake palace and rock carvings
AH-06|Ahmedabad|Dealer & Incentive Trips from Ahmedabad|4N/5D|AMD → GAU → Kaziranga|MICE / Corporate|Gala dinners and group operations
JP-04|Jaipur|Bhutan, Sikkim & Darjeeling from Jaipur|9N/10D|JAI → IXB → Darjeeling → Paro|International|Three Himalayan destinations on one route
DL-09|Delhi|Grand Seven Sisters Expedition from Delhi|14N/15D|DEL → GAU → Seven Sisters|Ultimate bucket list|A full tour of the region's seven states
`

export const AIRPORTS: Record<string, string> = {
  DEL: "Delhi", BOM: "Mumbai", BLR: "Bengaluru", CCU: "Kolkata", MAA: "Chennai", HYD: "Hyderabad", PNQ: "Pune", AMD: "Ahmedabad",
  STV: "Surat", JAI: "Jaipur", PAT: "Patna", VNS: "Varanasi", IXD: "Prayagraj", LKO: "Lucknow", IXC: "Chandigarh", COK: "Kochi",
  GOI: "Goa", IDR: "Indore", BHO: "Bhopal", IXR: "Ranchi", BBI: "Bhubaneswar", NAG: "Nagpur", BDQ: "Vadodara", GAU: "Guwahati",
  IXB: "Bagdogra (for Darjeeling and Sikkim)", NJP: "New Jalpaiguri railway station (for Darjeeling and Sikkim)", DIB: "Dibrugarh",
  DMU: "Dimapur", JRH: "Jorhat", IMF: "Imphal", AJL: "Aizawl", IXA: "Agartala", PYG: "Pakyong (Sikkim)",
}

export type Holiday = {
  code: string; city: string; citySlug: string; slug: string; title: string; theme: string; duration: string
  nights: number; days: number; route: string; codes: string[]; segment: string; hook: string; keywords: string[]
}

const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

export const HOLIDAYS: Holiday[] = RAW.trim().split("\n").map(line => {
  const [code, city, title, duration, route, segment, hook] = line.split("|")
  const theme = title.replace(/ (from|in) [A-Za-z ]+$/, "")
  const [nights, days] = duration.match(/\d+/g)!.map(Number)
  const lc = theme.toLowerCase()
  return {
    code, city, citySlug: kebab(city), slug: kebab(title), title, theme, duration, nights, days, route,
    codes: route.match(/\b[A-Z]{3}\b/g) || [], segment, hook,
    keywords: [`${lc} from ${city.toLowerCase()}`, `${lc} package from ${city.toLowerCase()}`, `${city.toLowerCase()} to ${route.split(" → ")[1] ? route.split(" → ").slice(-1)[0].toLowerCase() : "northeast"} tour`],
  }
})

export const CITIES = [...new Set(HOLIDAYS.map(h => h.city))].map(city => ({ city, slug: kebab(city), items: HOLIDAYS.filter(h => h.city === city) }))
export const holidayBySlug = (slug: string) => HOLIDAYS.find(h => h.slug === slug)
