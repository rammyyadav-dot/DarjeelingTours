import base from "./packages-catalogue.json"
import selections from "./south-holiday-selections.json"

type BaseProduct = (typeof base.packages)[number]
export type CityOrigin = { city:string;state:string;airport:string;transportNote:string;priority:boolean;aliases:string[] }
export type SouthProduct = BaseProduct & { origin:CityOrigin; parentSlug?:string; originAdvice:string }
type Selection=[string,string,string,string,string,string,string,string,string,string,string,string,string]
// JSON numeric IDs are parsed explicitly because the compact catalogue also supports text fields.
const rows=selections as unknown as Selection[]
const aliases:Record<string,string[]>={Bengaluru:["Bangalore"],Kochi:["Cochin"],Mysuru:["Mysore"],Mangaluru:["Mangalore"],Thiruvananthapuram:["Trivandrum"],Kozhikode:["Calicut"],Tiruchirappalli:["Trichy"],Hubballi:["Hubli"],Belagavi:["Belgaum"],Visakhapatnam:["Vizag"]}
export const southOrigins:CityOrigin[]=rows.map(([city,state,airport,transportNote],i)=>({city,state,airport,transportNote,priority:i<7,aliases:aliases[city]??[]}))
const slug=(s:string)=>s.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")
const shortTitle:Record<number,string>={
 1:"Darjeeling Toy Train Tour",2:"Darjeeling Gangtok Tour",3:"Darjeeling Pelling Gangtok Tour",4:"Darjeeling Kalimpong Gangtok Tour",5:"Darjeeling Tea Estate Holiday",6:"Darjeeling Honeymoon Tour",8:"Darjeeling Senior-Friendly Holiday",9:"Darjeeling Kurseong Tea Tour",10:"Darjeeling Mirik Lake Holiday",11:"Darjeeling Lamahatta Escape",12:"Darjeeling Tinchuley Homestay Tour",13:"Darjeeling Sandakphu Trek",14:"Sandakphu Land Rover Tour",15:"Darjeeling Singalila Birding Tour",16:"Darjeeling Monastery Tour",17:"Darjeeling Gangtok Honeymoon",19:"Darjeeling Pelling Ravangla Tour",20:"Darjeeling North Sikkim Tour",21:"Darjeeling East Sikkim Silk Route",
 31:"Shillong Cherrapunji Tour",32:"Shillong Dawki Mawlynnong Tour",33:"Meghalaya Honeymoon Tour",34:"Luxury Meghalaya Holiday",35:"Meghalaya Family Holiday",36:"Meghalaya Living Root Bridges Tour",37:"Shillong Weekend Holiday",38:"Cherrapunji Waterfall Tour",39:"Meghalaya Dawki Crystal River Tour",40:"Meghalaya Monsoon Tour",41:"Meghalaya Khasi Culture Tour",42:"Meghalaya Jaintia Hills Tour",43:"Meghalaya Mawphlang Forest Tour",44:"Meghalaya Garo Hills Tour",45:"Wari Chora Meghalaya Adventure",46:"Meghalaya Caves & Waterfalls Tour",47:"Meghalaya Wildlife & Birding Tour",48:"Meghalaya Umiam Wellness Tour",49:"Meghalaya Food & Photography Tour",50:"Meghalaya Senior Holiday",
 56:"Assam Kaziranga Wildlife Tour",57:"Luxury Assam Kaziranga Safari",58:"Guwahati Spiritual Tour",59:"Assam Tea Garden Retreat",60:"Assam Majuli Culture Tour",61:"Assam Sivasagar Heritage Tour",62:"Assam Kaziranga Majuli Tour",63:"Assam Manas Wildlife Tour",64:"Assam Kaziranga Manas Safari",65:"Assam Nameri Nature Camp",66:"Assam Kaziranga Nameri Birding",67:"Assam Brahmaputra River Tour",68:"Assam Pobitora Rhino Tour",69:"Dibrugarh Tea & Heritage Tour",70:"Upper Assam Explorer",71:"Assam Bihu Festival Tour",72:"Assam Family Wildlife & Tea Tour",73:"Assam Senior Spiritual Holiday",74:"Assam Corporate Safari Retreat",75:"Assam Wildlife Photography Tour",
 76:"Tawang Arunachal Road Trip",77:"Tawang Dirang Bomdila Tour",78:"Tawang Monastery Pilgrimage",79:"Tawang Premium Private Tour",80:"Tawang Mountain Honeymoon",81:"Tawang Snow Season Tour",82:"Tawang Photography Tour",83:"Tawang Monpa Culture Tour",84:"Tawang Sela Pass Tour",85:"Tawang Bum La Lake Tour",
 91:"Assam Meghalaya Tour",92:"Shillong Kaziranga Premium Tour",93:"Assam Meghalaya Jain Family Tour",94:"Assam Meghalaya Wildlife Tour",95:"Assam Meghalaya Arunachal Tour",96:"Kaziranga Tawang Wildlife Tour",97:"Meghalaya Tawang Adventure",98:"Darjeeling Sikkim Assam Tour",99:"Darjeeling Assam Meghalaya Tour",100:"Grand Eastern Himalayas Tour",18:"Premium Darjeeling Sikkim Tour"
}
const gatewayAdvice:Record<string,string>={
 darjeeling:"For the hill route, aim for a daylight arrival at Bagdogra (IXB) or New Jalpaiguri (NJP). An airport-side overnight may be useful if the flight arrives late.",
 meghalaya:"The Meghalaya road journey normally starts at Guwahati (GAU); plan time for the road to Shillong or Sohra. No specific onward flight or river activity is guaranteed.",
 assam:"Select the quoted arrival airport or rail gateway before paying: Guwahati, Jorhat or Dibrugarh depending on the itinerary. Safari slots and opening dates need advance confirmation.",
 tawang:"Plan a Guwahati gateway arrival and lower-altitude overnight stages before the long mountain journey. For domestic visitors, ILP and any border-area permissions must be checked before travel.",
 northeast:"An open-jaw or regional connection may be useful on a long multi-state itinerary; confirm the exact entry and exit point, transfer day and permits before buying tickets.",
 tripura:"Plan arrival and return at Maharaja Bir Bikram Airport, Agartala (IXA), or the agreed rail gateway. Compare through connections on your actual dates, and keep time for rural road transfers."
}
const tripuraProfiles:Record<string,{slug:string;arrival:string;ideas:string[]}>={
 Agartala:{slug:"agartala",arrival:"settle near the capital and keep local sightseeing flexible",ideas:["Ujjayanta Palace and State Museum if open; nearby heritage and markets","Jagannath temple, Heritage Park or Venuban Vihar as opening times and interest permit","a confirmed excursion to Neermahal or Sepahijala with time to return"]},
 Udaipur:{slug:"udaipur-tripura",arrival:"settle near Matabari and check temple timings",ideas:["Tripura Sundari Temple and Kalyan Sagar, with allowance for queues","Bhubaneswari Temple or local lake heritage when accessible"]},
 Melaghar:{slug:"neermahal",arrival:"settle near Rudrasagar Lake and confirm boat operations",ideas:["Neermahal Water Palace by locally authorized boat if safe and running","Rudrasagar lake viewpoints and local leisure"]},
 Kailashahar:{slug:"unakoti",arrival:"settle at a confirmed base for the Unakoti heritage area",ideas:["Unakoti archaeological reliefs, with steps and terrain assessed before visiting","regional town, temple or village heritage depending on local access"]},
 "Jampui Hills":{slug:"jampui-hills",arrival:"reach the hill base during daylight and rest after the drive",ideas:["Jampui hill viewpoints and local orchard or village visits by arrangement","unhurried guided nature walks when weather and access allow"]},
 "Sepahijala area":{slug:"sepahijala",arrival:"settle in the sanctuary region or a suitable nearby hotel",ideas:["Sepahijala Wildlife Sanctuary if open; no sighting guarantee","nature interpretation or an alternate nearby cultural visit"]},
 "Dumboor area":{slug:"dumboor-lake",arrival:"settle at a confirmed base near the lake with local boat checks",ideas:["Dumboor Lake or Chabimura with authorized local boats only if operating safely","local viewpoints and nature time subject to road and water conditions"]}
}
const nextId=(i:number,j:number)=>"SOUTH-"+String(i*5+j+1).padStart(3,"0")
function cityTitle(name:string,city:string){ const title=name+" from "+city; if(title.length<=60)return title
 const shorter=name.replace(/Holiday|Explorer|Photography|Heritage|Retreat|Private|Premium|Educational|Cultural|Adventure/gi,"").replace(/\s+/g," ").trim()
 const short=shorter+" from "+city
 return short.length<=60?short:title
}
function tripura(row:Selection,origin:CityOrigin,i:number):SouthProduct{
 const [, , , , , , , ,tripName,nightText,route,audience,hook]=row
 const name=tripName.replace(/ Tour$/,"")+" Tour from "+origin.city
 const nightCount=Number(nightText)
 const stops=route.split("; ").map(s=>{const match=s.match(/^(.*) (\d+)$/);if(!match)throw new Error("Invalid Tripura route: "+s);const place=match[1];return {name:place,nights:Number(match[2]),destination:tripuraProfiles[place].slug}})
 const itinerary:BaseProduct["itinerary"]=[]
 for(const [index,stop] of stops.entries()) for(let k=0;k<stop.nights;k++){
  const profile=tripuraProfiles[stop.name]
  const day=itinerary.length+1
  let title:string,text:string
  if(k===0){
   title=index?stops[index-1].name+" to "+stop.name:"Arrive in Tripura from "+origin.city
   text=index?`Travel in daylight to ${stop.name}; ${profile.arrival}. Keep attractions optional on longer transfer days.`:`Meet at the agreed Agartala gateway after travel from ${origin.city}; ${profile.arrival}. Arrivals from outside Tripura are separately timed and quoted.`
  }else{
   title=stop.name+" | "+(k===1?"Local discovery":"Explore at your pace")
   text="Suggested experience: "+profile.ideas[(k-1)%profile.ideas.length]+". Choose local activity timings and suitable walking distances."
  }
  itinerary.push({day,title,text,overnight:stop.name})
 }
 itinerary.push({day:nightCount+1,title:"Return towards Agartala and "+origin.city,text:"Allow sufficient time for your confirmed Agartala airport or railway transfer. If the last overnight is outside the capital, use a gateway buffer for an early flight. Onward tickets are quoted separately.",overnight:null})
 if(stops.reduce((sum,s)=>sum+s.nights,0)!==nightCount||itinerary.length!==nightCount+1)throw new Error("Tripura night mismatch: "+name)
 const angle=`Discover Tripura from ${origin.city} on a ${nightCount+1}-day regional itinerary built for ${audience.toLowerCase()}. ${hook}. Stay choice, private transfers, local experience availability and travel from your city are checked before quotation.`
 return {id:nextId(i,4),name,slug:slug(name),cluster:"tripura",region:"Tripura",nights:nightCount,days:nightCount+1,audience,hook,angle,highlights:hook.split(/; |, /).filter(Boolean),stops,itinerary,gateway:"Agartala (IXA) / Agartala station",season:"Oct–Mar for generally cooler sightseeing; confirm seasonal lake, wildlife and hill access",position:origin.priority?"Premium / comfort":"Comfort / premium",featured:origin.priority,keyword:name.toLowerCase().replace(" tour from "," tour package from "),seoTitle:cityTitle(tripName.replace(/ Tour$/,"")+" Tour",origin.city),description:`Plan a ${nightCount+1}-day Tripura holiday from ${origin.city}. Explore ${tripName.replace(/^Tripura /,"").toLowerCase()} with a custom route, stays and written quote.`,caveat:"Confirm temple and monument opening, authorized boat operations, wildlife sanctuary access, road conditions and accommodation before booking",origin,originAdvice:origin.transportNote+" "+gatewayAdvice.tripura}
}
function product(id:number,origin:CityOrigin,i:number,j:number):SouthProduct{
 const p=base.packages.find(p=>p.id==="PKG-"+String(id).padStart(3,"0"))
 if(!p)throw new Error("Missing base package "+id)
 const core=shortTitle[id]??p.name+" Tour"
 const name=core+" from "+origin.city
 const angle=`For travellers from ${origin.city}, ${p.angle.charAt(0).toLowerCase()+p.angle.slice(1)} Plan the origin-to-gateway connection as a separate, itemised part of the quotation.`
 const itinerary=p.itinerary.map((d,k)=>k===0?{...d,title:"From "+origin.city+" | "+d.title,text:`Travel from ${origin.city} to the confirmed regional gateway before the land itinerary begins. ${d.text}`}:k===p.itinerary.length-1?{...d,title:d.title+" · onward to "+origin.city,text:d.text+" Confirm the return connection to "+origin.city+" or your chosen exit."}:d)
 const description=`Plan a ${p.days}-day ${core.toLowerCase()} from ${origin.city}. Compare overnight routes, gateway travel, seasonal access and a tailor-made quote.`
 return {...p,id:nextId(i,j),slug:slug(name),name,keyword:name.toLowerCase().replace(" tour from "," tour package from "),angle,itinerary,seoTitle:cityTitle(core,origin.city),description:description.length<=160?description:`Compare the ${p.days}-day ${p.region} holiday from ${origin.city}, with a suggested overnight route, transport guidance and personalised quote.`,origin,parentSlug:p.slug,originAdvice:origin.transportNote+" "+gatewayAdvice[p.cluster],featured:origin.priority}
}
export const southProducts:SouthProduct[]=rows.flatMap((row,i)=>{
 const origin=southOrigins[i]
 return [...row.slice(4,8).map((id,j)=>product(Number(id),origin,i,j)),tripura(row,origin,i)]
})
export const southRegionFilters=[["darjeeling","Darjeeling & Sikkim"],["south-northeast","Northeast & Tawang"],["assam","Assam"],["meghalaya","Meghalaya"],["tripura","Tripura"]] as const
