#!/usr/bin/env python3
"""Generates lib/seo-pages-data.ts (landing pages from seo/keyword-plan.csv). No prices: quotes are written, on WhatsApp."""
import csv, json, re, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
plan = {r[1]: r for r in list(csv.reader(open(root/'seo/keyword-plan.csv')))[1:]}
ARRIVE = "Arrive at Bagdogra (IXB) or New Jalpaiguri (NJP) and transfer to Darjeeling, about three to four hours by road."
LEAVE = "Transfer to Bagdogra or New Jalpaiguri for your onward journey. Allow extra time on hill roads."
GH = ["Option", "Length or split", "Suits"]
PAGES = []

def title_of(kw):
    return plan[kw][7]
def add(kw, h1, label, lede, desc, glance, days, tips, faqs, cluster, glanceHead=None, daysTitle="Sample day plan", includes=None, includesTitle="What a quote usually covers", tipsTitle="Check before you book", tags=None, ask=None):
    r = plan[kw]
    slug = r[6].lstrip('/')
    PAGES.append(dict(
        slug=slug, h1=h1, label=label, lede=lede,
        title=r[7], description=desc, tags=tags or [kw, h1, "Darjeeling Tours"],
        glanceHead=glanceHead or GH, glance=glance,
        daysTitle=daysTitle, days=days,
        includesTitle=includesTitle,
        includes=includes or ["Stays on the night split you choose", "Private vehicle and driver for transfers and sightseeing", "Breakfast, with other meals if you ask", "A sightseeing list agreed in advance", "Permits where an outing needs one"],
        tipsTitle=tipsTitle, tips=tips, faqs=faqs,
        wa=ask or f"Hello Darjeeling Tours, I’d like a quote for: {h1}. Dates: ... Travellers: ...",
        cluster=cluster))

# ---------------- Core ----------------
add("darjeeling tour package price", "Darjeeling tour package price: what decides the cost", "How a quote is built",
 "We do not publish a fixed price, because the same route costs different amounts in different weeks. Here is what moves a Darjeeling quote, so you can compare like with like.",
 "What changes the price of a Darjeeling tour package: season, hotel level, vehicle, route and group size. Compare quotes properly, then ask for a written one.",
 [["Season", "Peak months cost more", "Dates in May, June, October and late December"], ["Hotel level", "Homestay to heritage", "Mountain-view rooms and tea estates cost more"], ["Vehicle", "Hatchback to SUV", "Group size and road conditions decide the car"], ["Route", "Number of bases", "More hotels and transfers mean a higher total"]],
 ["Step 1: Decide your dates, travellers and starting city.", "Step 2: Pick a route length. Four to five nights covers Darjeeling comfortably.", "Step 3: Choose a stay style: simple hotel, mountain-view hotel or tea-estate bungalow.", "Step 4: Ask what the quote includes: transfers, meals, entry fees, toy train ticket, permits.", "Step 5: Compare written quotes line by line before you pay a deposit."],
 ["Compare the same dates and the same room type across quotes.", "Ask whether sightseeing is in a private car or a shared one.", "Check what is excluded: flights, lunch and dinner, camera fees, tips.", "Be careful with a quote far below the others. Something is usually left out."],
 [["Why don't you list one price?", "Hotels, vehicles and dates change the total. A written quote for your dates is more useful than a headline number."], ["What is usually included?", "Stays, a private car with driver, breakfast and an agreed sightseeing list. Each quote states its own inclusions."], ["When is Darjeeling most expensive?", "School holidays, October festival weeks and the end of December usually cost the most. Quiet weekdays and the monsoon cost less."], ["Does the price include flights?", "Usually it starts at Bagdogra or New Jalpaiguri. Tell us if you want the journey from your city included."], ["Is a deposit needed?", "Terms differ by season and hotel. We state them in the written quote before you confirm."]],
 "Core", daysTitle="How to compare quotes", includesTitle="What to ask a quote to list", tipsTitle="Quote red flags", includes=["Nights in each hotel and room type", "Vehicle type and whether it stays with you all days", "Meals included each day", "Entry fees, toy train ticket and permits", "Cancellation and change terms in writing"])
add("darjeeling tours and travels", "Darjeeling tours and travels: a local team", "Local planning team",
 "Darjeeling Tours plans trips across Darjeeling, Sikkim and Northeast India. Here is how a local team works, and what you can expect from the first message to the drive back to the airport.",
 "Meet Darjeeling Tours: a Darjeeling-based travel team planning hill-station, Sikkim and Northeast trips with private vehicles and written quotes.",
 [["Planning", "Itinerary within one working day", "Anyone who wants a clear plan first"], ["On the ground", "Local drivers and hotel contacts", "Travellers new to hill roads"], ["Beyond Darjeeling", "Sikkim, Dooars and Northeast", "Combined routes"], ["Trade", "Ground handling for agents", "Travel companies and groups"]],
 ["Day 0: You message us your dates, starting city and group.", "Day 1: We reply with a draft itinerary and a written quote.", "Before travel: We confirm stays, vehicle and permits, and share driver details.", "On trip: A named contact is reachable on WhatsApp and phone.", "After: Tell us what worked and what didn't. We use it."],
 ["Ask for the driver's name and number before you land.", "Ask who to call if a landslide closes a road.", "Keep ID copies ready for hotels and permits."],
 [["Where are you based?", "Our team works in Darjeeling and Northeast India. Contact details are on the contact page."], ["Do you only do Darjeeling?", "No. We also plan Sikkim, Assam, Meghalaya, Tawang and other Northeast routes."], ["Can agents work with you?", "Yes. See our DMC page for ground handling and group travel."], ["How do I book?", "Message us on WhatsApp, agree the quote in writing, then confirm. Nothing is booked online."], ["Do you arrange permits?", "Yes, where an area needs one. We tell you what documents are required."]],
 "Core", daysTitle="How working with us goes", tipsTitle="Good questions for any operator", includesTitle="What we handle")
add("darjeeling holiday packages", "Darjeeling holiday packages", "Hill-station holidays",
 "A Darjeeling holiday usually means tea gardens, the toy train, sunrise at Tiger Hill and long mountain views. These are the holiday formats we plan most, with sample lengths.",
 "Darjeeling holiday packages by length and style: short breaks, week-long hill holidays and combinations with Gangtok or Kalimpong. Get a written quote.",
 [["Short break", "2N to 3N", "Weekend and long-weekend trips"], ["Classic holiday", "4N to 5N", "First visit, couples, families"], ["Hill-station week", "6N to 7N", "Darjeeling plus Kalimpong or Gangtok"], ["Slow stay", "5N+ in one place", "Tea estates and walking"]],
 [ARRIVE, "Sunrise at Tiger Hill, Ghum Monastery and Batasia Loop.", "Toy train ride when tickets are available, then Himalayan Mountaineering Institute and the zoo.", "Tea estate visit and a free afternoon on the Mall.", "Optional day trip to Mirik or a tea tasting, then a relaxed evening.", LEAVE],
 ["Book a mountain-view room if the view matters to you.", "Keep the toy train and Tiger Hill on different days.", "Mist can hide the view, so keep one flexible day."],
 [["How long should a Darjeeling holiday be?", "Four to five nights suits most first visits. Add a night or two for Kalimpong, Mirik or Gangtok."], ["Is Darjeeling good for families?", "Yes, with short drive days and mountain-view rooms. Steep lanes can tire small children and older relatives."], ["What is the best season?", "March to May and October to November are usually clearest."], ["Can I combine Darjeeling with Sikkim?", "Yes. Darjeeling and Gangtok is a popular six-day route."], ["Is it a fixed package?", "No. Each is tailored to your dates, group and pace."]],
 "Core")
add("darjeeling tour package with price", "Darjeeling package with price: how quotes work", "Understanding quotes",
 "People search for a Darjeeling package with price because they want to compare. A useful comparison needs the same dates, hotel category and inclusions. Here is how to do that.",
 "How Darjeeling package quotes work, what to compare line by line and what to ask before you pay. Written quotes on WhatsApp, no hidden extras.",
 [["Dates", "Exact travel dates", "Seasonal difference is large"], ["Stay", "Room category, nights, location", "View rooms cost more"], ["Transport", "Private car, shared car, or none", "Biggest swing factor"], ["Extras", "Meals, entry fees, permits", "Often excluded from headline prices"]],
 ["Fix dates, group size and starting point.", "Request quotes in the same format from two or three operators.", "Put them in a table: nights, hotel, car, meals, entry fees, permits.", "Ask about anything left blank. A blank usually means not included.", "Choose on value and clarity, not the lowest headline."],
 ["A very low headline figure may exclude the vehicle, the toy train or sightseeing.", "Ask whether taxes and parking are included.", "Keep every agreement in writing."],
 [["Do you show a price on this page?", "No. We quote each trip in writing because dates and stays change the total."], ["How fast will I get a quote?", "Usually within one working day of your message."], ["Can I get a quote for several options?", "Yes. Ask for two budgets or two routes and we'll lay them side by side."], ["What if I want the cheapest version?", "Tell us your ceiling. We'll show what you can and cannot have within it."], ["Are taxes included?", "Each quote states whether taxes are included."]],
 "Core", daysTitle="How to compare Darjeeling quotes", includesTitle="Lines every quote should show", tipsTitle="Avoid these quote traps", includes=["Number of nights and the hotel for each night", "Car type, days and any extra-hour charges", "Meals plan", "Entry fees and toy train ticket", "Taxes, permits and cancellation terms"])
add("darjeeling tourism packages", "Darjeeling tourism packages", "Hill-station tourism",
 "Darjeeling tourism spans tea estates, heritage railways, monasteries and Himalayan views. These are the main kinds of package people ask for, with what each is best for.",
 "Darjeeling tourism packages explained: sightseeing, heritage, tea, wellness and adventure options with sample plans. Ask for a written quote.",
 [["Sightseeing", "3N to 5N", "First visits"], ["Heritage and tea", "3N to 4N", "Slow travellers, couples"], ["Adventure", "4N to 6N", "Sandakphu, cycling and rafting add-ons"], ["Wellness", "4N+", "Quiet estates and spa stays"]],
 [ARRIVE, "Sunrise, monastery and railway loop in the morning; tea estate in the afternoon.", "Zoo and mountaineering museum, then free time on the Mall.", "Optional trek, cycling or tea tasting day.", LEAVE],
 ["Pick one main theme per trip, not five.", "Check seasons for trekking and rafting.", "Ask which entry fees are included."],
 [["What kind of tourism is Darjeeling known for?", "Tea, the toy train, Himalayan views and monasteries."], ["Is it good for adventure?", "Yes: Sandakphu treks, cycling and Teesta rafting from nearby."], ["Is there wellness tourism?", "Some estates and boutique stays offer spa and quiet retreats."], ["How crowded is it?", "May, October and late December are busiest."], ["Can I mix themes?", "Yes, with enough nights."]],
 "Core")

# ---------------- Duration ----------------
add("darjeeling 3 nights 4 days package", "Darjeeling 3 nights 4 days package", "3N / 4D",
 "Three nights is the minimum for Darjeeling without rushing. The first and last days are mostly travel, so two full days remain for sightseeing.",
 "Darjeeling 3 nights 4 days package: day plan, night splits and what to check. A compact trip that still covers sunrise, monastery, tea and the toy train.",
 [["Darjeeling only", "3N Darjeeling", "Short breaks, first visits"], ["Darjeeling and Mirik", "2N + 1N", "Lake walk with tea gardens"], ["Darjeeling and Kalimpong", "2N + 1N", "Quieter hills"]],
 [f"Day 1: {ARRIVE} Evening on the Mall.", "Day 2: Tiger Hill sunrise, Ghum Monastery, Batasia Loop, Peace Pagoda and the toy train when tickets are available.", "Day 3: Himalayan Mountaineering Institute, zoo and a tea estate.", "Day 4: " + LEAVE],
 ["Book the toy train and Tiger Hill early.", "A late-evening arrival can cost you day 1.", "Keep one buffer, especially in monsoon."],
 [["Is 3 nights enough for Darjeeling?", "Enough for the main sights, with little slack."], ["Can I add Kalimpong?", "Yes, with 2N and 1N, but days get shorter."], ["Which month is best?", "March to May and October to November."], ["Is the toy train included?", "We include it when you ask; tickets vary by date."], ["Do you start from the airport?", "Pickup is at Bagdogra or New Jalpaiguri."]],
 "Duration", daysTitle="Day plan: 3N/4D")
add("darjeeling 5 nights 6 days package", "Darjeeling 5 nights 6 days package", "5N / 6D",
 "Five nights lets you cover Darjeeling at an easy pace and add a night in Kalimpong, Mirik or Gangtok, or keep a slow stay in one place.",
 "Darjeeling 5 nights 6 days package options: Darjeeling only, plus Kalimpong, plus Gangtok or plus Mirik. Day plans and a written quote.",
 [["Darjeeling only", "5N Darjeeling", "Slow pace, families"], ["With Kalimpong", "3N + 2N", "Nurseries and monasteries"], ["With Gangtok", "3N + 2N", "Two hill capitals"], ["With Mirik", "4N + 1N", "Lake and tea"]],
 [f"Day 1: {ARRIVE}", "Day 2: Tiger Hill sunrise, Ghum, Batasia Loop.", "Day 3: Toy train, zoo, mountaineering institute, tea estate.", "Day 4: Free day or day trip to Mirik or Lamahatta.", "Day 5: Optional tea tasting and Mall time, or travel to the second base.", "Day 6: " + LEAVE],
 ["Use the free day for weather buffer.", "Ask for hotels near the centre if you will walk.", "Pack warm layers year-round for early mornings."],
 [["Is 5N/6D good for a family?", "Yes, with relaxed days and a free day built in."], ["Can I include Gangtok?", "Yes, with a 3N/2N split."], ["Is it good for couples?", "Yes. Choose a mountain-view room."], ["Which season suits?", "Spring and autumn are clearest."], ["Are meals included?", "Breakfast usually; others on request."]],
 "Duration", daysTitle="Day plan: Darjeeling only, 5N/6D")
add("darjeeling 6 nights 7 days package", "Darjeeling 6 nights 7 days package", "6N / 7D",
 "Six nights is where Darjeeling becomes a proper hill holiday: sightseeing, a day trip and time to stay put.",
 "Darjeeling 6 nights 7 days package: Darjeeling with Kalimpong and Gangtok, or a slow stay with day trips. Day plans and a written quote.",
 [["Darjeeling only", "6N Darjeeling", "Slow stays, writers, families"], ["Darjeeling, Kalimpong", "4N + 2N", "Two quiet hill towns"], ["Darjeeling, Gangtok", "3N + 3N", "Sikkim capital"], ["Darjeeling, Gangtok, Pelling", "2N + 2N + 2N", "Three bases"]],
 [f"Day 1: {ARRIVE}", "Day 2: Sunrise, Ghum and Batasia.", "Day 3: Zoo, mountaineering museum and a tea estate.", "Day 4: Toy train and Mall time.", "Day 5: Day trip to Mirik, or transfer to the next base.", "Day 6: Free day or a second sightseeing day.", "Day 7: " + LEAVE],
 ["More nights in fewer places usually beats many hotels.", "Check whether Sikkim legs need permits.", "Add a buffer day before a flight."],
 [["Is 6N/7D too long for Darjeeling?", "Only if you keep one base and see everything. Add a day trip or a second town."], ["Can I add Pelling?", "Yes, though road time is long."], ["Is Sandakphu possible?", "That needs its own multi-day plan."], ["Best for?", "Families, slow travellers and photographers."], ["Do you plan it from my city?", "Yes. Tell us where you start."]],
 "Duration", daysTitle="Day plan: Darjeeling only, 6N/7D")
add("darjeeling 2 day tour", "Darjeeling 2 day tour", "2-day plan",
 "Two days only works if you arrive early and leave late. This plan puts sunrise, the toy train and the main sights into one tight weekend.",
 "Darjeeling 2 day tour plan: sunrise at Tiger Hill, Ghum, Batasia Loop, toy train and zoo, with timings and what to skip. Quote on WhatsApp.",
 [["Day 1", "Arrive early, local sights", "Afternoon and evening"], ["Day 2", "Sunrise and Ghum", "Morning"], ["Skip", "Mirik, Lamahatta", "Need more time"]],
 ["Day 1: Early arrival from Bagdogra, check in, Mall and Chowrasta, tea estate or zoo.", "Day 2: Tiger Hill sunrise, Ghum Monastery, Batasia Loop, toy train if available, then depart."],
 ["Arrive in the morning, not at night.", "Sunrise costs you the evening before: sleep early.", "Check train departures and weather before booking."],
 [["Is 2 days enough?", "Only for highlights. Three nights is more comfortable."], ["Can I do it from Siliguri?", "Yes. Bagdogra to Darjeeling takes three to four hours."], ["Is the toy train included?", "If tickets are available."], ["What if it rains?", "Sunrise may be skipped. Stay flexible."], ["Is it good for families?", "A tight plan for small children."]],
 "Duration", daysTitle="Day plan: 2 days")
add("darjeeling one day sightseeing tour", "Darjeeling 1 day sightseeing tour", "1-day plan",
 "If you are already in Darjeeling or at Mirik or Kalimpong, a one-day sightseeing loop covers the main spots with a private car.",
 "Darjeeling one day sightseeing tour: route order, timings and what fits in a single day. Private car with a driver, quote on WhatsApp.",
 [["Early", "Tiger Hill, Ghum, Batasia", "Start before dawn"], ["Midday", "Zoo, mountaineering institute", "Walkable"], ["Afternoon", "Tea estate and Mall", "Relaxed"]],
 ["04:00 to 05:00: pickup for Tiger Hill; sunrise.", "Then Ghum Monastery and Batasia Loop.", "Breakfast in town, then zoo and mountaineering institute.", "Afternoon: tea estate, Peace Pagoda and Mall."],
 ["Ask the driver to confirm opening hours.", "Wear layers: dawn is cold.", "Entry fees are usually paid on the spot."],
 [["How long is the loop?", "A full day with an early start."], ["Is a shared car possible?", "Sometimes; we quote private cars."], ["Can we visit Mirik?", "Only with extra time."], ["Is lunch included?", "On request."], ["What if the sky is cloudy?", "Reorder stops; ask the driver."]],
 "Duration", daysTitle="One-day route")
add("darjeeling weekend trip", "Darjeeling weekend trip", "Weekend plan",
 "A weekend means two nights if you can start Friday evening. Travel eats time, so plan for one sunrise, one tea estate and one long meal.",
 "Darjeeling weekend trip plan: travel options, a two-night route and what to skip. Pick the right arrival time and get a written quote.",
 [["Friday night", "Overnight travel", "Maximise Saturday"], ["Saturday", "Sunrise, Ghum, tea", "Full day"], ["Sunday", "Toy train, Mall, depart", "Half day"]],
 ["Friday night: reach NJP or Bagdogra by train or late flight.", "Saturday: transfer, check in, Tiger Hill sunrise next morning.", "Sunday: Ghum, Batasia, tea estate, toy train.", "Monday early: depart."],
 ["Weekends are busier. Book rooms early.", "Do not plan a late Sunday flight.", "Watch for long-weekend dates."],
 [["Is a weekend enough?", "For a taste, yes."], ["Can I take a flight?", "Yes, to Bagdogra."], ["Is it good from Kolkata?", "Kolkata is a common weekend source."], ["Should I book the toy train?", "Yes, when you can."], ["Will hotels be full?", "Often on long weekends."]],
 "Duration", daysTitle="Weekend route")

# ---------------- Traveller ----------------
add("darjeeling group tour package", "Darjeeling group tour package", "Groups of 8 to 40",
 "Groups need rooms that sleep together, more than one vehicle and a plan that does not leave anyone on a steep staircase. We handle that.",
 "Darjeeling group tour package for friends, families, offices and societies: rooms, vehicles, day plans and one coordinator. Written quote on WhatsApp.",
 [["Small group", "6 to 12", "Two vehicles, shared rooms"], ["Medium", "13 to 25", "Minibus and coordination"], ["Large", "26 to 40+", "Multiple vehicles and a lead"]],
 [ARRIVE, "Tiger Hill sunrise in staggered vehicles, then Ghum and Batasia.", "Zoo and tea estate with a long lunch.", "Free time or a Mirik day trip.", LEAVE],
 ["Share ages, mobility needs and diet up front.", "Confirm vehicle type for the hill roads.", "Pick one coordinator who is reachable throughout."],
 [["How many people can travel together?", "We have planned small families and larger parties; ask about your number."], ["Can we get adjoining rooms?", "We ask hotels, but availability varies."], ["Is a minibus allowed?", "Some hill lanes need smaller vehicles."], ["Can you do meals?", "Yes, on request."], ["Do you handle corporate groups?", "Yes. See our corporate retreat guide."]],
 "Traveller", tipsTitle="Group planning tips")
add("darjeeling trip for friends", "Darjeeling trip for friends", "Friends' trips",
 "Friends travel faster and later than families. Plan for late dinners, one early sunrise, and a free day for cafes and walking.",
 "Darjeeling trip for friends: a three to five night plan with sunrise, cafes, tea and optional trekking. Written quote on WhatsApp.",
 [["Weekend", "2N to 3N", "Quick break"], ["Classic", "4N to 5N", "Sights plus free time"], ["Active", "5N+", "Add Sandakphu or cycling"]],
 [ARRIVE, "Sunrise at Tiger Hill and Batasia Loop.", "Toy train, zoo and a tea estate.", "Free day: cafes, Mall and an optional trek or Mirik.", LEAVE],
 ["Book early for peak holiday dates.", "Share rooms by 2 or 3, not 4.", "Respect quiet hours at hotels."],
 [["What do friends usually do?", "Sunrise, toy train, cafes and a day trip."], ["Is nightlife a thing?", "Mostly quiet; evenings are cafes and music."], ["Is a self-drive allowed?", "Not recommended on hill roads."], ["Is it good for a bachelor trip?", "Better in Gangtok for nightlife."], ["How many days?", "Four to five nights."]],
 "Traveller")
add("darjeeling tour for senior citizens", "Darjeeling tour for senior citizens", "Easy pace",
 "For older travellers the questions are steps, altitude and road time. We pick hotels with lifts or ground-floor rooms, short drives and plenty of rest.",
 "Darjeeling tour for senior citizens: gentle pacing, hotels with easy access, short drives and a written quote. Check access before you book.",
 [["Pace", "One sight a morning", "Rest after lunch"], ["Hotels", "Ground floor or lift", "Ask in advance"], ["Skip", "Steep walks, early sunrise", "Optional"]],
 [ARRIVE + " Rest.", "Late-morning sightseeing: Mall, zoo and a tea estate.", "Batasia Loop and Ghum Monastery in comfortable stops.", "Toy train short ride if available, then a free afternoon.", LEAVE],
 ["Ask for hotels with lifts and heating.", "Check medicines for altitude and keep them handy.", "Avoid very early sunrise starts if sleep is poor.", "Confirm access to restrooms at each stop."],
 [["Is Darjeeling safe for elders?", "Yes, with planning. Lanes are steep."], ["Is altitude a problem?", "Darjeeling is about 2,000 metres. Take it easy the first day."], ["Is a wheelchair possible?", "Access is limited; ask us."], ["Do you plan medical stops?", "We note nearby clinics on request."], ["Best season?", "Spring and autumn are mild."]],
 "Traveller", tipsTitle="Comfort and access checklist")
add("darjeeling solo trip", "Darjeeling solo trip", "Solo travel",
 "Darjeeling is easy to do alone: walkable centre, friendly cafes and cars by the day. Solo planning is mostly about safe arrival, sharing costs and picking quiet stays.",
 "Darjeeling solo trip planner: arrival tips, where to stay, sample days and when to book a car. Written quote on WhatsApp if you want it arranged.",
 [["Stay", "Central homestay or hotel", "Walkable"], ["Cars", "Shared or half-day", "Cost control"], ["Days", "3N to 5N", "Cafes, walks, sunrise"]],
 [ARRIVE + " Share your plan with someone.", "Sunrise and Ghum in a shared or private car.", "Slow day: cafes, bookshops, Mall.", "Tea estate walk or zoo.", LEAVE],
 ["Arrive in daylight.", "Keep a charged phone and offline map.", "Tell your hotel your plan for the day.", "Solo supplements apply in some hotels."],
 [["Is it safe alone?", "Generally yes. Use normal precautions."], ["Can I join groups?", "Some day tours run shared."], ["Is it cheaper in a hostel?", "Hostels exist, check reviews."], ["Is night safe?", "Lanes are quiet and unlit in places."], ["Best months?", "March to May and October to November."]],
 "Traveller", tipsTitle="Solo traveller tips")
add("darjeeling trip for women travellers", "Darjeeling trip for women travellers", "Women travellers",
 "Many women travel to Darjeeling alone, with friends or as a group. We plan with trusted drivers, well-reviewed stays and flexible timings.",
 "Darjeeling trip for women travellers: hotel choices, driver arrangements, daytime sightseeing plans and what to confirm. Quote on WhatsApp.",
 [["Stay", "Central, well-lit, reviewed", "Check on arrival"], ["Transport", "Private driver, details shared", "Pre-confirmed"], ["Plan", "Daylight sightseeing", "Sunrise needs early starts"]],
 [ARRIVE + " Share driver details with a contact.", "Early morning sunrise with a pre-booked driver.", "Daytime sightseeing and a tea estate.", "Cafes and a quiet evening in the centre.", LEAVE],
 ["Ask for driver name, photo and number.", "Choose hotels close to the Mall.", "Keep the first and last day short.", "Tell us any preferences in advance."],
 [["Can you arrange a female guide?", "We try on request; availability varies."], ["Is it okay to walk after dark?", "Centre is active until evening; lanes are quiet later."], ["Do you share driver details?", "Yes, before pickup."], ["Is it good for a girls' trip?", "Yes, with sunrise, cafes and tea."], ["Should I book a homestay?", "Pick well-reviewed ones."]],
 "Traveller", tipsTitle="Safety and comfort tips")
add("darjeeling tour with kids", "Darjeeling tour for families with kids", "Kids' pace",
 "Children enjoy the toy train, the zoo and open lawns. The hard parts are steep lanes, cold mornings and long drives, so plan them around naps and meals.",
 "Darjeeling tour with kids: kid-friendly stops, pacing, hotel tips and what to skip. Short drive days and a written quote on WhatsApp.",
 [["Best stops", "Toy train, zoo, Batasia", "Easy and fun"], ["Hotel", "Family room, heater", "Check beforehand"], ["Skip", "Very early sunrise", "Optional"]],
 [ARRIVE + " Early dinner.", "Late-morning start; Batasia Loop and Ghum.", "Zoo and mountaineering museum.", "Toy train and playground time.", LEAVE],
 ["Carry warm layers and snacks.", "Check hot water and heating at night.", "Plan short drives and breaks.", "Keep medicines handy."],
 [["Is Darjeeling good for toddlers?", "Yes with strollers avoided on steep lanes."], ["Is sunrise worth it with kids?", "Often too early. Try Batasia instead."], ["Are meals kid-friendly?", "Yes, simple options are easy."], ["Is altitude a risk?", "Mild; watch for headaches."], ["Do you arrange family rooms?", "Yes."]],
 "Traveller", tipsTitle="Travelling with children")

# ---------------- Combination ----------------
def combo(kw, h1, label, lede, desc, glance, days, tips, faqs, **k):
    add(kw, h1, label, lede, desc, glance, days, tips, faqs, "Combination", glanceHead=["Option", "Night split", "Suits"], **k)
combo("darjeeling kalimpong tour package", "Darjeeling and Kalimpong tour package", "Two hill towns",
 "Kalimpong is quieter than Darjeeling, with nurseries, monasteries and old houses. The two together make a gentle route with short transfers.",
 "Darjeeling and Kalimpong tour package: night splits, day plan and what to see in each. Quiet hill-town pairing with a written quote.",
 [["Darjeeling then Kalimpong", "3N + 2N", "Classic order"], ["Kalimpong then Darjeeling", "2N + 3N", "Arrive from NJP side"], ["Equal split", "2N + 2N", "Short trip"]],
 ["Day 1: Arrive at Bagdogra or NJP and drive to Kalimpong or Darjeeling.", "Day 2: Kalimpong: Deolo Hill, nurseries, Durpin Monastery.", "Day 3: Transfer to Darjeeling by road.", "Day 4: Tiger Hill sunrise, Ghum, Batasia.", "Day 5: Zoo, tea estate and Mall.", "Day 6: " + LEAVE],
 ["Kalimpong is a good first stop if you land at Bagdogra.", "Ask the car to pause at viewpoints.", "Nurseries have seasonal blooms."],
 [["How far is Kalimpong from Darjeeling?", "About three hours by road, traffic permitting."], ["Is Kalimpong worth a night?", "Yes, for a quieter break."], ["Best season?", "Spring for orchids; autumn for views."], ["Can I add Gangtok?", "Yes, with another day."], ["Is it good for couples?", "Yes."]])
combo("darjeeling pelling gangtok package", "Darjeeling, Pelling and Gangtok package", "Three bases",
 "This route links Bengal and Sikkim: Darjeeling for tea and sunrise, Pelling for Kanchenjunga views, Gangtok for monasteries and lakes. Roads are long, so plan seven days or more.",
 "Darjeeling, Pelling and Gangtok package: a seven-day route with night splits, transfers and permit notes. Written quote on WhatsApp.",
 [["Darjeeling, Pelling, Gangtok", "2N + 2N + 2N", "Seven-day trip"], ["Darjeeling, Gangtok, Pelling", "2N + 2N + 2N", "Reverse order"], ["Darjeeling, Gangtok", "3N + 3N", "Shorter"]],
 [ARRIVE, "Day 2: Tiger Hill, Ghum, Batasia.", "Day 3: Transfer to Pelling, long road day.", "Day 4: Pemayangtse Monastery, Rabdentse ruins and Skywalk.", "Day 5: Drive to Gangtok.", "Day 6: Rumtek, flower centre and MG Marg.", "Day 7: " + LEAVE],
 ["Allow time for border formalities where needed.", "Roads are slow after rain.", "Hotels with mountain views matter in Pelling."],
 [["How many days are needed?", "At least seven."], ["Do I need a permit?", "Not for Pelling or Gangtok as an Indian tourist; some outings need one."], ["Is the road tiring?", "Long, with curves."], ["Best season?", "Spring and autumn."], ["Is it good for families?", "Yes with enough time."]])
combo("darjeeling mirik tour package", "Darjeeling and Mirik tour package", "Lake and tea",
 "Mirik is a short drive from Darjeeling, with a lake, pine forests and tea gardens. It works as an overnight or a day trip.",
 "Darjeeling and Mirik tour package: day trip or overnight options, what to see and what to expect. Quiet add-on to a Darjeeling trip.",
 [["Day trip", "From Darjeeling", "Half day"], ["Overnight", "1N Mirik", "Slow break"], ["Two nights", "2N Mirik", "Stay-in travellers"]],
 ["Day 1: Arrive, Darjeeling sightseeing.", "Day 2: Drive to Mirik, Sumendu Lake and boat ride, tea garden.", "Day 3: Bokar Monastery and a lakeside walk.", "Day 4: Return to Darjeeling or transfer to Bagdogra."],
 ["Check boating hours.", "Mist can hide the lake.", "Few hotels: book early on weekends."],
 [["How far is Mirik?", "About one and a half to two hours by road from Darjeeling."], ["Worth an overnight?", "For quiet, yes."], ["Anything to do?", "Lake walks, boating and tea."], ["Is it crowded?", "Weekends are busier."], ["Can we visit from Bagdogra?", "Yes, it is on the way."]])
combo("darjeeling dooars tour package", "Darjeeling and Dooars tour package", "Hills and forest",
 "The Dooars sits in the foothills below Darjeeling: forests, rivers, tea estates and wildlife lodges. It pairs well with Darjeeling for a contrast in landscape.",
 "Darjeeling and Dooars tour package: night splits, forest stays and wildlife notes. Hills plus foothills in one trip with a written quote.",
 [["Dooars then Darjeeling", "2N + 3N", "Wildlife first"], ["Darjeeling then Dooars", "3N + 2N", "End in forest"], ["Dooars only", "2N to 3N", "Short"]],
 ["Day 1: Arrive at Bagdogra and drive to the Dooars.", "Day 2: Forest safari where permitted, riverside walk.", "Day 3: Drive to Darjeeling.", "Day 4: Tiger Hill, Ghum, Batasia.", "Day 5: Tea estate and Mall.", "Day 6: " + LEAVE],
 ["Parks have seasons and closures. Confirm before booking.", "Safaris sell out on weekends.", "Pack insect repellent."],
 [["When is the Dooars open?", "Park season is usually autumn to spring; monsoon closures apply."], ["Is wildlife guaranteed?", "No."], ["How far from Bagdogra?", "Within a couple of hours."], ["Is it good for families?", "Yes."], ["Can I add Kalimpong?", "Yes."]])
combo("darjeeling gangtok kalimpong package", "Darjeeling, Gangtok and Kalimpong package", "Three hill towns",
 "Three towns in about a week: Darjeeling for tea and sunrise, Gangtok for monasteries, Kalimpong for gardens. Each transfer takes half a day.",
 "Darjeeling, Gangtok and Kalimpong package: seven-day route, transfers, permits and what to see. Get a written quote.",
 [["Darjeeling, Gangtok, Kalimpong", "2N + 3N + 1N", "Seven days"], ["Kalimpong, Darjeeling, Gangtok", "1N + 3N + 3N", "Eight days"], ["Darjeeling, Kalimpong", "3N + 2N", "Shorter"]],
 [ARRIVE, "Day 2: Darjeeling sightseeing.", "Day 3: Transfer to Gangtok.", "Day 4: Gangtok city day and Rumtek.", "Day 5: Tsomgo Lake day trip if permitted.", "Day 6: Drive to Kalimpong.", "Day 7: Kalimpong morning, then " + LEAVE],
 ["Tsomgo needs a permit.", "Keep a buffer for landslides.", "Pack for temperature changes."],
 [["Is a week enough?", "Yes, at a steady pace."], ["Best order?", "Depends on where you land."], ["Permits?", "Tsomgo and Nathula need them; we arrange."], ["Is it a lot of driving?", "Yes, but rewarding."], ["Season?", "Spring or autumn."]])
combo("darjeeling siliguri tour package", "Siliguri and Darjeeling tour package", "Gateway plus hills",
 "Siliguri is the gateway to Darjeeling, Sikkim and the Dooars. Many trips start with a night there, and a few sights are worth an afternoon.",
 "Siliguri and Darjeeling tour package: a gateway night, local sights and the road to Darjeeling. Plan arrival and onward journey with us.",
 [["Gateway night", "1N Siliguri", "Late arrivals"], ["Siliguri, Darjeeling", "1N + 3N", "First visit"], ["Siliguri, Darjeeling, Gangtok", "1N + 3N + 2N", "Sikkim add-on"]],
 ["Day 1: Arrive, rest, optional visit to a tea estate or the Mahananda sanctuary area.", "Day 2: Drive to Darjeeling and settle in.", "Day 3: Sunrise, Ghum, Batasia.", "Day 4: Toy train, zoo, tea estate.", "Day 5: " + LEAVE],
 ["Book a pickup at the station or airport.", "Siliguri traffic can be heavy.", "Use the night to shop for warm clothing."],
 [["How far is Siliguri from Darjeeling?", "About three hours by road."], ["Do I need a night in Siliguri?", "If you land late."], ["Is it worth seeing?", "Mostly a transit town."], ["Can I take a shared jeep?", "Yes; private cars are more flexible."], ["What about the toy train?", "Check departure points."]])
combo("darjeeling meghalaya tour package", "Darjeeling and Meghalaya tour package", "Two regions, one trip",
 "Darjeeling and Meghalaya are far apart. Most travellers fly or take a long train between Bagdogra or NJP and Guwahati, so this is a nine to ten day trip.",
 "Darjeeling and Meghalaya tour package: how to link the two, night splits, travel time and what to expect. A long trip needs a written plan.",
 [["Darjeeling, then Meghalaya", "4N + 4N", "Nine days"], ["Add Kaziranga", "4N + 2N + 3N", "Eleven days"], ["Darjeeling and Shillong", "3N + 3N", "Compact"]],
 [ARRIVE, "Days 2 to 4: Darjeeling sights: sunrise, Ghum, Batasia, tea.", "Day 5: Travel to Guwahati by flight or train.", "Day 6: Drive to Shillong.", "Day 7: Cherrapunji (Sohra) and waterfalls.", "Day 8: Dawki and Mawlynnong if time.", "Day 9: Return to Guwahati."],
 ["Flights between the regions vary: check options first.", "Meghalaya roads are slow in rain.", "Confirm permits and entry rules."],
 [["How do I get between them?", "A short flight or an overnight train."], ["How many days?", "Nine or more."], ["Is it too much?", "Pick two bases per region."], ["Best season?", "October to May."], ["Permits?", "Not for Indian travellers in Meghalaya."]])
combo("darjeeling kaziranga tour package", "Darjeeling and Kaziranga tour package", "Hills and rhinos",
 "Darjeeling and Kaziranga are in different states. Combining them means a travel day between Bagdogra or NJP and Guwahati, and a safari season that runs only part of the year.",
 "Darjeeling and Kaziranga tour package: how to link them, season notes and a day plan. Wildlife and hills, one itinerary, one quote.",
 [["Darjeeling then Kaziranga", "4N + 3N", "Eight days"], ["Add Shillong", "4N + 3N + 2N", "Eleven days"], ["Kaziranga then Darjeeling", "3N + 4N", "Reverse"]],
 [ARRIVE, "Days 2 to 4: Darjeeling sightseeing.", "Day 5: Travel to Guwahati; drive towards Kaziranga.", "Day 6: Safari in the park (season dependent).", "Day 7: Second safari and return to Guwahati.", "Day 8: Depart."],
 ["Kaziranga's safari season typically runs November to April.", "Safaris are booked in advance.", "Check wildlife viewing is not guaranteed."],
 [["When does Kaziranga open?", "Typically November to April; closed in monsoon."], ["Is it far?", "A full travel day between the regions."], ["Can I fly?", "Check Bagdogra to Guwahati options."], ["Is it good for kids?", "Safari stamina needed."], ["Best months?", "November to March."]])
combo("darjeeling sundarbans tour package", "Darjeeling and Sundarbans tour package", "Mountains and mangroves",
 "The Sundarbans are in the south of West Bengal, reached via Kolkata. A trip that links them with Darjeeling is mostly a Kolkata-based loop.",
 "Darjeeling and Sundarbans tour package: Kolkata link, boat-based Sundarbans stays and a Darjeeling leg. Plan the trip with a written quote.",
 [["Kolkata, Sundarbans, Darjeeling", "1N + 2N + 4N", "Eight days"], ["Darjeeling then Kolkata, Sundarbans", "4N + 1N + 2N", "Reverse"], ["Sundarbans only", "2N to 3N", "Short"]],
 ["Day 1: Arrive in Kolkata; explore the city.", "Day 2: Drive to the Sundarbans; boat trip.", "Day 3: Second boat trip, return to Kolkata.", "Day 4: Train or flight to Bagdogra or NJP.", "Days 5 to 7: Darjeeling sightseeing.", "Day 8: " + LEAVE],
 ["Tiger sightings are rare.", "Permit processing takes time.", "Tides and weather decide boat schedules."],
 [["Is it a long trip?", "Yes, eight days or more."], ["Is the Sundarbans open in monsoon?", "Rough weather limits trips."], ["Do I need a permit?", "Yes for the reserve."], ["Best season?", "November to February."], ["Do you handle Kolkata?", "Yes."]])

# ---------------- From city ----------------
CITIES = {
 "pune": ("Pune", "PNQ", "Compare a flight with a connection in Kolkata or Delhi, and check train options towards New Jalpaiguri. Ticketing varies, so confirm early.", "flight with one change or a long train"),
 "ahmedabad": ("Ahmedabad", "AMD", "Look at connecting flights through Delhi, Mumbai or Kolkata, and check trains to NJP. Allow time for the road to Darjeeling.", "connecting flight or a long train"),
 "patna": ("Patna", "PAT", "Patna is closer than most cities: check rail options to NJP as well as flights, and decide what suits your timing.", "train or short flight"),
 "lucknow": ("Lucknow", "LKO", "Compare flights via Kolkata or Delhi with rail options towards NJP. Share the exact arrival station before pickup.", "train or a connecting flight"),
 "bhubaneswar": ("Bhubaneswar", "BBI", "Compare a flight via Kolkata with a long rail journey. Count overnight travel separately from your time in the hills.", "train or connecting flight"),
 "guwahati": ("Guwahati", "GAU", "Guwahati and Darjeeling are in different states. Most visitors take a train to NJP or a short flight to Bagdogra. Check availability.", "train or short flight"),
 "jaipur": ("Jaipur", "JAI", "Check connecting flights through Delhi or Kolkata, and compare with trains towards NJP.", "flight via a hub or a long train"),
 "surat": ("Surat", "STV", "Surat connects best through Mumbai, Ahmedabad or Delhi. Compare total journey time with a train option.", "connecting flight or long train"),
 "nagpur": ("Nagpur", "NAG", "Nagpur is central, so compare flights through Kolkata or Delhi with trains to NJP.", "flight via a hub or train"),
 "indore": ("Indore", "IDR", "Look at flights through Delhi, Mumbai or Kolkata, and compare with long-distance trains.", "connecting flight or long train"),
 "chandigarh": ("Chandigarh", "IXC", "Compare flights via Delhi or Kolkata with train options. Check the railhead for the onward leg.", "connecting flight or train"),
 "siliguri": ("Siliguri", None, "Siliguri is the gateway, about three hours from Darjeeling by road. Choose a morning pickup to keep the afternoon free.", "road transfer"),
 "bagdogra airport": ("Bagdogra Airport", "IXB", "Pickup is arranged at arrivals. The road to Darjeeling is about three to four hours.", "road transfer"),
 "new jalpaiguri station": ("New Jalpaiguri Station", "NJP", "Pickup is arranged at the station forecourt. Share your train number. The drive to Darjeeling is about three to four hours.", "road transfer"),
}
for key,(nm,code,tip,mode) in CITIES.items():
    kw = "darjeeling tour package from " + key
    arrive_line = ("Fly to Bagdogra via a connecting city" if code not in (None,"IXB","NJP") else "Arrive at Bagdogra or NJP") if key not in ("siliguri","bagdogra airport","new jalpaiguri station") else "Meet your driver"
    lede = (f"{nm} to Darjeeling usually means a {mode}, followed by a road transfer to the hills. " if key not in ("siliguri","bagdogra airport","new jalpaiguri station") else f"Starting at {nm}? ") + "Here is how we plan the trip end to end."
    add(kw, f"Darjeeling tour package from {nm}", f"From {nm}", lede,
        f"Darjeeling tour package from {nm}: journey options, sample 4N/5D plan and what to check. Written quote with pickup details on WhatsApp.",
        [["Getting there", mode.capitalize(), "Compare and confirm"], ["Hill stay", "3N to 5N Darjeeling", "Classic trip"], ["Add-on", "Kalimpong or Gangtok", "More days"]],
        [f"Day 1: {arrive_line} and transfer to Darjeeling.", "Day 2: Tiger Hill sunrise, Ghum, Batasia Loop.", "Day 3: Toy train, zoo and tea estate.", "Day 4: Free day or Mirik.", "Day 5: " + LEAVE],
        [tip, "Keep a buffer between your arrival and the first fixed activity.", "Ask for the driver's number before travel."],
        [[f"How do I get to Darjeeling from {nm}?", f"Usually {mode}. {tip}"], ["How long is the road leg?", "About three to four hours from Bagdogra or NJP."], ["Do you arrange pickup?", "Yes, from the station or airport."], ["Can I add Gangtok?", "Yes."], ["What is the best time?", "March to May and October to November."]],
        "From city", glanceHead=["Part", "Detail", "Note"], daysTitle=f"Sample plan from {nm}", tipsTitle="Plan the journey",
        ask=f"Hello Darjeeling Tours, I’d like a quote for a Darjeeling tour package from {nm}. Dates: ... Travellers: ...")

# ---------------- Experience ----------------
def exp(kw,h1,label,lede,desc,glance,days,tips,faqs,**k):
    add(kw,h1,label,lede,desc,glance,days,tips,faqs,"Experience",**k)
exp("darjeeling sightseeing tour","Darjeeling sightseeing tour","Local sights",
 "A sightseeing tour in Darjeeling is mostly viewpoints, monasteries, tea and the railway. Order matters because of the light and the crowds.",
 "Darjeeling sightseeing tour: stops in the right order, timings and tickets to book ahead. Private car with a driver, quote on WhatsApp.",
 [["Early morning","Tiger Hill, Ghum, Batasia","Best light"],["Midday","Zoo, mountaineering institute","Indoors/outdoors"],["Afternoon","Tea estate, Peace Pagoda","Slow"]],
 ["Early: Tiger Hill sunrise and breakfast.","Ghum Monastery and Batasia Loop.","Himalayan Mountaineering Institute and zoo.","Tea estate visit and Peace Pagoda.","Mall and Chowrasta in the evening."],
 ["Start early; clouds build by noon.","Carry cash for entry fees.","Ask the driver about closing times."],
 [["How long does it take?","A full day for the main loop."],["Is entry included?","We state it in the quote."],["Can we skip Tiger Hill?","Yes."],["Good for seniors?","Choose fewer stops."],["Is photography allowed?","Some places charge for cameras."]],
 daysTitle="Sightseeing order")
exp("things to do in darjeeling","Things to do in Darjeeling","Ideas by interest",
 "There is more to Darjeeling than one sunrise. Pick by interest: views, rail, tea, culture or walking.",
 "Things to do in Darjeeling: sunrise, toy train, tea tasting, monasteries, cafes, short walks and day trips. Plan them into a trip with us.",
 [["Views","Tiger Hill, Batasia, Observatory Hill","Photographers"],["Rail","Toy train joy ride","Families"],["Tea","Estate tours and tasting","Couples"],["Culture","Monasteries, museum","Everyone"]],
 ["See the Kanchenjunga ridge at sunrise from Tiger Hill.","Ride the Darjeeling Himalayan Railway when tickets are available.","Taste first-flush and second-flush teas at a tea estate.","Visit Ghum Monastery and the Peace Pagoda.","Walk the Mall and Chowrasta, and try local cafes.","Take a short trek or a day trip to Mirik."],
 ["Pick three activities per day at most.","Book train and sunrise early.","Leave an evening for cafes."],
 [["What is the top activity?","Sunrise at Tiger Hill."],["Is there adventure?","Treks, cycling and rafting nearby."],["Best for couples?","Tea estates and cafes."],["Is it a lot of walking?","Moderate, on slopes."],["How many days?","Three or more."]],
 daysTitle="Things to do")
exp("7 must see places in darjeeling","7 must-see places in Darjeeling","Seven highlights",
 "If you only have a short list, these seven places cover most of what visitors come for.",
 "7 must-see places in Darjeeling: Tiger Hill, Ghum Monastery, Batasia Loop, the toy train, Happy Valley tea estate, the zoo and the Mall.",
 [["1–3","Tiger Hill, Ghum, Batasia","Morning"],["4–5","Toy train, Happy Valley","Midday"],["6–7","Zoo and mountaineering institute, Mall","Afternoon"]],
 ["1. Tiger Hill for sunrise over Kanchenjunga.","2. Ghum Monastery, a short drive away.","3. Batasia Loop and war memorial.","4. Darjeeling Himalayan Railway: a toy train ride.","5. Happy Valley tea estate.","6. Padmaja Naidu Himalayan Zoological Park and the mountaineering institute.","7. The Mall and Chowrasta."],
 ["Order the stops by geography to save time.","Tiger Hill needs an early start.","Zoo and museum have off days."],
 [["Which one first?","Tiger Hill, if clear."],["How long?","One full day."],["Is it all walkable?","No; use a car."],["Is the zoo worth it?","Yes for the snow leopard and red panda enclosures."],["Best season?","Spring or autumn."]],
 daysTitle="The seven")
exp("himalayan mountaineering institute zoo darjeeling","Himalayan Mountaineering Institute and zoo visit","HMI and zoo",
 "The Himalayan Mountaineering Institute and the neighbouring zoo are usually visited together in one half-day. The museum covers expeditions and mountain history; the zoo has high-altitude animals.",
 "Himalayan Mountaineering Institute and Darjeeling zoo: what to see, timings, tickets and how to fit them into a day with our local team.",
 [["Museum","Mountain history, Everest exhibits","1 hour"],["Zoo","High-altitude animals","1.5 hours"],["Combined","Half day","Morning or afternoon"]],
 ["Start at the institute and its museum.","Walk to the zoo and plan a loop.","Finish with a tea break nearby."],
 ["Check closing days.","Walk down gently.","Wear good shoes."],
 [["Are they close?","Yes; together."],["How long?","Three hours."],["Tickets?","Paid on entry."],["Good for kids?","Yes."],["What else is nearby?","Tibetan refugee centre."]],
 daysTitle="A half-day visit")
exp("batasia loop darjeeling","Batasia Loop and Ghum","A spiral railway",
 "Batasia Loop is where the toy train winds in a spiral with views of the mountains, next to a memorial garden. It is usually paired with Ghum Monastery and the Ghum railway museum.",
 "Batasia Loop and Ghum Darjeeling: what to see, best time, how it fits with the toy train and Tiger Hill. Local plan and quote on WhatsApp.",
 [["Batasia Loop","Spiral rail and garden","1 hour"],["Ghum Monastery","Yellow-hat monastery","45 minutes"],["Railway museum","Heritage exhibits","45 minutes"]],
 ["Drive from Darjeeling after Tiger Hill.","Walk the garden at Batasia and watch the train.","Visit Ghum Monastery.","Optional railway museum."],
 ["Mornings have the best views.","Check train timings.","Dress warmly."],
 [["Where is it?","On the way to Ghum."],["How long?","Two to three hours."],["Is entry paid?","Yes, small fee."],["Is it accessible?","Parts are."],["Should I ride the toy train?","Yes if you can."]],
 daysTitle="A short loop")
exp("darjeeling ropeway ticket","Darjeeling ropeway guide","Cable car notes",
 "Travellers often ask about the Darjeeling ropeway. Operating status, timings and tickets change, so confirm locally before planning around it.",
 "Darjeeling ropeway guide: what to check about status, timing and tickets before you plan, plus alternatives if it is closed.",
 [["Status","Check before you go","Changes"],["Tickets","On the day","Check counters"],["Alternative","Toy train, viewpoints","Always available"]],
 ["Confirm status with your hotel or driver on arrival.","If running, go in the morning when views are clearer.","If not, replace with Batasia Loop or the toy train."],
 ["Do not build an itinerary around the ropeway.","Weather can pause service.","Ask us for the latest status."],
 [["Is the ropeway running?","We confirm before your trip."],["Can I book online?","Not through us."],["Is it good for kids?","Often yes."],["What are alternatives?","Toy train and viewpoints."],["Best time?","Clear mornings."]],
 daysTitle="Plan around it")
exp("darjeeling homestay","Darjeeling homestays","Stay with a local family",
 "A homestay puts you in a family home with home-cooked meals and local advice. Standards vary, so we pick ones we can vouch for.",
 "Darjeeling homestays: what to expect, who they suit, what to check about heating and bathrooms, and how we recommend stays. Quote on WhatsApp.",
 [["Homestay","Family home","Warm, simple"],["Tea estate stay","Estate bungalow","More space"],["Hotel","Central, services","Flexible"]],
 ["Arrive and settle in; meet the family.","Walks near the house and a home-cooked dinner.","Local sightseeing with a driver.","A cooking or tea session if offered.","Depart."],
 ["Ask about hot water and heating.","Confirm rooms and attached bathrooms.","Check lane access for luggage."],
 [["Is a homestay good for families?","Often yes."],["Are meals included?","Usually."],["Can I get a mountain view?","Ask in advance."],["Are they safe?","We choose reviewed ones."],["How do I book?","Through us, with a written quote."]],
 daysTitle="What a homestay stay looks like", includesTitle="What a homestay quote covers")
exp("darjeeling mall road shopping","Mall Road and Chowrasta","Walk and shop",
 "The Mall and Chowrasta are the social centre of Darjeeling: cafes, bookshops, tea shops and handicrafts. It is flat, walkable and best in the late afternoon.",
 "Mall Road and Chowrasta Darjeeling: what to buy, where to eat, best time and how it fits in a trip. Local tips from our team.",
 [["Tea shops","Packaged teas","Check freshness"],["Handicrafts","Woollens and curios","Compare"],["Cafes","Bakeries and tea rooms","Evening"]],
 ["Walk to Chowrasta in the afternoon.","Browse bookshops and tea shops.","Stop at a cafe at sunset.","Dinner nearby."],
 ["Bargain gently at curio shops.","Buy tea from a reputable shop.","Carry a light jacket."],
 [["Is it car-free?","Mostly."],["Best time?","Late afternoon."],["Best buy?","Tea."],["Is it crowded?","Weekends and holidays."],["How long?","An evening."]],
 daysTitle="An evening on the Mall")

# ---------------- Planning ----------------
def pln(kw,h1,label,lede,desc,glance,days,tips,faqs,**k):
    add(kw,h1,label,lede,desc,glance,days,tips,faqs,"Planning",**k)
pln("how many days in darjeeling","How many days in Darjeeling","Trip length",
 "Most visitors spend three to five nights in Darjeeling. Here is what each length buys you.",
 "How many days in Darjeeling? Compare 2, 3, 4, 5 and 7 night plans and what each lets you see. Plan with a written itinerary.",
 [["2N","Highlights","Rushed"],["3N","Main sights","Comfortable"],["4N to 5N","Plus a day trip","Relaxed"],["6N to 7N","Plus another town","Slow"]],
 ["2 nights: sunrise, Ghum, Batasia, zoo.","3 nights: add the toy train and a tea estate.","4 to 5 nights: add Mirik or Kalimpong.","6 to 7 nights: add Gangtok or a trek."],
 ["Count arrival and departure days as travel.","Add a buffer day in monsoon.","More nights in fewer places feels easier."],
 [["Is 2 days enough?","For highlights only."],["Is 4 days ideal?","For most first visits."],["Can I do it in 1 day?","Yes, with an early start."],["With Gangtok?","Six to seven days."],["With Kalimpong?","Five days."]],
 daysTitle="What each length covers")
pln("darjeeling weather by month","Darjeeling weather by month","Month by month",
 "Darjeeling sits at about 2,000 metres, so mornings are cool even in summer and winters get cold. Rain dominates June to September.",
 "Darjeeling weather by month: when it is clear, when it rains, when it gets cold and what to pack. Plan around the season.",
 [["Jan to Feb","Cold, clear mornings","Possible frost"],["Mar to May","Mild and clearer","Busy"],["Jun to Sep","Heavy rain","Landslide risk"],["Oct to Nov","Clear, cool","Peak views"],["Dec","Cold","Holiday crowds"]],
 ["Winter: pack heavy layers, a hat and gloves.","Spring: light layers with a jacket.","Monsoon: waterproof gear and flexible plans.","Autumn: warm layers for mornings."],
 ["Check forecasts a few days before.","Mist can hide views even in good weeks.","Book refundable stays in monsoon."],
 [["Hottest month?","May is mild, not hot."],["Rainiest?","July."],["Coldest?","January."],["Best views?","October and November."],["What should I pack?","Layers and rain gear."]],
 daysTitle="Season by season", tipsTitle="Planning around weather")
pln("darjeeling snowfall","Does Darjeeling get snow?","Snow in the hills",
 "Snow in Darjeeling town is occasional and not guaranteed. Reliable snow is higher up: Sandakphu ridge and parts of Sikkim in winter.",
 "Does Darjeeling get snowfall? What to expect in town, where snow is more likely nearby and how to plan a winter trip without false hopes.",
 [["Darjeeling town","Occasional light snow","Not guaranteed"],["Sandakphu","More likely in winter","Trek"],["Sikkim high areas","Tsomgo, Nathula, Yumthang","Permits apply"]],
 ["Plan winter for clear views, not snow.","Add a Sikkim leg if snow matters.","Keep a flexible day in case of road closure."],
 ["Do not pay extra for a guarantee.","Roads can close after snowfall.","Pack proper winter gear."],
 [["Is snow guaranteed?","No."],["When is snow likely?","December to February."],["Where to go for snow?","Sikkim or Sandakphu."],["Is it dangerous?","Roads can close."],["Is Darjeeling worth visiting in winter?","Yes, for views."]],
 daysTitle="Where to find snow")
pln("darjeeling hotels with mountain view","Darjeeling hotels with mountain view","View rooms",
 "A mountain-view room can change the whole trip, but the view depends on weather and the room's side of the building. We help you choose.",
 "Darjeeling hotels with mountain view: how to pick rooms, what to ask and which areas have better views. Request a written quote.",
 [["Ridge side","Often better views","Ask for side"],["Town centre","Walkable, views vary","Check"],["Tea estates","Garden views","Quiet"]],
 ["Ask for a room with a Kanchenjunga-facing window.","Check the floor and balcony.","Confirm room category in the quote."],
 ["Photos can mislead; ask for current pictures.","Clouds block views in monsoon.","Request the room in writing."],
 [["Do all hotels have views?","No."],["Is it extra?","Usually."],["Which season?","Autumn and spring."],["Can you guarantee the view?","No; the weather decides."],["Top floor?","Often better."]],
 daysTitle="How to choose a view room", includesTitle="What to confirm")
pln("darjeeling taxi cab booking","Darjeeling cab booking","Private cars",
 "Cars are the main way to get around Darjeeling's hills. We arrange private cars with drivers who know the roads, either for full trips or by the day.",
 "Darjeeling cab booking: private cars from Bagdogra and NJP, local sightseeing cabs and how to avoid surprises. Written quote on WhatsApp.",
 [["Airport/station pickup","Bagdogra or NJP","Fixed rate in quote"],["Local sightseeing","By the day","Agreed hours"],["Outstation","Gangtok, Kalimpong, Mirik","Per route"]],
 ["Share arrival time and flight or train number.","Receive driver details.","Confirm sightseeing hours and stops.","Pay as agreed in writing."],
 ["Ask whether tolls and parking are included.","Check the vehicle type for hills.","Agree on return trips."],
 [["Can I get a cab on arrival?","Yes, pre-booking is smoother."],["Are shared cabs available?","Yes."],["Is a self-drive possible?","Not recommended."],["Can I book a one-way?","Yes."],["Is it safe at night?","Avoid late drives."]],
 daysTitle="How a booking works", includesTitle="What a cab quote lists")
pln("darjeeling travel guide","Darjeeling travel guide","Plan a trip",
 "This guide gathers what first-time visitors ask: when to go, how to reach, where to stay, what to see and how long to spend.",
 "Darjeeling travel guide: best season, how to reach, where to stay, what to see and how long to spend. Links to detailed guides and a quote option.",
 [["When","March to May, Oct to Nov","Clear views"],["Reach","Bagdogra or NJP","Then drive"],["Stay","Town or tea estate","Pick a view"],["Days","3 to 5 nights","Plus add-ons"]],
 ["Choose dates and a stay style.","Pick a route length.","Plan arrival from Bagdogra or NJP.","Book sunrise and the toy train.","Add day trips."],
 ["Read the best-time and how-to-reach guides.","Book early in peak weeks.","Allow buffer for weather."],
 [["Is Darjeeling worth visiting?","Yes for views and heritage."],["How do I get there?","Fly or rail to the plains, then drive."],["Is it safe?","Generally yes."],["What to pack?","Layers."],["Do I need permits?","Not for Darjeeling itself."]],
 daysTitle="A simple planning path")
pln("darjeeling tour package under 10000","Darjeeling trip on a tight budget","Budget notes",
 "A very low budget is possible only for a short, simple trip: shared transport, basic stays, few paid activities. We do not quote unrealistic figures. Here is what is possible and what to skip.",
 "Darjeeling trip on a tight budget: what is realistic, what to cut, how to save and what to avoid. Be wary of figures that look too low.",
 [["Short stay","2N","Basic hotel"],["Shared transport","Jeeps and buses","Saves money"],["Skip","Private cars, extras","Optional"]],
 ["Choose off-peak dates.","Stay outside the centre.","Use shared jeeps for sightseeing.","Eat local.","Limit paid activities."],
 ["Check what the figure covers.","Ask about excluded fees.","Do not pay deposits to unknown sellers."],
 [["Is a low budget realistic?","For a basic short trip."],["What is excluded?","Often flights and some meals."],["Is it safe?","If basics are covered."],["Can you do it?","We'll tell you what fits your number."],["What to avoid?","Hidden charges."]],
 daysTitle="Saving without cutting corners", tipsTitle="Watch out for")

# ---------------- Seasonal ----------------
def sea(kw,h1,label,lede,desc,glance,days,tips,faqs,**k):
    add(kw,h1,label,lede,desc,glance,days,tips,faqs,"Seasonal",**k)
sea("darjeeling christmas new year package","Darjeeling at Christmas and New Year","Peak winter",
 "Christmas and New Year are among Darjeeling's busiest weeks. Mornings are cold and clear, rooms sell out early, and Tiger Hill is crowded.",
 "Darjeeling Christmas and New Year package: what to expect, how early to book, weather and a day plan. Written quote on WhatsApp.",
 [["Weather","Cold, often clear","Layers"],["Crowds","High","Book early"],["Events","Church services, markets","Local"]],
 [ARRIVE, "Sunrise at Tiger Hill; arrive early to beat queues.", "Churches and Mall decorations.", "New Year evening in town.", LEAVE],
 ["Book rooms months ahead.","Expect higher rates.","Carry heavy woollens."],
 [["When to book?","As soon as dates are fixed."],["Is it crowded?","Yes."],["Is snow possible?","Not guaranteed."],["Do roads close?","Sometimes."],["Are restaurants open?","Mostly; book dinner."]],
 daysTitle="A winter holiday plan")
sea("darjeeling summer vacation package","Darjeeling summer vacation package","April to June",
 "Darjeeling is a classic summer escape: mild days and cool nights while the plains bake. May and June are crowded with school holidays.",
 "Darjeeling summer vacation package: weather, crowds, best weeks and a family-friendly plan. Book early and ask for a written quote.",
 [["April","Mild, clearer","Less crowded"],["May","Busy","Book early"],["June","Warm then rain","Monsoon begins"]],
 [ARRIVE, "Sunrise and Ghum.", "Toy train and zoo.", "Tea estate and Mall.", "Mirik day trip.", LEAVE],
 ["Book months ahead for May.","Carry light layers and rain gear.","Start sightseeing early."],
 [["Is Darjeeling hot in summer?","Mild."],["Is it crowded?","Yes, May and June."],["Rain?","From June."],["Good for kids?","Yes."],["Best week?","Early April."]],
 daysTitle="A summer plan")
sea("darjeeling monsoon trip","Darjeeling in the monsoon","June to September",
 "Monsoon in Darjeeling means heavy rain, mist and lush greens. Views are often hidden and roads can be blocked, but it is quiet and cheaper.",
 "Darjeeling in the monsoon: what to expect, risks, what to see and how to plan flexibly. Quiet, green and flexible trips with a written quote.",
 [["Pros","Quiet, green, lower rates","Fewer crowds"],["Cons","Mist, landslides","Delays"],["Plan","Flexible dates","Buffer days"]],
 [ARRIVE, "Indoor sights on rainy days: zoo, museum, cafes.", "Tea estate in drizzle.", "Keep days free.", LEAVE],
 ["Book refundable stays.","Check road status.","Carry rain gear and spare shoes."],
 [["Is it safe?","With flexibility."],["Will I see mountains?","Not often."],["Is it cheaper?","Often."],["Do trains run?","Landslides can stop them."],["Is it worth it?","For quiet greens."]],
 daysTitle="A flexible monsoon plan")
sea("darjeeling durga puja holiday package","Darjeeling Puja holiday package","Puja holidays",
 "Durga Puja holidays send many Bengali families to the hills. Expect crowds, full hotels and good weather as the monsoon ends.",
 "Darjeeling Durga Puja holiday package: when to book, what to expect, crowds and a plan. Written quote on WhatsApp.",
 [["Timing","Late September to October","Check dates"],["Crowds","High","Book early"],["Weather","Clearing","Good views"]],
 [ARRIVE, "Sunrise early to beat the queue.", "Toy train and zoo.", "Tea estate and Mall.", LEAVE],
 ["Book months ahead.","Expect holiday rates.","Be flexible on timings."],
 [["When is the rush?","Puja week."],["Is weather good?","Often."],["Roads busy?","Yes."],["Is it good for families?","Yes."],["Hotels full?","Often."]],
 daysTitle="A Puja holiday plan")
sea("darjeeling snowfall tour package","Winter snow trips from Darjeeling","Snow add-ons",
 "If you want snow, plan a winter trip that includes Sandakphu or Sikkim's high areas. Snow is not guaranteed anywhere, so keep expectations flexible.",
 "Winter snow trips from Darjeeling: where snow is likelier, permits for Sikkim, safety and sample plans. Written quote on WhatsApp.",
 [["Sandakphu","Trek, winter","Experience needed"],["Sikkim","Tsomgo, Nathula","Permits"],["Darjeeling","Occasional","Not guaranteed"]],
 [ARRIVE, "Darjeeling sightseeing.", "Drive to Gangtok.", "Tsomgo or Nathula day trip if open.", "Return and depart."],
 ["Roads close after snowfall.","Permits and weather decide the day.","Pack serious winter gear."],
 [["Is snow guaranteed?","No."],["When is it likeliest?","December to February."],["Is it safe?","With guides."],["Permits?","For Sikkim high areas."],["Best add-on?","Sikkim."]],
 daysTitle="A winter snow plan")

# ---------------- Modifier ----------------
def mod(kw,h1,label,lede,desc,glance,days,tips,faqs,**k):
    add(kw,h1,label,lede,desc,glance,days,tips,faqs,"Modifier",**k)
mod("customised darjeeling tour package","Customised Darjeeling tour package","Built around you",
 "Every Darjeeling trip we plan starts from your dates, group and interests. Tell us what to include and what to leave out.",
 "Customised Darjeeling tour package: choose nights, stays, pace and add-ons. A written itinerary and quote within one working day.",
 [["Pace","Relaxed to full","Your choice"],["Stays","Hotel, homestay, estate","By budget"],["Add-ons","Gangtok, Kalimpong, trek","Optional"]],
 ["Share dates, group and interests.","Receive a draft itinerary.","Adjust stays, pace and add-ons.","Confirm in writing.","Receive driver and hotel details."],
 ["Be clear on must-sees.","Share mobility needs.","Mention budget ranges."],
 [["How custom can it be?","Highly."],["How long to reply?","One working day."],["Can I change later?","Terms apply."],["Can I join extras?","Yes."],["Is there a template?","We start from samples."]],
 daysTitle="How customising works")
mod("darjeeling private cab tour","Darjeeling private cab tour","Your own car",
 "A private cab gives you control over timing, stops and photo breaks. It is the usual choice for families and small groups.",
 "Darjeeling private cab tour: sightseeing, airport transfers and day routes with a driver. Written quote with timings on WhatsApp.",
 [["Transfer","Bagdogra or NJP","Fixed"],["Local","By the day","Agreed hours"],["Outstation","Mirik, Kalimpong","Per route"]],
 ["Pickup at the station or airport.","Local sightseeing with agreed stops.","Optional day trip.","Drop at departure point."],
 ["Agree start time and stops.","Ask about extra hours.","Share all passengers' needs."],
 [["Is the driver local?","Yes."],["Can we change plans?","Within the day's limits."],["Are tolls included?","Stated in quote."],["Can we stop for photos?","Yes."],["How many people fit?","Depends on vehicle."]],
 daysTitle="How a cab tour runs")
mod("darjeeling tour package with flight","Darjeeling tour package with flights","Including your flight",
 "Some travellers prefer one operator to handle flights as well. We can include air tickets to Bagdogra in the quote, with a clear note on what changes if the airline reschedules.",
 "Darjeeling tour package with flight: how flights are included, changes, baggage and timing. Ask for a quote that lists flights separately.",
 [["Flight","To Bagdogra","Listed separately"],["Hills","3N to 5N","Classic"],["Change terms","Per airline","Stated"]],
 ["Share departure city and dates.","Receive flight options.","Approve flights and the land trip.","Confirm and get tickets.","Receive driver details."],
 ["Check fare rules and baggage.","Allow time for the road leg.","Understand change fees."],
 [["Are flights included?","If you ask."],["Which airport?","Bagdogra."],["Can I book my own?","Yes."],["What if the flight changes?","We adjust the pickup."],["Is baggage included?","Per fare."]],
 daysTitle="How flights are handled")
mod("darjeeling tour package with hotel","Darjeeling package with hotel stay","Stays included",
 "Choosing hotels is half the trip. We shortlist stays by view, location and budget and put them in the quote by name.",
 "Darjeeling tour package with hotel: how we pick stays, view rooms, location and inclusions. Hotel names and room types listed in your quote.",
 [["Budget","Simple, central","Walkable"],["Mid","Views, services","Comfort"],["Premium","Heritage, tea estates","Atmosphere"]],
 ["Tell us your budget and must-haves.","Receive two or three hotel options.","Choose and confirm.","Get a voucher with room details."],
 ["Check room category.","Ask about heating and hot water.","Confirm meals."],
 [["Are names shared?","Yes."],["Can I pick?","Yes."],["Are heaters included?","Ask."],["Is breakfast included?","Usually."],["Can I change?","Terms apply."]],
 daysTitle="How we choose stays")
mod("darjeeling tour package book on whatsapp","Book a Darjeeling trip on WhatsApp","Chat to plan",
 "Everything is arranged by chat: dates, route, hotels and quote. No forms, no account. A specialist replies within one working day.",
 "Book a Darjeeling trip on WhatsApp: what to send, how quotes work and what happens after you confirm. Start a chat with our team.",
 [["Step 1","Send dates and group","One message"],["Step 2","Receive itinerary","Within a working day"],["Step 3","Confirm in writing","Pay as stated"]],
 ["Message with dates, starting city, group size and interests.","We send a draft itinerary and written quote.","Adjust together.","Confirm, pay as agreed, and get vouchers.","Stay in touch on WhatsApp during the trip."],
 ["Mention budget range.","Share ages and mobility needs.","Save the chat for reference."],
 [["Is booking only by chat?","We confirm in writing too."],["Do you take payments online?","We state the method in the quote."],["Is there a form?","No."],["How fast is a reply?","Within one working day."],["Can I call?","Yes."]],
 daysTitle="How booking on WhatsApp works", ask="Hello Darjeeling Tours, I’d like to plan a Darjeeling trip. Dates: ... Starting city: ... Travellers: ...")

want = {r[1] for r in plan.values() if r[5] == 'New page'}
got = {p['title'] and k for p in PAGES for k in plan if plan[k][6].lstrip('/') == p['slug']}
missing = want - got
assert not missing, missing
slugs = [p['slug'] for p in PAGES]; assert len(slugs) == len(set(slugs))
for p in PAGES:
    assert len(p['title']) <= 65 and len(p['description']) <= 160, (p['slug'], len(p['title']), len(p['description']))
    assert len(p['faqs']) >= 4
out = "// Generated by scripts/gen-seo-pages.py from seo/keyword-plan.csv. Do not edit by hand. No prices: quotes are written, on WhatsApp.\nimport type { IntentPage } from \"./intent-pages\"\n\nexport const SEO_PAGES: IntentPage[] = " + json.dumps(PAGES, indent=1, ensure_ascii=False) + "\n"
(root/'lib/seo-pages-data.ts').write_text(out)
print(len(PAGES), 'pages')
