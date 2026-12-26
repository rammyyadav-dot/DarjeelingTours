import { BHUTAN_DAYS, BHUTAN_PLANS } from "./bhutan-plans"
import { BHUTAN_INDIA_ORIGINS, BHUTAN_INDIA_PLANS } from "./bhutan-india-plans"
import photos from "./bhutan-photos.json"

export const BHUTAN_HUB="/bhutan-tour-packages"
export const BHUTAN_INDIA_HUB=BHUTAN_HUB+"/from-india"
export const BHUTAN_CATEGORIES=[
 ["classic","Classic & heritage"],["comfort","Family, honeymoon & luxury"],["spiritual","Pilgrimage & festivals"],
 ["nature","Wildlife & nature"],["trek","Walking & trekking"],["adventure","Adventure & experiences"],
] as const
export type BhutanOrigin={city:string;state:string;airport:string;connection:string;preferences:string}
export const bhutanIndiaOrigins:BhutanOrigin[]=BHUTAN_INDIA_ORIGINS.map(([city,state,airport,connection,preferences])=>({city,state,airport,connection,preferences}))
type Category=typeof BHUTAN_CATEGORIES[number][0]
type PhotoKey=keyof typeof photos
type Pace="Easy"|"Moderate"|"Challenging"
export type BhutanDay={day:number;overnight:string|null;text:string}
export type BhutanProduct={id:string;slug:string;name:string;category:Category;pace:Pace;image:PhotoKey;audience:string;intro:string;days:number;nights:number;itinerary:BhutanDay[];stops:{name:string;nights:number}[];seoTitle:string;description:string;region:string;season:string;stay:string;guidance:string;gateway:string;border:boolean;origin?:BhutanOrigin;baseSlug?:string;bespoke?:string}
export const BHUTAN_ENTRY="Visitors need a Bhutan visa or permit according to citizenship. Most non-Indian nationals need a visa in advance; Bangladesh and Maldives have separate processes. Indian citizens require an entry permit, rather than a visa; use a valid Indian passport or voter ID. Under-18 Indian nationals may use a passport or birth certificate and must travel with their legal guardian. Reconfirm documentation and fees for every traveller before payment."
export const BHUTAN_SDF="Bhutan Tourism's published SDF as checked 27 December 2026 is Nu./INR 1,200 per night for Indian adults, generally USD 100 per night for other adults; distinct concessions may apply by citizenship. Ages 6 to under 12 generally pay half and under 6 are exempt. Most visa-required visitors also pay a non-refundable USD 40 application fee. These are government charges, not our package price; reconfirm by citizenship, travel dates and any applicable exemptions, particularly for trips from September 2027 onward."
export const BHUTAN_GUIDE="Bhutan requires a Department of Tourism-certified guide for visitors travelling beyond the designated border towns, and approved accommodation or campsites. All treks require an accredited guide or operator and park entry permits where applicable. We help confirm arrangements before booking."
export const BHUTAN_GUIDANCE=[
 ["Official Bhutan travel FAQs & SDF","https://bhutan.travel/faqs"],["Visa and entry permit","https://bhutan.travel/visa"],["Official immigration portal","https://immi.gov.bt"],
 ["Getting to Bhutan","https://bhutan.travel/visit"],["Certified tourism services","https://services.bhutan.travel/"],["Official festival guidance","https://bhutan.travel/journal/editorial/bhutan-s-astounding-festivals"],["Official adventure guidance","https://bhutan.travel/adventure-experiences"],
] as const
const categories:Record<Category,{season:string;stay:string;guidance:string}>={
 classic:{season:"March–May and September–November are often comfortable for sightseeing; winter and summer can also work with route flexibility",stay:"Approved hotels or homestays, with room and meal arrangements confirmed in writing",guidance:"Confirm road and mountain-pass conditions, temple openings and suitable distances with your guide. Some interiors have religious access or photography restrictions."},
 comfort:{season:"Spring and autumn are popular; monsoon and winter holidays require flexible logistics and weather alternatives",stay:"Approved comfort, boutique, family or premium hotels, with the selected tier and exact rooms confirmed",guidance:"Confirm group ages, accessibility, step-free routes, hotel facilities, meals and private transport. Spa or wellness facilities are optional and suitability is individual."},
 spiritual:{season:"Spring and autumn often suit temple visits; festivals follow their own confirmed calendar, with no dates guaranteed",stay:"Approved hotels or guest stays selected for comfort and proximity to planned visits",guidance:"Respect religious customs, modest dress, guide advice and photography or faith-specific access. No private ceremony or religious event is guaranteed."},
 nature:{season:"March–May and September–November for many trails, winter for potential crane watching; monsoon affects roads and visibility",stay:"Approved lodges and hotels suited to the route and individual preferences",guidance:"Stay on approved paths, observe wildlife from a safe distance and do not feed or disturb it. Confirm national-park permits, guide arrangements and weather. Sightings never guaranteed."},
 trek:{season:"Typically spring and autumn for higher trekking routes; safe trail conditions, campsite approvals and permits must be confirmed",stay:"Approved hotels, lodges or permitted campsites with accredited trekking support as specified",guidance:"High-altitude treks require medical fitness assessment, a conservative acclimatisation plan, a qualified guide, appropriate insurance including altitude and evacuation, approved camps and a safe turnaround or rest plan. Extra days may be necessary. Do not proceed when conditions, symptoms or access make it unsafe."},
 adventure:{season:"Spring and autumn often suit outdoor pursuits; specific activity windows depend on weather and certified operators",stay:"Approved hotels or locally arranged lodging according to the final programme",guidance:"Adventure is optional and requires confirmed approved operators, equipment, weather, individual eligibility and activity-specific insurance; replace unsafe activities with a guide-led alternative."}
}
const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")
const fit=(s:string,n=157)=>s.length<=n?s:s.slice(0,n+1).replace(/\s+\S*$/,"").replace(/[;,:\s]+$/,"")+"."
const daysByKey=Object.fromEntries(BHUTAN_DAYS.trim().split("\n").map(line=>{const [key,overnight,text]=line.split("|");return [key,{overnight:overnight==="Depart"?null:overnight,text}]})) as Record<string,Omit<BhutanDay,"day">>
function stopsOf(itinerary:BhutanDay[]){const stops:BhutanProduct["stops"]=[];for(const d of itinerary){if(!d.overnight)continue;if(stops.at(-1)?.name===d.overnight)stops[stops.length-1].nights++;else stops.push({name:d.overnight,nights:1})}return stops}
function regionOf(stops:BhutanProduct["stops"]){const names=stops.map(s=>s.name);return names.includes("Trashigang")?"Eastern, central & western Bhutan":names.includes("Bumthang")?"Western & central Bhutan":names.includes("Phobjikha")?"Western valleys & Phobjikha":names.includes("Haa")?"Paro & Haa Valley":names.includes("Punakha")?"Western Bhutan: Paro, Thimphu & Punakha":names.includes("Thimphu")?"Paro & Thimphu":"Paro Valley"}
export const bhutanProducts:BhutanProduct[]=BHUTAN_PLANS.trim().split("\n").map((line,i)=>{
 const [rawCategory,name,rawPace,rawImage,audience,intro,program]=line.split("|")
 const category=rawCategory as Category,pace=rawPace as Pace,image=rawImage as PhotoKey
 const keys=program.split(","),itinerary=keys.map((k,index)=>({...daysByKey[k],day:index+1})),stops=stopsOf(itinerary),days=itinerary.length,nights=days-1
 const border=keys[0]==="AB",gateway=border?"Phuentsholing land border":"Paro (PBH)",region=regionOf(stops),c=categories[category]
 const season=/Winter|Crane Watching/.test(name)?"Winter enquiry; crane presence, roads and visitor access vary":/Monsoon|Summer/.test(name)?"June–September enquiry; rainfall, road access and mountain visibility may require alternative plans":c.season
 const guidance=c.guidance+" "+BHUTAN_GUIDE+(pace!=="Challenging"&&category!=="trek"&&keys.includes("P2")?" Tiger’s Nest is a steep hike; choose the lower alternative if medically or physically unsuitable.":"")
 const seoTitle=name.length<=44?name+" | Bhutan Holidays":name
 return {id:"BHT-"+String(i+1).padStart(3,"0"),slug:slugify(name),name,category,pace,image,audience,intro,days,nights,itinerary,stops,seoTitle,description:fit(name+": "+days+"-day guided Bhutan itinerary via "+gateway+". "+intro),region,season,stay:c.stay,guidance,gateway,border}
})
export const indiaBhutanProducts:BhutanProduct[]=(()=>{
 const result:BhutanProduct[]=[];let origin:BhutanOrigin|undefined
 for(const line of BHUTAN_INDIA_PLANS.trim().split("\n")){
  if(!line.includes("|")){origin=bhutanIndiaOrigins.find(o=>o.city===line);continue}
  if(!origin)throw new Error("Unknown Bhutan origin")
  const [num,title,place,bespoke]=line.split("|"),base=bhutanProducts[Number(num)-1],name=title+" from "+origin.city
  const itinerary=base.itinerary.map(d=>({...d})),offset=itinerary.map(d=>d.overnight).lastIndexOf(place)
  if(offset<0)throw new Error("Invalid extension location "+name)
  itinerary.splice(offset+1,0,{day:0,overnight:place,text:bespoke})
  itinerary[0].text="From "+origin.city+", reach "+base.gateway+" via separately confirmed transport; "+itinerary[0].text[0].toLowerCase()+itinerary[0].text.slice(1)
  itinerary[itinerary.length-1].text+=(base.border?" Confirm your onward India road or rail/air connection toward ":" Confirm your separately quoted onward flight connections toward ")+origin.city+"."
  itinerary.forEach((d,i)=>d.day=i+1)
  const stops=stopsOf(itinerary),days=itinerary.length,nights=days-1
  const intro=base.intro+" This "+days+"-day land edition adds a dedicated "+place+" day and departure planning from "+origin.city+", with a personal INR quotation."
  const description=fit(name+": "+days+"-day guided itinerary via "+base.gateway+"; "+stops.slice(0,3).map(s=>s.name).join(", ")+". Entry permit, SDF and INR quote guidance.")
  result.push({...base,id:"BHI-"+String(result.length+1).padStart(3,"0"),name,slug:slugify(name),seoTitle:name,description,intro,itinerary,stops,days,nights,origin,baseSlug:base.slug,bespoke})
 }
 return result
})()
export const allBhutanProducts=[...bhutanProducts,...indiaBhutanProducts]
export const bhutanBySlug=(slug:string)=>allBhutanProducts.find(p=>p.slug===slug)
export const bhutanPath=(p:BhutanProduct)=>BHUTAN_HUB+"/"+p.slug
export const bhutanShareKey=(p:BhutanProduct)=>"bhutan-"+p.slug
export const bhutanCategory=(p:BhutanProduct)=>BHUTAN_CATEGORIES.find(c=>c[0]===p.category)![1]
export function bhutanPhoto(key:PhotoKey,width=1600){
 const {base,alt,source}=photos[key]
 const src=(w:number)=>base+"?auto=format&fit=crop&w="+w+"&h="+Math.round(w*.625)+"&q=82"
 return {src:src(width),srcSet:[480,900,1600].map(w=>src(w)+" "+w+"w").join(", "),alt,source}
}
export function bhutanGallery(p:BhutanProduct){
 const a:PhotoKey[]=[p.image],names=p.stops.map(s=>s.name)
 if(names.includes("Paro"))a.push("paro","parobridge","tiger")
 if(names.includes("Phobjikha"))a.splice(1,0,"phobjikha","gangtey")
 if(names.includes("Punakha"))a.splice(1,0,"punakha","punakhavalley")
 if(names.includes("Bumthang"))a.splice(1,0,"bumthang")
 if(names.includes("Thimphu"))a.push("dzong","thimphu")
 if(names.includes("Haa"))a.push("paroland")
 return [...new Set(a)].slice(0,3).map(k=>bhutanPhoto(k))
}
export const relatedBhutan=(p:BhutanProduct)=>(p.origin?indiaBhutanProducts.filter(x=>x.origin?.city===p.origin?.city):bhutanProducts.filter(x=>x.category===p.category)).filter(x=>x.slug!==p.slug).sort((a,b)=>Number(b.image===p.image)-Number(a.image===p.image)||Math.abs(a.days-p.days)-Math.abs(b.days-p.days)).slice(0,3)
export function sdfEstimate(p:BhutanProduct){return "Illustrative adult SDF for "+p.nights+" chargeable Bhutan nights at the published rates: INR "+(1200*p.nights).toLocaleString("en-IN")+" for an Indian citizen, or typically USD "+(100*p.nights).toLocaleString("en-US")+" for other adults, before applicable concessions. Not a package price; confirm citizenship, dates, age and official fee at booking."}
export const quoteLines=(p:BhutanProduct)=>[
 "Proposed "+p.nights+" nights in "+p.stay.toLowerCase()+".",
 "Certified local guide and appropriate private vehicle/driver within Bhutan, itemised by the confirmed route.",
 "Entry visa or permit assistance, government SDF and any park or monument fees clearly itemised in writing.",
 p.category==="trek"?"Accredited trekking guide/operator, approved camps, meals, equipment, support and insurance requirements as agreed.":p.category==="nature"?"Guide-led conservation and ethical nature visits when confirmed.":"Guided cultural sightseeing, agreed meals and optional experiences only as specified.",
 "Regional transfers, confirmed supplier terms and a clear written quotation before payment."
]
export const notIncluded=[
 "International flights, India-side flights or railway/road connections and extra transit nights outside Bhutan unless separately itemised.",
 "Visa, Sustainable Development Fee (SDF), park/monument entry, unlisted meals and optional activities unless explicitly priced in the quote.",
 "Personal expenses, insurance, rescue and medical costs, weather-related schedule changes or extra overnight stays unless covered in the written quote."
]
export function bhutanFaqs(p:BhutanProduct):[string,string][]{
 return [
 [`What makes the ${p.name} special?`,p.intro+(p.bespoke?" "+p.bespoke+".":"")],
 ["How many days and where do we stay?",`${p.days} days / ${p.nights} nights. Proposed overnight route: ${p.stops.map(s=>s.name+" ("+s.nights+"N)").join(" → ")}. Final property and room availability is confirmed separately.`],
 [p.origin?`How do I reach Bhutan from ${p.origin.city}?`:"How do I reach Bhutan?",(p.origin?p.origin.connection+" ":"Compare currently operating flights to Paro or a separately arranged India-side border connection. ")+"This land programme starts and ends at "+p.gateway+"; international and India-side connections or additional transit nights are separately quoted."],
 ["Do I need a visa or entry permit?",BHUTAN_ENTRY],
 ["How much does Bhutan's Sustainable Development Fee cost?",BHUTAN_SDF+" "+sdfEstimate(p)],
 ["Do I need a certified Bhutanese guide?",BHUTAN_GUIDE],
 ["When is the best time for this tour?",p.season+". Verify current road, trail, festival and operator availability."],
 ["Can we tailor the itinerary, accommodation and meals?",p.origin?p.origin.preferences+" We confirm each request with our local suppliers.":"Yes. Share hotel class, room mix, food, preferred language, group ages and mobility; special arrangements require confirmation."],
 ["How physically demanding is the programme?",p.pace+" proposed pace. "+p.guidance],
 ["How much is the holiday and how can I book?","Price on request. Ask for a land-only or separately itemised land-plus-transport estimate in your preferred supported currency; review guide, hotel, transport, SDF, taxes, activity fees, cancellation and insurance terms before accepting. No live availability or confirmed departure is advertised."],
 ]
}
