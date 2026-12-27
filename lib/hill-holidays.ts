import {HILL_DAYS,HILL_PLANS} from "./hill-plans"
import {HILL_INDIA_ORIGINS} from "./hill-india-plans"
export const HILL_HUB="/darjeeling-sikkim-tour-packages"
export const HILL_INDIA_HUB=HILL_HUB+"/from-india"
export const HILL_CATEGORIES=[["classic","Classic & heritage"],["comfort","Couples, families & premium"],["spiritual","Pilgrimage & culture"],["nature","Gardens & nature"],["experiences","Tea, food & photography"]] as const
export type HillOrigin={city:string;state:string;airport:string;connection:string;preferences:string}
export const hillIndiaOrigins:HillOrigin[]=HILL_INDIA_ORIGINS.map(([city,state,airport,connection,preferences])=>({city,state,airport,connection,preferences}))
type Category=typeof HILL_CATEGORIES[number][0]
const photos={
 tea:["1765419102897-0f2328de11e2","Green tea terraces in the Darjeeling hills"],
 train:["1671711847762-b8308b444a42","Heritage railway locomotive in the Himalayan hills"],
 ridge:["1615462067592-d7ae31015538","Snow-covered Kanchenjunga ridge"],
 town:["1622308644420-b20142dc993c","Hill town above valley clouds"],
 lake:["1585914285280-72bae40d4b3a","A Himalayan glacial lake beneath mountains"],
 buddha:["1634400001131-d04275db2076","Buddha statue above a Sikkim hillside"],
 monks:["1515747802812-e9226ae7e01b","Monks beneath prayer flags"],
 road:["1632407575668-c956f851c3d7","A winding Himalayan ridge road"],
 valley:["1633323773493-1e1e04780167","Cloud above a Himalayan valley village"]
} as const
type PhotoKey=keyof typeof photos
type Pace="Easy"|"Moderate"|"Challenging"
export type HillDay={day:number;overnight:string|null;text:string}
export type HillProduct={id:string;slug:string;name:string;category:Category;pace:Pace;image:PhotoKey;audience:string;intro:string;days:number;nights:number;itinerary:HillDay[];stops:{name:string;nights:number}[];seoTitle:string;description:string;region:string;season:string;stay:string;guidance:string;gateway:string;origin?:HillOrigin;baseSlug?:string;bespoke?:string}
export const HILL_ENTRY="Indian citizens entering ordinary Sikkim tourist areas generally do not require the foreign visitor entry permit. Foreign nationals require the applicable Sikkim entry PAP/RAP (historically called ILP) in addition to lawful India entry; some nationalities and OCI travellers face special rules. Confirm current eligibility, documentation and permits before payment."
export const HILL_PERMITS="Restricted areas including Tsomgo require separate official permits and a registered operator. Foreign visitors may only travel as far as Tsomgo on that axis; Nathula and Gurudongmar are not included here. Tsomgo is a high-altitude outing and is conditional on health, acclimatisation, permits, road/weather and individual eligibility. Use a lower Gangtok alternative whenever unsuitable."
export const HILL_ROADS="Bagdogra (IXB) and New Jalpaiguri (NJP) are the principal gateways. Hill drives take longer than distances imply. Confirm road access, vehicle permissions, pickups, daylight and weather before travel; monsoon landslides and winter closures can disrupt plans."
export const HILL_GUIDANCE=[
 ["Sikkim official entry rules","https://www.sikkimtourism.gov.in/rap"],["Sikkim protected areas","https://www.sikkimtourism.gov.in/pap"],["Official Sikkim tourism","https://sikkimtourism.gov.in/"],["Darjeeling district attractions","https://darjeeling.gov.in/places-of-interest/"],["Darjeeling gateway guidance","https://darjeeling.gov.in/how-to-reach/"]
] as const
const categories:Record<Category,{stay:string;guidance:string}>={
 classic:{stay:"Comfortable hotels or homestays with exact property, room and meal plan confirmed",guidance:"Confirm opening days, hill walking requirements and railway availability before travel."},
 comfort:{stay:"Selected boutique, family, comfort or premium properties subject to availability",guidance:"Check actual lift or stair access, room arrangement, vehicle and meal suitability; premium services are not guaranteed."},
 spiritual:{stay:"Hotels or approved guest stays selected for proximity and comfort",guidance:"Respect local religious customs, photography restrictions, opening times and access; no ceremonies are promised."},
 nature:{stay:"Appropriate hotels or locally operated stays selected around the nature route",guidance:"Use approved public paths with local guidance, avoid isolated or slippery paths and respect wildlife; no sightings are promised."},
 experiences:{stay:"Hotels or homestays chosen for easy access to the programme",guidance:"Confirm hosts, producers, workshops, rail tickets and visit times in advance; photography and visits require permission."}
}
const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")
const fit=(s:string,n=157)=>s.length<=n?s:s.slice(0,n+1).replace(/\s+\S*$/,"").replace(/[;,:\s]+$/,"")+"."
const dayMap=Object.fromEntries(HILL_DAYS.trim().split("\n").map(line=>{const [key,overnight,text]=line.split("|");return [key,{overnight:overnight==="Depart"?null:overnight,text}]})) as Record<string,Omit<HillDay,"day">>
function stopsOf(itinerary:HillDay[]){const stops:HillProduct["stops"]=[];for(const d of itinerary){if(!d.overnight)continue;if(stops.at(-1)?.name===d.overnight)stops[stops.length-1].nights++;else stops.push({name:d.overnight,nights:1})}return stops}
const sikkim=new Set(["Gangtok","Pelling","Yuksom","Ravangla","Namchi"])
function regionOf(stops:HillProduct["stops"]){const names=stops.map(s=>s.name).filter(s=>s!=="Siliguri"),si=names.some(n=>sikkim.has(n)),wb=names.some(n=>!sikkim.has(n));return si&&wb?"Darjeeling hills & Sikkim":si?"Sikkim":"Darjeeling & North Bengal hills"}
export const hillProducts:HillProduct[]=HILL_PLANS.trim().split("\n").map((line,i)=>{
 const [rawCategory,name,rawPace,rawImage,audience,intro,sequence]=line.split("|")
 const category=rawCategory as Category,pace=rawPace as Pace,image=rawImage as PhotoKey,keys=sequence.split(","),itinerary=keys.map((k,index)=>({...dayMap[k],day:index+1})),stops=stopsOf(itinerary),days=itinerary.length,nights=days-1,c=categories[category],region=regionOf(stops)
 return {id:"HIL-"+String(i+1).padStart(3,"0"),slug:slugify(name),name,category,pace,image,audience,intro:intro+".",days,nights,itinerary,stops,seoTitle:name,description:fit(name+": "+days+"-day private itinerary. "+intro+". Bagdogra/NJP quotes."),region,season:"March–May and October–November often suit hill sightseeing; monsoon and winter require flexible plans. Clear views and rail services are never guaranteed",stay:c.stay,guidance:c.guidance+(keys.includes("G9")?" "+HILL_PERMITS:""),gateway:"Bagdogra (IXB) / NJP"}
})
// Each city receives one distinct plan per theme, with an additional real full day in an existing base.
const extras:Record<string,string[]>={
 Darjeeling:["D1","D2","D3","D4","D5","D6","D7","D8","D9","D10","D11","D12"],
 Kurseong:["C1","C2","C3","C4","C5"],
 Mirik:["M1","M2","M3","M4","M5"],Kalimpong:["K1","K2","K3","K4","K5","K6","K7","K8"],
 Gangtok:["G1","G2","G3","G4","G5","G6","G7","G8","G10","G11"],
 Pelling:["P1","P2","P3","P4","P5","P6"],Yuksom:["Y1","Y2","Y3","Y4","Y5"],Ravangla:["R1","R2","R3","R4","R5"],Namchi:["N1","N2","N3","N4","N5"]
}
export const indiaHillProducts:HillProduct[]=hillIndiaOrigins.flatMap((origin,i)=>HILL_CATEGORIES.map(([category],j)=>{
 const base=hillProducts[j*20+i],itinerary=base.itinerary.map(d=>({...d}))
 const place=base.stops.filter(s=>s.name!=="Siliguri").at(-1)!.name,offset=itinerary.map(d=>d.overnight).lastIndexOf(place)
 const choices=extras[place].map(k=>dayMap[k]).filter(d=>!itinerary.some(x=>x.text===d.text))
 const extra=choices[(i+j)%choices.length]
 const bespoke=extra?.text||"Keep an additional full day at "+place+" with flexible locally suitable sightseeing and an agreed rest period"
 itinerary.splice(offset+1,0,{day:0,overnight:place,text:bespoke+"; "+origin.preferences})
 itinerary[0].text="From "+origin.city+", reach Bagdogra or NJP by separately quoted transport. "+itinerary[0].text
 itinerary.at(-1)!.text+=" Confirm the onward connection toward "+origin.city+"."
 itinerary.forEach((d,index)=>d.day=index+1)
 const name=(base.name.length+6+origin.city.length>60?base.name.replace(/ (Holiday|Journey|Circuit|Break|Route|Tour|Escape|Retreat|Extension)$/,""):base.name)+" from "+origin.city
 const stops=stopsOf(itinerary),days=itinerary.length,nights=days-1
 return {...base,id:"HII-"+String(i*5+j+1).padStart(3,"0"),name,slug:slugify(name),seoTitle:name,description:fit(name+": "+days+"-day land itinerary via Bagdogra/NJP, including extra time in "+place+". INR quote."),intro:base.intro+" This "+days+"-day edition adds a full "+place+" day and departure planning from "+origin.city+".",origin,baseSlug:base.slug,bespoke,itinerary,stops,days,nights}
}))
export const allHillProducts=[...hillProducts,...indiaHillProducts]
export const hillBySlug=(slug:string)=>allHillProducts.find(p=>p.slug===slug)
export const hillPath=(p:HillProduct)=>HILL_HUB+"/"+p.slug
export const hillShareKey=(p:HillProduct)=>"hill-"+p.slug
export const hillCategory=(p:HillProduct)=>HILL_CATEGORIES.find(c=>c[0]===p.category)![1]
export function hillPhoto(key:PhotoKey,width=1600){
 const [id,alt]=photos[key];const src=(w:number)=>"https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w="+w+"&h="+Math.round(w*.625)+"&q=82"
 return {src:src(width),srcSet:[480,900,1600].map(w=>src(w)+" "+w+"w").join(", "),alt,source:src(1600)}
}
export function hillGallery(p:HillProduct){
 const a:PhotoKey[]=[p.image],names=p.stops.map(s=>s.name)
 if(names.some(n=>!sikkim.has(n)&&n!=="Siliguri"))a.push("tea","train","town")
 if(names.some(n=>sikkim.has(n)))a.push("buddha","ridge","valley")
 a.push("ridge","road")
 return [...new Set(a)].slice(0,3).map(k=>hillPhoto(k))
}
export const relatedHill=(p:HillProduct)=>(p.origin?indiaHillProducts.filter(x=>x.origin?.city===p.origin?.city):hillProducts.filter(x=>x.category===p.category)).filter(x=>x.slug!==p.slug).sort((a,b)=>Math.abs(a.days-p.days)-Math.abs(b.days-p.days)).slice(0,3)
export const quoteLines=(p:HillProduct)=>[
 "Proposed "+p.nights+" nights in "+p.stay.toLowerCase()+".",
 "Agreed private transfers with route-appropriate vehicle/driver, gateway pickup and Sikkim vehicle arrangements where required.",
 "Local guide, agreed attraction entries, train tickets and optional experiences when confirmed and itemised.",
 "Assistance with applicable Sikkim permits through eligible operators; required charges itemised.",
 "Meal preferences and suitable rooms by confirmed supplier arrangement.",
 "Written quotation with supplier terms and cancellation conditions before payment."
]
export const notIncluded=["Flights, train tickets to NJP and separate origin transport unless expressly priced.","Unlisted meals, attractions, permits, optional experiences and train rides unless explicitly included.","Insurance, personal expenses, medical or rescue costs, weather-related delays or extra nights unless expressly covered."]
export function hillFaqs(p:HillProduct):[string,string][]{
 return [
 [`What makes the ${p.name} distinct?`,p.intro+(p.bespoke?" "+p.bespoke:"")],
 ["How long is the tour and where do I stay?",p.days+" days / "+p.nights+" nights. Overnight route: "+p.stops.map(s=>s.name+" ("+s.nights+"N)").join(" → ")+". Final stays require individual confirmation."],
 [p.origin?`How do I travel from ${p.origin.city}?`:"How do I reach Darjeeling and Sikkim?",(p.origin?p.origin.connection+" ":"")+HILL_ROADS],
 ["What permits do I need for Sikkim?",HILL_ENTRY+" "+HILL_PERMITS],
 ["Can I book the Darjeeling toy train?","Railway services, route segments, dates and seats are subject to actual availability. Where the itinerary mentions the train, we quote and confirm it separately or propose a road and railway heritage alternative."],
 ["When should I travel?",p.season+"."],
 ["What accommodation and meals can be arranged?",p.stay+". "+(p.origin?p.origin.preferences:"Share hotel tier, room arrangement, preferred food, language and accessibility requirements.")],
 ["Is the itinerary physically demanding?",p.pace+" proposed pace. "+p.guidance],
 ["What happens if the hill road or attraction is closed?", "We check the route before departure. A safe lower-elevation sightseeing alternative, rearranged day or extra gateway night may be required; any cost change must be agreed."],
 ["How much does this tour cost and how do I enquire?","Price on request. Request a written quote with dates, travellers, room needs, guides, meals, permits and optional services. Origin flights and rail travel are separately itemised. No guaranteed live prices or availability."]
 ]
}
