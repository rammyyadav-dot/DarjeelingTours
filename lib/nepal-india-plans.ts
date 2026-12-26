// Commercial priorities, not a verified city wealth or sales ranking.
// Each row: existing locally planned route number | city-specific product title prefix | extra location | bespoke day.
export const INDIA_ORIGINS = [
 ["Surat","Gujarat","STV","Compare through fares from Surat (STV) via Delhi or Mumbai, or a separate surface transfer to Mumbai (BOM); avoid an unprotected tight connection.","Ask for Gujarati vegetarian/Jain meal options, family room combinations and a daylight arrival."],
 ["Ahmedabad","Gujarat","AMD","Compare Ahmedabad (AMD) through-ticket connections via Delhi or Mumbai to Kathmandu; check whether Ahmedabad departure or a separately timed surface transfer is best.","Request a Gujarati-speaking guide if available, Jain meal arrangements and separate pilgrimage transport estimates."],
 ["Mumbai","Maharashtra","BOM","Compare available Mumbai (BOM)–Kathmandu through fares, including nonstop options if operating; keep a return buffer for domestic Nepal flights.","Specify premium hotel tier, work or school dates and whether airport transfer from your Mumbai address is needed."],
 ["Pune","Maharashtra","PNQ","Compare Pune (PNQ) connections with a separately timed road transfer to Mumbai (BOM) for Kathmandu flights; avoid same-day tight road-to-air links.","Ask for private vehicles, Marathi or Hindi guiding if available, and family-friendly meal timings."],
 ["New Delhi","Delhi","DEL","Compare Delhi (DEL)–Kathmandu nonstop or connecting fares on your dates; leave enough time for international terminal and baggage formalities.","Choose a short break, premium private transport or a longer Himalayan itinerary, with a separate quote for origin transfers."],
 ["Bengaluru","Karnataka","BLR","Compare Bengaluru (BLR) schedules to Kathmandu, with a through-ticket connection if needed; price airport transfer separately.","Share tech-work calendar or school holidays, preferred resort tier and dietary or language preferences."],
 ["Hyderabad","Telangana","HYD","Compare Hyderabad (HYD) through fares via a suitable Indian hub; confirm the international leg and baggage allowance before a domestic connection.","Ask for Telugu-speaking assistance if available, vegetarian arrangements and the exact room configuration."],
 ["Chennai","Tamil Nadu","MAA","Compare Chennai (MAA) through-ticket connections to Kathmandu via Delhi or another suitable hub; allow a full arrival day.","Request Tamil-speaking assistance if available and advance confirmation of South Indian vegetarian meals."],
 ["Kolkata","West Bengal","CCU","Compare Kolkata (CCU) air itineraries to Kathmandu and a longer surface itinerary only if separately planned; confirm operating flights on your dates.","Share Bengali or Hindi guiding preferences, Puja holiday dates and a preference for road or air travel within Nepal."],
 ["Vadodara","Gujarat","BDQ","Compare Vadodara (BDQ) connecting fare with the road/rail transfer to Ahmedabad (AMD) or Mumbai (BOM); book a safe buffer for separate tickets.","Request Gujarati/Jain meal checks and comfortable temple transfer arrangements."],
 ["Rajkot","Gujarat","HSR","Compare Rajkot/Hirasar (HSR) flights via a major hub with a separate Ahmedabad transfer; verify airport access and connection times.","Ask about Gujarati-speaking support, vegetarian kitchens and whether elders need shorter sightseeing blocks."],
 ["Gurugram","Haryana","DEL","Plan the road transfer from Gurugram to Delhi (DEL); compare Kathmandu flight timings against Gurgaon traffic and international check-in.","Choose private premium transport, boutique or luxury hotels and a quote including or excluding the NCR airport transfer."],
 ["Noida","Uttar Pradesh","DEL","Plan a pre-booked transfer from Noida to Delhi (DEL), verifying traffic, airport terminal and the exact departure schedule.","Confirm school-holiday dates, group accommodation and room-sharing arrangements."],
 ["Coimbatore","Tamil Nadu","CJB","Compare Coimbatore (CJB) connections via Chennai, Bengaluru or Delhi depending on dates; avoid separate-ticket connections without an overnight buffer.","Ask about Tamil assistance, vegetarian meal choices and walking-friendly or elderly-friendly arrangements."],
 ["Jaipur","Rajasthan","JAI","Compare Jaipur (JAI) through fares via Delhi and the separate road/rail alternative to Delhi airport; account for airport and road timings.","Request heritage accommodation options, Jain or vegetarian meals and private transport when suitable."],
 ["Nagpur","Maharashtra","NAG","Compare Nagpur (NAG) itineraries via Delhi, Mumbai or another appropriate hub; check transfer time and flight availability.","Specify family room needs, vegetarian or Jain food if required, and wildlife activity eligibility."],
 ["Indore","Madhya Pradesh","IDR","Compare Indore (IDR) through-ticket options to Kathmandu via an Indian hub; allow a late-arrival hotel night if required.","Request vegetarian meal planning, group vehicle capacity and written breakdown of taxes and optional experiences."],
 ["Lucknow","Uttar Pradesh","LKO","Compare flights from Lucknow (LKO) via a major hub with a separately tailored road trip through a permitted border crossing; this itinerary starts in Kathmandu.","If interested in overland travel, ask for an independently timed border plan and vehicle permit checks before booking."],
 ["Kochi","Kerala","COK","Compare Kochi (COK) through fares via Delhi, Mumbai or another suitable hub, factoring in airport transfer and baggage allowance.","Request Malayalam or English guiding if available, regional meal preferences and a slower pace where appropriate."],
 ["Visakhapatnam","Andhra Pradesh","VTZ","Compare Visakhapatnam (VTZ) connections via a major Indian hub to Kathmandu; avoid assuming a direct flight or same-day independent connection.","Ask for Telugu or English assistance if available, family accommodation and a written transport breakdown."],
] as const

export const INDIA_PLANS = `Surat
2|Nepal Tour Package|Pokhara|Allow an extra lakeside day for a relaxed Phewa Lake promenade, local handicrafts and a vegetarian lunch agreed in advance
22|Nepal Honeymoon Package|Kathmandu|Choose a private heritage courtyard visit and a relaxed anniversary dinner, with the evening left free for the couple
73|Pashupatinath Muktinath Yatra|Kathmandu|Keep a separate low-altitude recovery day for Budhanilkantha prayers if desired and rest after the Mustang journey
82|Nepal Jain Vegetarian Tour|Kathmandu|Arrange a guided Patan craft visit with advance kitchen checks for Jain dietary needs; keep a flexible meal schedule
69|Chitwan Family Safari Package|Chitwan|Use a dedicated low-key nature interpretation day with an approved naturalist and quiet lodge time for children
Ahmedabad
3|Nepal Tour Package|Chitwan|Add an unhurried Terai day with Tharu cultural interpretation and a naturalist-led riverside walk if permitted
25|Nepal Senior Citizen Holiday|Kathmandu|Reserve a slow sightseeing day for a courtyard stop with seated breaks and a private vehicle rather than steep temple steps
72|Muktinath Yatra Package|Kathmandu|Add a weather contingency day after Jomsom, with optional easy prayer visits only if everyone feels well
81|Manakamana Pokhara Temple Tour|Pokhara|Take a dedicated lakeside spiritual day with optional Tal Barahi visit if safe boats operate and a prearranged vegetarian meal
23|Nepal Luxury Private Tour|Kathmandu|Allow a private guide-led collection of fine metalwork and textile studios, with afternoon leisure at the selected hotel
Mumbai
4|Nepal Tour Package|Kathmandu|Add a flexible cultural evening and a half-day visiting Kirtipur's old settlement with a guide if access is suitable
32|Nepal Luxury Honeymoon Safari|Kathmandu|Reserve a private spa or heritage hotel leisure day for the couple after the nature circuit, subject to confirmed facilities
89|Nepal Everest Mountain Flight Tour|Kathmandu|Keep an additional early-morning weather window for a scenic flight, with a Kathmandu museum alternative if cancelled
76|Lumbini Buddhist Pilgrimage Tour|Lumbini|Add time for silent reflection in the monastic zone and a guided overview of the different architectural traditions
98|Nepal Corporate Incentive Trip|Kathmandu|Plan a team workshop and private cultural dinner at the agreed venue, reserving time for meeting schedules and transfers
Pune
9|Nepal Tour Package|Pokhara|Explore the International Mountain Museum at a leisurely pace and leave afternoon free for cafés or lakeside relaxation
21|Nepal Family Holiday Package|Kathmandu|Add a child-friendly pottery demonstration and quiet free time rather than a second long road journey
71|Pashupatinath Darshan Package|Kathmandu|Book a separate heritage and prayer day around Guhyeshwari access and temple opening times; keep rituals optional
44|Nepal Poon Hill Trek Package|Kathmandu|Reserve an extra post-trek rest day for laundry, a gentle garden walk and travel recovery before flying home
68|Pokhara Chitwan Nature Tour|Pokhara|Add a calm day around Begnas Lake with a guided shore walk where accessible and time to rest
New Delhi
1|Nepal Tour Package|Kathmandu|Add a day in Patan's artisan lanes and the museum if open, with a flexible airport departure buffer
22|Nepal Romantic Holiday|Pokhara|Choose a private lakeside sunrise outing or spa session, followed by a free afternoon with no rushed sightseeing
75|Nepal Janakpur Pilgrimage|Kathmandu|Add time for a guided Pashupatinath precinct interpretation and prayer at an accessible site, observing faith-specific access
90|Everest Helicopter Tour Package|Kathmandu|Keep a dedicated alternate weather day for the licensed aviation operator to assess, with a city heritage substitute if unsafe
36|Everest Base Camp Trek Package|Kathmandu|Add a recovery and insurance logistics day before the international departure, not an extra high-altitude ascent
Bengaluru
6|Nepal Tour Package|Pokhara|Use a full day for lakeside cycling only where safe, or a walking and café alternative with no required adventure activity
26|Nepal Family Adventure Tour|Pokhara|Add a flexible day with a child-friendly museum, simple nature walk and optional local market visit
78|Nepal Buddhist Monastery Tour|Kathmandu|Allow a quiet guided Swayambhunath interpretation from accessible points and respectful discussion of Buddhist art
41|Annapurna Base Camp Trek Package|Kathmandu|Reserve an extra final day for recovery, missed domestic connections and optional souvenir shopping only if well
87|Nepal Paragliding Holiday|Pokhara|Add a weather reserve for a licensed paragliding operator, with a lakeside or mountain museum alternative
Hyderabad
16|Nepal Tour Package|Bandipur|Reserve a slow village morning, guided architecture walk and a locally arranged meal before the next transfer
31|Nepal Family Grand Holiday|Kathmandu|Add a family-choice day split between easier heritage exploration and quiet hotel time, with no mandatory activity
73|Nepal Muktinath Pilgrimage|Kathmandu|Allow a separate rest and puja planning day after high-altitude travel, keeping an alternative if roads or flights are delayed
61|Nepal Chitwan Safari Tour|Chitwan|Add a naturalist-led birdwatching session at a permitted observation point rather than another high-impact safari
45|Mardi Himal Trek Package|Kathmandu|Add a recovery window for mountain road delays and a relaxed local café or museum visit after descent
Chennai
7|Nepal Tour Package|Kathmandu|Reserve a guided Newar heritage interpretation day with a quieter lunch stop and flexible visiting hours
25|Nepal Family Senior Holiday|Pokhara|Add a low-effort lakeside day with short private drives, accessible viewpoints when verified and plenty of rest
80|Nepal Hindu Buddhist Sacred Tour|Kathmandu|Dedicate a day to Boudhanath and a respectful guided comparison of Hindu and Buddhist sacred traditions
77|Lumbini Kapilavastu Pilgrimage|Lumbini|Reserve an extra day to explore the museum and archaeological interpretation with short, flexible walking blocks
48|Nepal Foothills Trek Package|Kathmandu|Keep a final recovery day with a guided easy old-city walk only if the group wants one
Kolkata
13|Nepal Tour Package|Kathmandu|Add a Kathmandu heritage market and tea tasting day after returning from eastern Nepal to avoid a rushed connection
34|Nepal Winter Heritage Holiday|Kathmandu|Spend an extra day at a museum or covered artisan studio as a weather-resilient alternative to early viewpoints
76|Lumbini Pilgrimage Package|Kathmandu|Include a quiet Patan Buddhist art interpretation day with time for personal reflection before departure
64|Nepal Koshi Tappu Birding Tour|Kathmandu|Reserve a photography review and rest day in the capital after the wetland circuit, leaving gear packing time
59|Pikey Peak Trek Package|Kathmandu|Protect the final international connection with an additional road-delay contingency night and equipment check
Vadodara
14|Nepal Tour Package|Kathmandu|Add a flexible market and artisan day after returning from hill resorts, with a quiet evening for older travellers
28|Nepal Boutique Heritage Holiday|Kathmandu|Reserve extra time in a private heritage hotel and arrange an optional local craft demonstration instead of another transfer
72|Muktinath Darshan Tour|Kathmandu|Add a final contingency and temple-rest day after the Jomsom programme with no obligatory walking
82|Nepal Jain Family Holiday|Kathmandu|Use a full flexible day for Patan's arts and a separately verified vegetarian kitchen or packed meal arrangement
70|Nepal Mountain Birdwatching Tour|Kathmandu|Allow time for a guide-led photograph review and gentle nature outing in the valley where conditions permit
Rajkot
8|Nepal Tour Package|Kathmandu|Add an optional private Newari cooking demonstration tailored to the confirmed vegetarian requirements, with market shopping
21|Nepal Family Wildlife Holiday|Chitwan|Add a day for wildlife interpretation, lodge rest and a short village visit where culturally appropriate
81|Manakamana Temple Holiday|Kathmandu|Keep a final easy day for prayer, shopping and a contingency buffer before the return flight
74|Janakpur Ramayana Tour Package|Kathmandu|Reserve a guided presentation of Mithila and Kathmandu religious art, with time to purchase local crafts if desired
47|Ghandruk Village Trek Package|Kathmandu|Add a recovery day with lower-effort cultural sightseeing and flexibility for road delays
Gurugram
19|Nepal Tour Package|Kathmandu|Add a privately paced valley day after confirming step-free facilities and transport, with selected indoor sites if feasible
23|Nepal Premium Heritage Tour|Kathmandu|Include a private curator-style art and architecture session from an available local expert and a free evening
79|Buddhist Sacred Sites Nepal Tour|Kathmandu|Reserve a personal reflection day near a chosen monastery with a respectful local guide, subject to access
33|Nepal Wellness Retreat Package|Kathmandu|Add a day of gentle guided meditation or yoga where suitable and an unstructured rest afternoon
62|Bardia Luxury Wildlife Holiday|Kathmandu|Reserve an extra night after domestic transport for a relaxed meal and travel recovery; no guaranteed sightings
Noida
5|Nepal Tour Package|Kathmandu|Return from the Nagarkot hills to Kathmandu and allow an extra afternoon for easy shopping and a final airport buffer
26|Nepal Kids and Family Holiday|Pokhara|Choose a local craft activity, museum visit or a restful hotel day based on children's ages and energy
71|Kathmandu Temple Pilgrimage|Kathmandu|Add a separate optional morning prayer visit and a short guided art/culture session rather than a rushed multi-temple circuit
86|Nepal Rafting and Safari Tour|Kathmandu|Reserve an additional travel recovery day and optional city outing rather than adding a risky activity
97|Nepal Student Heritage Trip|Kathmandu|Add a group-led reflection and supervised local heritage workshop; arrange venue and safeguarding in advance
Coimbatore
11|Nepal Tour Package|Kathmandu|Reserve a relaxed heritage walking option with a private vehicle between sites and an independently planned vegetarian meal
27|Nepal Couple Lakeside Retreat|Pokhara|Add a quiet lakeside day with a pre-confirmed spa session or private café time, without mandatory activities
75|Nepal Janaki Temple Pilgrimage|Kathmandu|Allow an extra temple-focused day guided around local access rules and a low-effort itinerary for seniors
44|Nepal Ghorepani Trek Package|Kathmandu|Add a buffer day for road and weather disruption, with optional seated cultural interpretation
63|Nepal Two Park Safari Holiday|Kathmandu|Keep a patient recovery day after the long lowland circuit, with a flexible museum or market visit
Jaipur
12|Nepal Tour Package|Kathmandu|Add a guided comparative architecture session in a heritage courtyard and a local metalwork or textiles stop
28|Nepal Royal Heritage Holiday|Kathmandu|Reserve a private guided old-city photography and crafts day, with dinner at the chosen heritage property if available
82|Nepal Jain Cultural Tour|Kathmandu|Add a flexible temple-exterior and artisan trail with dietary restrictions confirmed before booking
85|Nepal Janakpur Festival Tour|Kathmandu|Allow an extra contingency day for shifting festival schedules, with a guided alternative in the valley
93|Nepal Mountain Biking Holiday|Kathmandu|Keep a rest and equipment check day, or an easy cultural walk for travellers who opt out of riding
Nagpur
15|Nepal Tour Package|Kathmandu|Add a quiet guided interpretation of Buddhist art and a relaxed farewell dinner before the flight
24|Nepal Premium Mountain Safari|Chitwan|Plan a quieter lodge day and licensed naturalist-led discussion of habitat and conservation if available
76|Nepal Lumbini Buddhist Tour|Lumbini|Reserve a contemplative day for monasteries and an archaeological interpretation session with minimal transit
66|Nepal Rhino Photography Tour|Chitwan|Add an approved observation session with a naturalist and time for reviewing photographs; never approach wildlife
39|Nepal Everest View Trek Package|Kathmandu|Use an added post-descent rest day before the international flight, with optional lowland sightseeing
Indore
17|Nepal Tour Package|Kathmandu|Add a quiet local history and handicraft day with flexible private vehicle pickups and time for independent meals
31|Nepal Large Family Holiday|Kathmandu|Include an extra open day for different generations to choose garden visits, artisan workshops or rest
73|Muktinath Pashupatinath Tour|Kathmandu|Reserve a lower-altitude rest day with optional prayer arrangements and no further long drives
95|Nepal Vegetarian Culinary Tour|Kathmandu|Arrange a separately confirmed vegetarian cooking session focusing on seasonal produce and dietary preferences
67|Nepal Conservation Nature Tour|Kathmandu|Add a guide-led debrief on village conservation and an independent shopping afternoon, without unverified volunteering claims
Lucknow
10|Nepal Tour Package|Kathmandu|Reserve a final valley cultural day and brief on optional separate road connections back into India, with a flight fallback
25|Nepal Slow Family Holiday|Kathmandu|Plan an extra easy-paced day for garden or museum visits, with private transfers and rest breaks
74|Janakpur Ramayana Pilgrimage|Janakpur|Add a separate guided Mithila art and Ramayana heritage day with time for prayer and local customs
71|Pashupatinath Temple Tour|Kathmandu|Add a final optional accessible prayer outing and planning time for onward road or air travel
51|Nepal Tamang Heritage Trek|Kathmandu|Include a recovery and road-delay buffer before any India return connection, with optional gentle city sightseeing
Kochi
18|Nepal Tour Package|Kathmandu|Add a private morning photography walk in heritage lanes with flexibility for light and weather conditions
27|Nepal Honeymoon Lakeside Tour|Pokhara|Reserve a day for an optional lakeside picnic, gentle spa treatment or private leisure at the selected hotel
78|Nepal Monasteries and Meditation|Kathmandu|Set aside additional time for permitted monastery visits and guided reflection, with no promise of private ceremonies
68|Nepal Lakes and Jungle Escape|Chitwan|Add a quiet naturalist-led activity and lodge day, choosing a safe alternative if weather limits outdoor access
49|Nepal Langtang Trek Package|Kathmandu|Allow an extra recovery and itinerary contingency day after descending, with flexible shopping and rest
Visakhapatnam
20|Nepal Tour Package|Kathmandu|Add a calm farewell day exploring a local history exhibit or artisan studio with sufficient room for travel delays
30|Nepal Friends Adventure Holiday|Pokhara|Reserve an additional group-choice day for a safe guide-led activity or lakeside leisure, subject to individual eligibility
80|Nepal Sacred Heritage Pilgrimage|Kathmandu|Remember personal worship and reflection time, with a private vehicle to selected sites and vegetarian meals on request
70|Nepal Wetlands and Mountain Tour|Kathmandu|Add a low-key photography and nature interpretation day in the valley after returning from the circuit
46|Khopra Danda Trek Package|Kathmandu|Reserve an additional post-trek overnight for rest, equipment packing and unexpected road disruption`
