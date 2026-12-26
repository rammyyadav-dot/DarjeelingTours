"""Validate original Bhutan routes, market editions, site export, guide/entry/SDF and quotes."""
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import html, json, re
import xml.etree.ElementTree as ET

BASE="https://darjeelingtours.in/bhutan-tour-packages"
hub=BASE+"/from-india"
src=Path("lib/bhutan-plans.ts").read_text().split("`")
daylib={l.split("|")[0]:l.split("|")[1:] for l in src[1].strip().splitlines()}
rows=[r.split("|") for r in src[3].strip().splitlines()]
assert len(rows)==100 and len({r[-1] for r in rows})==100
assert Counter(r[0] for r in rows)=={"classic":25,"comfort":20,"spiritual":20,"nature":15,"trek":12,"adventure":8}
# A location-changing module must begin at its specified origin; same-place modules cannot teleport.
transfers={'BT':'Phuentsholing','U':'Thimphu','UG':'Punakha','GU':'Phobjikha','GW':'Phobjikha','W':'Punakha','WB':'Trongsa','BW':'Bumthang','WU':'Trongsa','BM':'Bumthang','MR':'Mongar','RM':'Trashigang','MB':'Mongar','H':'Paro','TH':'Thimphu','HP':'Haa','P':'Punakha','TP':'Thimphu','PT':'Paro','PB':'Paro','UB':'Punakha','D':'Paro','DB':'Phuentsholing','C1':'Paro','C2':'Jeley Dzong camp','C3':'Jangchulakha camp','C4':'Jimilang Tsho camp','C5':'Simkotra Tsho camp','BC':'Paro','BP':'Bumdra approved camp'}
for row in rows:
 seq=row[-1].split(",")
 assert seq[0] in {"A","AP","AB"} and seq[-1] == ("DB" if seq[0]=="AB" else "D"),row
 for a,b in zip(seq,seq[1:]): assert daylib[a][0]==transfers.get(b,daylib[b][0]),(row[1],a,b)
photos=json.loads(Path("lib/bhutan-photos.json").read_text())
assert len(photos)==17 and all(p["source"].startswith("https://unsplash.com/photos/") for p in photos.values())
urls=[e.text for e in ET.parse("out/sitemap.xml").findall(".//{*}loc")]
assert urls.count(BASE)==1 and urls.count(hub)==1 and len([u for u in urls if u.startswith(BASE+"/")])==201
global_hub=Path("out/bhutan-tour-packages.html").read_text()
india_hub=Path("out/bhutan-tour-packages/from-india.html").read_text()
assert 'href="/bhutan-tour-packages/from-india"' in global_hub and 'id="bhutan-origin"' in india_hub
titles=set(); names=set(); city_counts=Counter(); extensions=set()
def check(name,row,days,catalogue,city=None,extra=None):
 slug=re.sub(r"[^a-z0-9]+","-",name.lower()).strip("-")
 path=urlsplit(BASE).path+"/"+slug; url=BASE+"/"+slug
 assert row[3] in photos and name not in names,url
 names.add(name)
 assert url in urls and f'href="{path}"' in catalogue,url
 s=Path("out"+path+".html").read_text()
 title=html.unescape(re.search(r"<title>(.*?)</title>",s)[1])
 assert title not in titles and len(title)<=65 and name in title,url
 titles.add(title)
 assert s.count("<h1")==1 and "noindex" not in s and f'<link rel="canonical" href="{url}"' in s,url
 assert s.count('class="pcat-day"')==days and f"{days-1} nights" in s,url
 assert "Price on request" in s and "images.unsplash.com" in s and "Official SDF guidance" in s,url
 assert "1,200 per night for Indian adults" in s and "USD 100 per night" in s and "certified guide" in s.lower(),url
 assert "Bhutan visa &amp; entry permit" in s and "Preferred Bhutan arrival" in s,url
 if city:
  assert title==name and len(title)<=60 and f'value="{city}, India"' in s and '<option selected="">INR</option>' in s,url
  assert extra in html.unescape(s) and "Land plus flights" in s,url
  assert "India gateway and travel timing" in s,url
 schema=[item for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s) for item in (json.loads(b) if isinstance(json.loads(b),list) else [])]
 d={item["@type"]:item for item in schema}
 assert d["TouristTrip"]["url"]==url and d["BreadcrumbList"]["itemListElement"][-1]["item"]==url,url
 assert len(d["FAQPage"]["mainEntity"])==s.count('<details class="faq"')==10,url
global_days=0
for row in rows:
 days=len(row[-1].split(",")); global_days+=days
 check(row[1],row,days,global_hub)
india_days=0
for line in Path("lib/bhutan-india-plans.ts").read_text().split("`")[1].strip().splitlines():
 if "|" not in line: city=line; continue
 n,title,place,extra=line.split("|")
 row=rows[int(n)-1]; seq=row[-1].split(",")
 assert place in [daylib[k][0] for k in seq] and extra not in extensions
 extensions.add(extra);city_counts[city]+=1
 days=len(seq)+1; india_days+=days
 check(title+" from "+city,row,days,india_hub,city,extra)
assert len(names)==200 and len(city_counts)==20 and all(n==5 for n in city_counts.values())
print(f"Validated 200 Bhutan products; {global_days} global + {india_days} India itinerary days, 20 cities x 5, 17 credited photos, entry/SDF guides and 200 canonical pages.")
