// 20 priorities: affluent departure cities plus major pilgrimage gateways. No direct-flight claims.
export const KAILASH_ORIGINS = [
 ["Surat","Gujarat","STV","Compare Surat through fares toward Kathmandu or Lucknow with a separately timed Mumbai or Delhi connection; avoid unprotected connections.","Gujarati and Jain meal requests, family room mix and local-language assistance depend on verified suppliers."],
 ["Ahmedabad","Gujarat","AMD","Compare Ahmedabad through fares via major hubs to Kathmandu or Lucknow; obtain all cross-border documents before leaving India.","Request Gujarati support, vegetarian/Jain meals and individual fitness review before confirming."],
 ["Mumbai","Maharashtra","BOM","Compare operating Mumbai–Kathmandu flights or connecting services, and Lucknow connections for Nepalgunj road plans. Verify baggage and transfers.","Specify private or group transport, airport pickup and cancellation protection."],
 ["Pune","Maharashtra","PNQ","Compare Pune through fares to Delhi, Kathmandu or Lucknow, or a separately timed surface transfer to Mumbai; obtain permits first.","Request Marathi/Hindi assistance if available and meal, room and insurance requirements."],
 ["New Delhi","Delhi","DEL","Delhi is a useful international gateway and the official MEA reporting location only if assigned. Compare Kathmandu and Lucknow flights independently.","Check Chinese visa and TAR permit requirements in advance and separate government charges from local support."],
 ["Bengaluru","Karnataka","BLR","Compare Bengaluru through-ticket connections toward Kathmandu or Lucknow; allow a safe first-day buffer after the international check-in.","Share language and dietary requirements, group medical readiness and leave availability."],
 ["Chennai","Tamil Nadu","MAA","Compare Chennai via Delhi or another operating hub for Kathmandu or Lucknow. Keep transfer dates flexible until permits are confirmed.","Request Tamil assistance and South Indian vegetarian meals where available; note high-region meal limitations."],
 ["Hyderabad","Telangana","HYD","Compare Hyderabad flight and rail connections to an appropriate gateway such as Lucknow or Delhi, or onward air to Kathmandu.","Request Telugu support, vegetarian meal options and individual mobility/medical eligibility."],
 ["Kolkata","West Bengal","CCU","Compare Kolkata–Kathmandu through-ticket fares or a Lucknow connection; for Nathu La, use only the government-assigned reporting point.","Specify Bengali/Hindi guiding preferences, dates and alternate low-altitude plans."],
 ["Vadodara","Gujarat","BDQ","Compare Vadodara connections and safe separate road/rail transit to Ahmedabad for Kathmandu or Lucknow flights.","Ask for Gujarati/Jain food checks and suitable room arrangements for elders."],
 ["Rajkot","Gujarat","HSR","Compare Rajkot/Hirasar connections via major hubs or a safely timed transfer to Ahmedabad; verify onward Kathmandu or Lucknow arrangements.","Request vegetarian meals and private vehicle comfort on lower-altitude portions; no guarantee in remote areas."],
 ["Gurugram","Haryana","DEL","Plan the separate Gurugram–Delhi airport journey with check-in and traffic buffer; government reporting location is determined by MEA.","Review travel-insurance cover and itemised price before a non-refundable booking."],
 ["Lucknow","Uttar Pradesh","LKO","For Nepalgunj products, compare a separately confirmed surface transfer via Rupaidiha and allow border formalities; for Kathmandu products compare connecting flights.","Never leave India for Tibet pilgrimage until required Chinese documents are approved."],
 ["Gorakhpur","Uttar Pradesh","GOP / railway","Compare onward rail/road or air to Lucknow and Nepalgunj or a separately planned Nepal route via an authorized crossing. Do not assume an open Tibet road border.","Request a complete gateway transfer and border handover plan; valid Nepal entry does not permit Tibet entry."],
 ["Coimbatore","Tamil Nadu","CJB","Compare Coimbatore through fares via Chennai, Bengaluru or Delhi toward Kathmandu or Lucknow; leave generous transit buffers.","Request Tamil assistance, vegetarian kitchen arrangements and rest-stage needs."],
 ["Nagpur","Maharashtra","NAG","Compare Nagpur connecting flights toward Delhi, Kathmandu or Lucknow and verify final ticket protection before travel.","Specify group composition, meal choices and evacuation insurance."],
 ["Jaipur","Rajasthan","JAI","Compare Jaipur through fares via Delhi or a safely timed surface transfer to Delhi airport, with onward travel quoted separately.","Request Jain/vegetarian arrangements and clear supplier cancellation conditions."],
 ["Indore","Madhya Pradesh","IDR","Compare Indore connections via Delhi or suitable hubs toward Kathmandu or Lucknow; confirm air or rail reporting times.","Ask for clear INR cost breakdown and no non-refundable booking before necessary permissions."],
 ["Kochi","Kerala","COK","Compare Kochi air connections via major hubs to Kathmandu or Lucknow and protect separate tickets with additional time.","Request Malayalam or English assistance, dietary requirements and individually appropriate trip selection."],
 ["Varanasi","Uttar Pradesh","VNS","Compare Varanasi rail or air travel toward Lucknow, or separate official border connections into Nepal if legal and confirmed.","Plan separate Shiva temple experiences, flexible rest and return timing."],
] as const

// base number | city-specific product name prefix | additional useful low-altitude planning action
export const KAILASH_INDIA_PLANS=`Surat
1|Kailash Mansarovar Yatra|Confirm through-ticket itinerary, exact supplier credentials and Gujarat-side connection before any departure
5|Kailash Lake Darshan by Helicopter Route|Confirm the no-kora option, individual fitness and Gujarati meal preferences for all members
68|Kailash Aerial Darshan|Compare independently priced Lucknow arrival, charter and cancellation terms for a shorter view-only option
81|MEA Lipulekh Yatra Planning Support|Check 2027 official reporting rules and Surat to Delhi transport after official selection only
91|Adi Kailash Om Parvat Alternative|Check domestic border permits and Gujarat origin connection without presenting it as a Tibet yatra
Ahmedabad
2|Kailash Mansarovar Yatra|Compare Delhi and Kathmandu route connection options, with all nationality-specific permits confirmed before leaving Ahmedabad
6|Mansarovar Lake Darshan|Arrange vegetarian/Jain meal request verification and confirm lake-only medical readiness separately
72|Kailash Aerial Darshan by Flight|Discuss confirmed Nepalgunj charter dates, dietary request and unused-flight refund arrangements
49|Kailash Overland Route Watch|Keep the historic Kathmandu–Kerung road itinerary on hold until reopening; price a separate Nepal-only option instead
92|Adi Kailash Kumaon Alternative|Review Ahmedabad-to-Kathgodam connection and approved Indian border-region itinerary
Mumbai
17|Kailash Mansarovar Yatra|Compare Mumbai–Lucknow and Mumbai–Kathmandu routing and independent road logistics, subject to entry permissions
13|Kailash Lake Darshan via Nepalgunj|Review high-altitude medical fitness and a supported opt-out plan, with private transfer requirements itemised
63|Kailash Aerial Darshan Private Group|Compare actual charter inventory and group transfer costs with a weather cancellation contingency
37|Kailash Yatra via Kathmandu and Lhasa|Confirm the New Delhi-issued China visa rule for Indian passport holders and authorized Tibet itinerary before Mumbai departure
85|MEA Lipulekh Delhi Support|Plan Mumbai–Delhi reporting and hotel logistics only after MEA confirms selection
Pune
3|Kailash Mansarovar Yatra|Compare Pune connections and timing to Kathmandu with separately quoted arrival transfer and permit approval deadline
8|Mansarovar Lake and Temple Darshan|Confirm food preferences and lower-altitude Nepal temple access before considering high-altitude lake travel
69|Kailash Aerial Darshan|Reserve Pune-to-Lucknow flight flexibility and compare guided heritage fallback time
50|Kailash Kerung Road Route Watch|Compare verified future route access with current alternatives; do not send pilgrims toward Rasuwagadhi
96|Haridwar Rishikesh Pilgrimage Alternative|Offer separately quoted Pune-to-Haridwar low-altitude temple transport without implying Kailash darshan
New Delhi
9|Kailash Mansarovar Yatra|Compare verified Delhi-to-Nepalgunj connections and licensed transport handover without presuming space
21|Kailash Mansarovar Lake Darshan|Compare Lucknow border route option with a staged acclimatisation budget and no-kora participation
61|Kailash Aerial Darshan|Confirm Delhi-to-Nepalgunj gateway via Lucknow or Kathmandu, charter privileges and weather alternative
86|MEA Nathu La Yatra Planning Support|Check official MEA selection, authorized reporting dates and individual medical requirements; no application or seat sales
94|Adi Kailash Slow Pilgrimage Alternative|Arrange a separate Kathgodam connection and qualified operator planning after domestic permit review
Bengaluru
4|Kailash Mansarovar Yatra|Review potentially long transit from Bengaluru and protect connection windows before Tibet travel
31|Mansarovar Lake Darshan via Lhasa|Check citizenship-specific Tibet permit availability and whether a safe staged Lhasa approach can be arranged
75|Kailash Aerial Darshan from Kathmandu|Compare Bengaluru-to-Kathmandu fares and onward domestic transfer only after a licensed charter is approved
51|Kailash Overland Permits Planning|Keep the road option unavailable unless the current border reopens to the correct passport holders
87|MEA Nathu La Logistics Guidance|Plan Bengaluru connections to an officially assigned reporting point only after MEA selection
Chennai
10|Kailash Mansarovar Yatra|Review Chennai connections to Nepalgunj and the required documents with the authorised operator
14|Mansarovar Lake and Bageshwari|Verify Tamil assistance where available and vegetarian meal limits at remote lodgings
76|Kailash Aerial Darshan and Pashupatinath|Compare a Nepal-only temple plan plus viewing charter conditional on weather and permissions
38|Kailash Nepal Tibet Heritage Yatra|Arrange a lower-altitude Kathmandu heritage day and confirm China/Tibet documentation before travel
97|Haridwar Shiva Pilgrimage Alternative|Provide a separate Chennai origin temple break at lower elevation rather than promise Tibet access
Hyderabad
11|Kailash Mansarovar Yatra|Compare Hyderabad to Kathmandu or Lucknow gateway connections with an operator document deadline
16|Kailash Lake Darshan Group Enquiry|Prepare a separate group no-kora plan and verify Telugu guide assistance availability
70|Kailash Aerial Darshan Family Enquiry|Check household group airline eligibility, transfer requirements and actual licensed charter dates
39|Kailash Tibetan Buddhist Pilgrimage|Verify India passport visa or alternate citizenship rules before considering the Nepal–Lhasa option
83|MEA Lipulekh Logistics Guidance|Explain official reporting logistics and separately quoted domestic transport without claiming a government slot
Kolkata
12|Kailash Mansarovar Yatra|Compare Kolkata through flight options and verify actual Nepal-side gateway handover before travel
15|Kailash Mansarovar Lake Darshan|Retain a flexible recovery buffer after Tibet stages and before any booked Kolkata onward connection
77|Kailash Aerial Darshan Buddhist Heritage|Plan a separate Kathmandu sacred-site extension and confirm an approved charter rather than promise a view
87|MEA Nathu La Yatra Planning Support|Check the assigned MEA gateway in Gangtok or Delhi and compare Kolkata–Bagdogra or NJP transport only after selection
95|Adi Kailash Kumaon Heritage Alternative|Arrange separate Indian transport to Kathgodam and verify citizenship eligibility for domestic border areas
Vadodara
18|Kailash Mansarovar Yatra|Compare Vadodara to Lucknow transport and separate Nepalgunj border-transfer timings
23|Kailash Lake Darshan Vegetarian Group|Check Jain/vegetarian meal constraints before any quotation or payment
65|Kailash Aerial Darshan for Older Pilgrims|Verify individual flight suitability and request seated breaks and airport assistance if supported
52|Kailash Overland Group Route Watch|Provide route-reopening monitoring and alternate Nepal-only heritage plan without creating a confirmed trip
82|MEA Lipulekh Delhi Arrival Support|Confirm official dates first and independently arrange Vadodara to Delhi connections
Rajkot
19|Kailash Mansarovar Yatra|Review Rajkot or Ahmedabad transit options toward Lucknow with extra connection time
24|Mansarovar Lake Darshan Rest Plan|Keep an India gateway recovery night and request actual vegetarian food options in high-altitude lodgings
62|Kailash Aerial Darshan Bageshwari Visit|Confirm the Nepalgunj viewing charter and a guided Bageshwari Temple option independently
55|Mansarovar Overland Route Watch|Mark road closure clearly and offer an authorized route consultation rather than reserve a seat
93|Adi Kailash Private Pilgrimage Alternative|Separate Rajkot-to-Kathgodam gate travel and authorised Indian high-altitude domestic route
Gurugram
20|Kailash Mansarovar Yatra|Arrange a separate Gurugram–Delhi airport transfer and compare Kathmandu or Lucknow gateway choices
33|Kailash Lake Private Tibet Enquiry|Discuss accepted passport and permit arrangements, a safe lake-only plan and cost components
79|Kailash Aerial Darshan Premium Enquiry|Compare premium lower-altitude property options, private transport and available charter terms
40|Kailash Guided Kora and Kathmandu Temples|Include a conservative travel buffer and licensed local partner check before committing to Nepal–Lhasa flights
89|MEA Nathu La Accommodation Planning|Confirm assigned official reporting city and dates before taking any hotel or transfer reservation
Lucknow
17|Kailash Mansarovar Yatra|Compare authorized Nepalgunj border pickup options and safe reporting times, subject to Chinese permit approval
22|Kailash Lake Darshan via Nepalgunj|Confirm the no-kora arrangement and staged altitude plan with licensed operator before crossing to Nepal
71|Kailash Aerial Darshan Road Transfer|Confirm Rupaidiha border documentation, group charter status and a delay buffer
73|Kailash Aerial Darshan Weather Buffer|Hold a separate extra Nepalgunj night as needed; no charter dates or view guaranteed
81|Official Lipulekh Yatra Delhi Planning|Discuss Lucknow-to-Delhi reporting only after a confirmed official MEA selection
Gorakhpur
1|Kailash Mansarovar Yatra|Compare travel to Kathmandu or Lucknow via an authorized route and reconfirm every travel permit before departing India
21|Kailash Lake Darshan via Hilsa|Separate Gorakhpur-to-Nepalgunj transport and the staged high-altitude land programme
74|Kailash Aerial Darshan|Compare onward rail to Lucknow and road to Nepalgunj with the licensed flight provider, weather and return terms
56|Kailash Kerung Road Route Watch|Explain why Nepal entry is not equivalent to Tibet access and do not travel toward the closed corridor
99|Pashupatinath Pilgrimage Alternative|Offer a distinct Nepal-only temple itinerary from the India gateway with no Tibet crossing
Coimbatore
25|Kailash Mansarovar Yatra|Review Coimbatore transit and Indian passport permission for Lhasa; choose this concept only after the authorized agency confirms eligibility
43|Mansarovar Lake Darshan via Lhasa|Compare lake-only high-altitude route feasibility and confirmed medical, documentation and language support
78|Kailash Aerial Darshan Cultural Break|Compare a Kathmandu temple fallback and protected transfer schedules before considering charter availability
53|Kailash Road Yatra Planning and Nepal Heritage|Offer a separately priced Kathmandu cultural route and hold any border travel pending official access
98|Haridwar Rishikesh Reflection Alternative|Plan a separate lower-altitude devotional journey with Coimbatore connections, no Tibet travel
Nagpur
26|Kailash Mansarovar Yatra|Review Nagpur connections and licensed Tibet partner eligibility for a Lhasa-based itinerary; no passport guarantee
44|Kailash Lake and Pashupatinath|Check local temple access and separate Kathmandu stay without shortening the acclimatisation programme
67|Kailash Aerial Darshan Prayer Group|Confirm potential group charter, guided local prayer and flexible lower-altitude hotel options
54|Kailash Overland Disruption Advisory|Compare actual border access with safety notices; no booking request for the closed route
84|MEA Lipulekh Companion Logistics|Independently quote family companion accommodation and transport, not an official pilgrimage ticket
Jaipur
27|Kailash Mansarovar Yatra|Discuss Jaipur to Delhi airport connection and verify China/Tibet permission before any Lhasa itinerary
45|Mansarovar Lake and Boudhanath|Check religious site access and reserve medically appropriate high-altitude stages separately
64|Kailash Aerial Darshan Flexible Return|Protect Jaipur return connections with a Nepalgunj or Lucknow buffer if charter operates
57|Mansarovar Overland Group Planning|Review written cost, access and cancellation conditions for a future road-route alternative
91|Adi Kailash Om Parvat Alternative|Compare Jaipur to Kathgodam logistics, India permit eligibility and safe staged Jolingkong visit
Indore
28|Kailash Mansarovar Yatra|Compare Indore via Delhi or major gateways and verify licensed operator, transit and insurance documentation
46|Mansarovar Lake and Kathmandu Culture|Request vegetarian meals and a separate Kathmandu heritage day before any cross-border departure
66|Kailash Mountain Viewing Flight|Confirm charter legality, weather contingency and genuine Nepal-side viewing only, not a landing at Kailash
58|Kailash Overland and Temple Planning|Keep the historic road route on hold and compare independent Kathmandu prayer alternatives
88|MEA Nathu La Reporting Logistics|Verify official selection and reporting notice before any domestic transport or hotel arrangements
Kochi
29|Kailash Mansarovar Yatra|Compare Kochi international connections only if passport-specific China/Tibet entry is approved and a medically staged route is available
47|Kailash Lake Family Devotional Enquiry|Request separately confirmed Malayalam or English support and a no-kora option for fit eligible adults
80|Kailash Aerial Darshan Nepal Retreat|Compare Kathmandu transit nights and authorized charter terms with a guided Nepal-only alternative
59|Kailash Road Route Recovery Planning|Discuss safe route alternatives instead of promising a reopened Kerung passage
100|Kathmandu Buddhist Sacred Sites Alternative|Arrange a distinctly Nepal-only pilgrimage with Kochi connection and approved guide arrangements
Varanasi
30|Kailash Mansarovar Yatra|Check Varanasi-to-Lucknow or other gateway travel and the separately authorized Tibetan staged itinerary
48|Mansarovar Lake Reflection Enquiry|Compare a lower-altitude spiritual visit with high-altitude lake-only plans for medically eligible adults
68|Kailash Aerial Darshan|Compare Varanasi–Lucknow transfer and a separately confirmed Nepalgunj charter without claiming a physical yatra
60|Kailash Overland Passport Planning|Verify border status and passport-specific rules; do not book an unavailable road journey
90|MEA Nathu La Post Journey Planning|Consider a separately priced Darjeeling recovery trip only after official return dates and medical suitability are confirmed`
