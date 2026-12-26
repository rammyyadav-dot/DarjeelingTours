import { NEPAL_PLANS } from "./nepal-plans"
import photos from "./nepal-photos.json"
import { INDIA_ORIGINS, INDIA_PLANS } from "./nepal-india-plans"

export const NEPAL_HUB = "/nepal-tour-packages"
export const NEPAL_INDIA_HUB = NEPAL_HUB+"/from-india"
export type NepalOrigin = {city:string;state:string;airport:string;connection:string;preferences:string}
export const nepalIndiaOrigins:NepalOrigin[]=INDIA_ORIGINS.map(([city,state,airport,connection,preferences])=>({city,state,airport,connection,preferences}))
export const INDIA_ENTRY = "Indian citizens do not need a Nepal visa. For air travel between India and Nepal, carry a valid Indian passport or original photo voter ID issued by the Election Commission. Aadhaar, PAN and downloaded voter-ID copies are not accepted. Confirm documents for children, non-Indian nationals and any border itinerary separately."
export const NEPAL_CATEGORIES = [
  ["classic", "Classic & heritage"], ["comfort", "Family, honeymoon & luxury"],
  ["trek", "Trekking & Himalayan trails"], ["wildlife", "Wildlife & nature"],
  ["spiritual", "Pilgrimage & spirituality"], ["adventure", "Adventure & experiences"],
] as const
type Category = typeof NEPAL_CATEGORIES[number][0]
type PhotoKey = keyof typeof photos
type Pace = "Easy" | "Moderate" | "Challenging"
export type NepalDay = { day:number; overnight:string|null; text:string }
export type NepalProduct = {
  id:string; slug:string; name:string; category:Category; pace:Pace; image:PhotoKey; audience:string; intro:string
  nights:number; days:number; itinerary:NepalDay[]; stops:{name:string;nights:number}[]; seoTitle:string; description:string
  region:string; season:string; stay:string; guidance:string; gateway:string; origin?:NepalOrigin; baseSlug?:string; bespoke?:string
}
const routes: Record<Category,{season:string;stay:string;guidance:string}> = {
  classic:{season:"October–April for comfortable sightseeing; spring and autumn generally offer clear views",stay:"Hotels, heritage properties or locally hosted lodges as stated in the quote",guidance:"Heritage opening times, road conditions, accessibility and ceremonies vary. Mountain visibility is never guaranteed."},
  comfort:{season:"September–April, with flexible arrangements for the summer monsoon and winter mornings",stay:"Comfort or premium hotels, family rooms and select resorts subject to availability",guidance:"Share ages, dietary and accessibility requirements, preferred hotel category and room configuration. Optional experiences require supplier confirmation."},
  trek:{season:"March–May and September–November are typical trekking windows; high routes and passes are weather dependent",stay:"Gateway hotels and mountain teahouses, lodges or locally arranged camps as the route requires",guidance:"Use an appropriately licensed local trekking guide, confirm TIMS and conservation/restricted-area permits, assess fitness and altitude suitability with a qualified clinician, and arrange insurance covering the planned altitude and evacuation. Add acclimatisation or descent days whenever needed; no pass or high viewpoint is guaranteed."},
  wildlife:{season:"October–April is generally comfortable; summer heat and monsoon may limit access",stay:"Locally selected nature lodges and gateway hotels",guidance:"Licensed park access and naturalist activities depend on park rules, conditions and age requirements. Wildlife sightings are not guaranteed. No animal rides, feeding or close-contact guarantees."},
  spiritual:{season:"October–March for lower-elevation pilgrimage; higher-altitude sites need route-specific weather checks",stay:"Hotels or simple lodges chosen for proximity, comfort and meal requirements",guidance:"Check temple access by faith, local customs, festival dates, prayer arrangements and walking requirements. High-altitude sites require health and road suitability checks."},
  adventure:{season:"Generally spring and autumn; activity-specific operating windows must be confirmed",stay:"Hotels, lodges or outfitter-arranged stays according to the activity",guidance:"All adventure activities are optional and contingent on licensed local operators, weather, equipment checks and individual eligibility. Insurance should cover the intended activities and evacuation."},
}
const regionNames:Record<PhotoKey,string> = {
  kathmandu:"Kathmandu Valley",boudha:"Kathmandu Valley",bhaktapur:"Kathmandu Valley",pokhara:"Pokhara & central Nepal",fishtail:"Annapurna & Himalayan foothills",
  chitwan:"Terai wildlife & nature",everest:"Everest / Khumbu",khumbu:"Everest / Solu & Khumbu",annapurna:"Annapurna foothills",langtang:"Langtang & mountain Nepal",
  mustang:"Lower Mustang",uppermustang:"Upper Mustang",lumbini:"Lumbini & Terai",lumbini2:"Lumbini & Terai",manaslu:"Manaslu region",pashupati:"Kathmandu sacred sites",janakpur:"Janakpur & Mithila",bardia:"Bardia & western Terai",
}
const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")
const fitDescription=(s:string,n=158)=>s.length<=n?s:s.slice(0,n+1).replace(/\s+\S*$/,"").replace(/[;,:\s]+$/,"")+"."

export const nepalProducts:NepalProduct[]=NEPAL_PLANS.split("\n").map((line,index)=>{
  const [rawCategory,name,rawPace,rawImage,audience,intro,program]=line.split("|")
  const category=rawCategory as Category,pace=rawPace as Pace,image=rawImage as PhotoKey
  const itinerary=program.split("^").map((step,i)=>{const [place,text]=step.split("~");return {day:i+1,overnight:place==="Depart"?null:place,text}})
  const stops:{name:string;nights:number}[]=[]
  itinerary.forEach(d=>{if(!d.overnight)return;if(stops.at(-1)?.name===d.overnight)stops[stops.length-1].nights++;else stops.push({name:d.overnight,nights:1})})
  const days=itinerary.length,nights=days-1
  const route=routes[category]
  const seoTitle=name.length<=44?(name+" | Nepal Holidays"):name.length<=60?name:fitDescription(name,59).replace(/\.$/,"")
  const description=fitDescription(`${name}: ${days}-day private or guided itinerary. ${intro}`)
  const high=pace==="Challenging"||/Muktinath|Helicopter/.test(name)
  const restricted=/Upper Mustang|Manaslu|Tsum Valley|Kanchenjunga|Phoksundo/.test(name)
  const guidance=route.guidance+(high&&category!=="trek"?" Discuss altitude and health suitability with a clinician; never commit to an ascent or high landing if unsafe.": "")+(restricted?" Confirm restricted-area entry and trekking requirements with the Nepal Department of Immigration and a registered local agency before accepting any quote.":"")
  const region=/Kanchenjunga|Koshi Tappu|Ilam/.test(name)?"Eastern Nepal":/Shuklaphanta|Bardia/.test(name)?"Western Terai":/Shey Phoksundo/.test(name)?"Dolpo & western Nepal":regionNames[image]
  const season=name.includes("Monsoon")?"June–September enquiry; road closures, rain and limited mountain visibility require flexible dates":name.includes("Winter")?"December–February; lowland and city stays, cold nights and fog possible":route.season
  return {id:"NPL-"+String(index+1).padStart(3,"0"),slug:slugify(name),name,category,pace,image,audience,intro,days,nights,itinerary,stops,seoTitle,description,region,season,stay:route.stay,guidance,gateway:"Kathmandu (KTM)"}
})
// A city programme extends a locally authored land itinerary with a named, bespoke day.
export const indiaNepalProducts:NepalProduct[]=(()=>{
 const products:NepalProduct[]=[]; let origin:NepalOrigin|undefined
 for(const row of INDIA_PLANS.split("\n")){
  if(!row.includes("|")){origin=nepalIndiaOrigins.find(o=>o.city===row);continue}
  if(!origin)throw new Error("Unknown India departure market")
  const [number,title,place,bespoke]=row.split("|")
  const base=nepalProducts[Number(number)-1],name=title+" from "+origin.city
  const itinerary=base.itinerary.map(d=>({...d}))
  const offset=base.slug==="kathmandu-bhaktapur-nagarkot-escape"?itinerary.length-2:itinerary.map(d=>d.overnight).lastIndexOf(place)
  if(offset<0&&base.slug!=="kathmandu-bhaktapur-nagarkot-escape")throw new Error("Missing extension stop: "+name)
  itinerary.splice(offset<0?itinerary.length-1:offset+1,0,{day:0,overnight:place,text:bespoke})
  itinerary[0].text="From "+origin.city+", reach Kathmandu on separately confirmed transport; "+itinerary[0].text.charAt(0).toLowerCase()+itinerary[0].text.slice(1)
  itinerary[itinerary.length-1].text="Transfer for your separately booked or quoted onward journey to "+origin.city+"; check connection and airport reporting times"
  itinerary.forEach((d,i)=>d.day=i+1)
  const stops:NepalProduct["stops"]=[]
  for(const d of itinerary){if(!d.overnight)continue;if(stops.at(-1)?.name===d.overnight)stops[stops.length-1].nights++;else stops.push({name:d.overnight,nights:1})}
  const days=itinerary.length,nights=days-1
  const route=stops.map(s=>s.name).filter((v,i,a)=>a.indexOf(v)===i).join(", ")
  const intro=base.intro+" This "+days+"-day departure edition adds a dedicated "+place+" day, with "+origin.city+" connection planning and a personal INR quotation."
  const description=fitDescription(name+": "+days+"-day tailor-made Nepal itinerary via "+route+". Day-by-day plan, India travel guidance and INR quote.")
  products.push({...base,id:"NPI-"+String(products.length+1).padStart(3,"0"),name,slug:slugify(name),seoTitle:name,description,intro,itinerary,stops,days,nights,origin,baseSlug:base.slug,bespoke})
 }
 return products
})()
export const allNepalProducts=[...nepalProducts,...indiaNepalProducts]
export const nepalBySlug=(slug:string)=>allNepalProducts.find(p=>p.slug===slug)
export const nepalPath=(p:NepalProduct)=>NEPAL_HUB+"/"+p.slug
export const nepalShareKey=(p:NepalProduct)=>"nepal-"+p.slug
export const nepalCategory=(p:NepalProduct)=>NEPAL_CATEGORIES.find(c=>c[0]===p.category)![1]
export function nepalPhoto(key:PhotoKey,width=1600) {
 const {base,alt,source}=photos[key]
 const picture=(w:number)=>base+"?auto=format&fit=crop&w="+w+"&h="+Math.round(w*.625)+"&q=82"
 return {src:picture(width),srcSet:[480,900,1600].map(w=>picture(w)+" "+w+"w").join(", "),alt,source}
}
const galleryFallback:Record<Category,PhotoKey[]> = {
 classic:["kathmandu","pokhara","bhaktapur"], comfort:["pokhara","fishtail","kathmandu"],
 trek:["khumbu","annapurna","fishtail"], wildlife:["chitwan","bardia","pokhara"],
 spiritual:["boudha","pashupati","lumbini"],adventure:["pokhara","fishtail","kathmandu"]
}
export function nepalGallery(p:NepalProduct) {
 const extra:PhotoKey[]=[]
 const stopText=p.stops.map(s=>s.name).join(" ")
 if(/Kathmandu/.test(stopText))extra.push("kathmandu")
 if(/Pokhara/.test(stopText))extra.push("pokhara")
 if(/Chitwan/.test(stopText))extra.push("chitwan")
 if(/Lumbini/.test(stopText))extra.push("lumbini")
 if(/Namche|Lukla/.test(stopText))extra.push("khumbu","everest")
 if(/Jomsom|Kagbeni|Lo Manthang/.test(stopText))extra.push("mustang","uppermustang")
 return [...new Set([p.image,...extra,...galleryFallback[p.category]])].slice(0,3).map(k=>nepalPhoto(k))
}
export const relatedNepal=(p:NepalProduct)=>(p.origin?indiaNepalProducts.filter(x=>x.origin?.city===p.origin?.city):nepalProducts.filter(x=>x.category===p.category)).filter(x=>x.slug!==p.slug).sort((a,b)=>Number(b.image===p.image)-Number(a.image===p.image)||Math.abs(a.days-p.days)-Math.abs(b.days-p.days)).slice(0,3)
export const NEPAL_GUIDANCE = [
 ["Nepal Tourism Board","https://ntb.gov.np/places-to-go"],
 ["Nepal Immigration: entry and visa","https://immigration.gov.np/eta-visa-nepal"],
 ["Guided trekking and TIMS","https://ntb.gov.np/en/plan-your-trip/before-you-come/tims-card"],
 ["Restricted routes and permit rules","https://immigration.gov.np/trekking-route-and-permit-fee"],
 ["Nepal seasonal guidance","https://ntb.gov.np/en/plan-your-trip/about-nepal/climate"],
] as const
export const quoteLines=(p:NepalProduct)=>[
 `Proposed ${p.nights} nights of ${p.stay.toLowerCase()}, according to the final room and route plan.`,
 "Arrival and departure transfers, regional transport and itinerary guiding when itemised in the written quote.",
 p.category==="trek"?"Licensed local trekking guide, porter arrangements, required permits and lodge meals if specifically agreed.":p.category==="wildlife"?"Licensed naturalist, park entry and approved safari arrangements when specified.":p.category==="spiritual"?"Site visits and local guides; ceremony, temple fees and dietary arrangements only if confirmed.":"Sightseeing, local guide and optional experiences selected in your final package.",
 "Route-planning support, local supplier coordination and written terms before payment."
]
export const notIncluded=[
 "International and domestic flights, visa/permit fees and airport taxes unless explicitly itemised.",
 "Unlisted meals, site tickets, optional activities, premium room upgrades and personal expenses.",
 "Insurance, emergency medical/rescue expenses, extra days or changes due to weather, road or flight disruption unless specifically covered.",
 "Gratuities and arrangements not named in the accepted written quote."
]
export function nepalFaqs(p:NepalProduct):[string,string][] {
 return [
 [`What makes the ${p.name} special?`,p.intro+(p.origin?" "+p.bespoke+". The land programme starts and ends in Kathmandu.":" The proposed land programme starts and ends in Kathmandu.")],
 [`How many days and where will I stay?`,`${p.days} days / ${p.nights} nights. The proposed route is ${p.stops.map(s=>s.name+" ("+s.nights+"N)").join(" → ")}. Hotel/lodge names and room types are confirmed in your written quote.`],
 p.origin?[`How do I reach Nepal from ${p.origin.city}?`,p.origin.connection+" The itinerary duration counts the Nepal land programme; extra India transit nights and flights are quoted separately."]:["Can I travel from outside India?","Yes. This land itinerary starts at Kathmandu; tell us your home city, country, citizenship and dates so we can identify appropriate transport and entry requirements. International travel is separate unless quoted. Nepal visa on arrival is available to eligible nationals; Indian citizens do not need a Nepal visa but must carry accepted identification. Check official immigration instructions before travel."],
 ...(p.origin?[
  ["Do Indian citizens need a visa or passport for Nepal?",INDIA_ENTRY],
  [`Can I get a quote including flights from ${p.origin.city}?`,"Yes, ask for separate land-only and land-plus-air estimates in INR. Actual ticket availability, baggage rules, taxes, transfers and cancellation terms are confirmed in writing; no fixed fare is promised."],
  ["Can meals and guiding be adapted for travellers from India?",p.origin.preferences+" Please specify requirements at enquiry; we confirm locally rather than promise every request."],
 ] as [string,string][]:[]),
 ["When should I travel?",p.season+". We confirm current conditions, access, opening times and operator availability before booking."],
 ["What is the required fitness and how are activities organised?",`${p.pace} proposed pace; individual suitability is assessed separately. ${p.guidance}`],
 ["Can the route, accommodation and meals be personalised?","Yes. Share your preferred hotel tier, room type, dietary requirements, mobility, language and group composition. Special arrangements are confirmed with suppliers rather than assumed."],
 ["What does the trip cost and how do I book?","Price on request in your preferred quotation currency where supported. Tell us dates, party size, travel origin and preferences. Review the itemised quote, cancellation terms and supplier availability before accepting. No confirmed departures, rates or online payments are advertised here."],
 ]
}
