// Each line lists a base, suggested nights, theme, gateway and two itinerary stops.
const regions = [
["Sikkim","Mar–May, Oct–Nov",`Gangtok|3|Culture|Bagdogra or NJP|Ride the ropeway over the city|Explore the monastic courtyards at Rumtek
Pelling|2|Mountains|Gangtok|Look for Kanchenjunga at dawn|Walk through the ruins of Rabdentse
Lachung|2|Mountains|Gangtok|Stay in the mountain village overnight|Leave early for the meadows of Yumthang Valley
Lachen|2|Mountains|Gangtok|Acclimatise in the village|Ask about permitted routes towards Gurudongmar Lake
Ravangla|1|Culture|Namchi|Circle the statue in Buddha Park|Visit Ralang Monastery
Namchi|1|Culture|Siliguri|See the temple replicas at Char Dham|Head to Samdruptse Hill for valley views
Yuksom|2|Adventure|Pelling|Walk to the Norbugang coronation site|Climb the forest trail to Dubdi Monastery
Zuluk|1|Mountains|Rongli|Follow the old Silk Route bends|Watch the morning light from Thambi View Point
Nathula Pass|0|Mountains|Gangtok|Arrange border permits before leaving Gangtok|Stop at Tsomgo Lake if the route is open`],
["Meghalaya","Oct–Apr",`Shillong|3|Culture|Guwahati|Browse the stalls of Iewduh market|Take a lakeside walk at Ward’s Lake
Cherrapunji|2|Nature|Shillong|Catch Nohkalikai Falls before mist rolls in|Explore the limestone passages of Mawsmai Cave
Dawki|1|Adventure|Shillong|Ask local boatmen about Umngot River conditions|Follow the river to Shnongpdeng for a quiet evening
Mawlynnong|1|Nature|Shillong|Walk the village lanes with a local guide|Descend to the living root bridge at Riwai
Nongriat|1|Adventure|Tyrna|Descend the stone steps to the double-decker root bridge|Stay overnight before the steep climb back
Jowai|2|Nature|Shillong|Watch the cascades at Krang Suri Falls|Walk among the Nartiang monoliths
Mawsynram|1|Nature|Shillong|Look for the limestone formations at Mawjymbuin Cave|Explore the green ridges of the Khasi Hills
Tura|2|Nature|Guwahati|Climb Tura Peak with a local guide|Plan a separate excursion into Nokrek’s forest
Mawphlang|0|Nature|Shillong|Join a guided walk in the sacred grove|Trace a stretch of the David Scott Trail`],
["Assam","Nov–Mar",`Kaziranga|2|Wildlife|Guwahati or Jorhat|Reserve a jeep safari to look for one-horned rhinos|Try a second range for wetland birds
Guwahati|2|Culture|Guwahati airport|Visit Kamakhya Temple early|Watch the sunset along the Brahmaputra
Majuli|2|Culture|Jorhat via Nimati Ghat|Meet mask makers at Samaguri Satra|Cycle between riverside villages before the last ferry
Manas|2|Wildlife|Guwahati via Barpeta Road|Book a guided drive from Bansbari|Look for hornbills near the forest edge
Jorhat|2|Nature|Jorhat airport|Arrange an estate walk through rows of tea|Listen for gibbons at Hollongapar
Dibrugarh|2|Nature|Dibrugarh airport|Stay on a tea estate|Walk along the Brahmaputra embankment
Sivasagar|1|Culture|Jorhat|Study the arches of Rang Ghar|Explore the palace grounds at Talatal Ghar
Tezpur|1|Culture|Guwahati|Climb Agnigarh above the river|Explore the sculpted ruins at Bamuni Hills
Haflong|2|Mountains|Haflong railway station|Spend a morning beside Haflong Lake|Head out to the hills around Jatinga
Pobitora|0|Wildlife|Guwahati|Reserve a morning rhino safari|Bring binoculars for the marshes
Nameri|2|Wildlife|Tezpur|Join a permitted forest walk|Ask about rafting on the Jia Bhoroli
Silchar|1|Culture|Silchar airport|Walk beside the Barak River|Visit the Kachari ruins at Khaspur`],
["Arunachal Pradesh","Mar–May, Oct–Nov",`Tawang|3|Mountains|Tezpur via Dirang|Explore Tawang Monastery above the town|Take a day trip to Nuranang Falls near Jang
Ziro|3|Culture|Itanagar|Walk the rice fields of the Apatani valley|Arrange a village visit in Hong
Dirang|2|Mountains|Tezpur|Wander through Dirang Dzong|Spend a morning in Sangti Valley
Bomdila|1|Mountains|Tezpur|Visit the Upper Gompa|Look across the ridges from Bomdila View Point
Mechuka|3|Adventure|Aalo|Cross a hanging bridge over the Yargyap Chu|Visit the hilltop Samten Yongcha Monastery
Itanagar|1|Culture|Donyi Polo airport|Trace the brick walls of Ita Fort|Take a break beside Ganga Lake
Pasighat|2|Adventure|Dibrugarh|Walk the banks of the Siang|Ask a local outfitter about rafting conditions
Roing|2|Nature|Dibrugarh|Explore the gardens at Nehru Van Udyan|Visit the archaeological site at Bhismaknagar
Anini|3|Mountains|Roing|Follow the Dibang Valley road in daylight|Arrange a guided walk near the Dri River
Namdapha|3|Wildlife|Miao|Arrange park entry at Miao|Go birding with a guide around Deban`],
["Nagaland","Oct–Apr",`Kohima|2|Culture|Dimapur|Visit the terraced war cemetery|Explore Naga heritage at Kisama
Dzukou Valley|1|Adventure|Kohima|Start the climb with a guide from Viswema|Stay overnight for sunrise over the rolling hills
Khonoma|1|Nature|Kohima|Walk the terraced fields|Learn about community conservation with a village guide
Mon|2|Culture|Dibrugarh|Arrange a Konyak craft visit|Explore Longwa with a local host
Mokokchung|2|Culture|Jorhat|Visit the Ao village of Ungma|Take in the wooded hills from Longkhum
Dimapur|1|Culture|Dimapur airport|See the mushroom-shaped Kachari pillars|Browse local produce at Hong Kong Market`],
["Manipur","Oct–Mar",`Imphal|2|Culture|Imphal airport|Meet women traders at Ima Keithel|Walk inside Kangla Fort
Loktak Lake|2|Nature|Imphal|See floating phumdis from a Sendra viewpoint|Look for sangai deer at Keibul Lamjao National Park
Ukhrul|2|Mountains|Imphal|Ask a guide about the seasonal Shirui Peak trail|Explore the open grassland at Phangrei
Moirang|1|Culture|Imphal|Visit the INA memorial complex|Spend the afternoon on the shores of Loktak`],
["Mizoram","Oct–Mar",`Aizawl|2|Culture|Lengpui airport|Explore Mizo textiles at the State Museum|Watch the hillside lights from Durtlang
Reiek|1|Adventure|Aizawl|Hike the forest trail to Reiek Peak|Visit the recreated traditional village
Champhai|2|Nature|Aizawl|Look across the wide rice valley|Visit the standing stones at Vangchhia with a guide
Lunglei|2|Mountains|Aizawl|Explore the ridge around Lunglei town|Head to the viewpoints at Theiriat
Hmuifang|1|Nature|Aizawl|Walk the highland forest trails|Continue to the cliffs at Sialsuk`],
["Tripura","Oct–Mar",`Agartala|2|Culture|Agartala airport|Explore the museum in Ujjayanta Palace|Visit the lakeside temples at Jagannath Bari and nearby palace grounds
Unakoti|1|Culture|Kailashahar|Follow the steps to the giant rock-cut Shiva face|Look for Ganesha carvings beside the stream
Neermahal|0|Culture|Agartala via Melaghar|Check boat departures across Rudrasagar Lake|Explore the summer palace courtyards
Udaipur|1|Culture|Agartala|Visit Tripura Sundari Temple|Walk beside Kalyan Sagar
Jampui Hills|2|Mountains|Dharmanagar|Stay in Vanghmun village|Wake early for views across the orange-growing hills`],
["West Bengal","Mar–May, Oct–Nov",`Darjeeling|3|Mountains|Bagdogra or NJP|Catch sunrise at Tiger Hill|Ride the heritage railway to Ghum
Kalimpong|2|Mountains|Bagdogra or NJP|Start with the panorama from Deolo Hill|Browse the cactus collection at Pine View Nursery
Kurseong|1|Nature|Siliguri|Visit Eagle’s Crag viewpoint|Arrange a guided tea garden walk
Mirik|1|Nature|Siliguri|Circle Sumendu Lake|Stop at the tea gardens around Simana`]
]
const aliases: Record<string,string> = {Cherrapunji:"Sohra",Dzukou:"Dzüko",Kaziranga:"National Park",Mechuka:"Menchukha"}
export const places = regions.flatMap(([state,season,rows])=>rows.split("\n").map(row=>{
  const [name,length,theme,via,first,second]=row.split("|")
  const nights=Number(length)
  return {state,season,name,nights,theme,via,first,second,alias:aliases[name.split(" ")[0]] || "",slug:name.toLowerCase().replaceAll(" ","-"),duration:nights ? nights+" night"+(nights===1?"":"s") : "Day trip"}
}))
