"""Validate conditional Kailash planning catalogue, route status, unique pages and city-specific quote defaults."""
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import html, json, re
import xml.etree.ElementTree as ET

BASE="https://darjeelingtours.in/kailash-mansarovar-yatra"
hub=BASE+"/from-india"
rows=[line.split("|") for line in Path("lib/kailash-plans.ts").read_text().split("`")[1].strip().splitlines()]
assert len(rows)==100 and len({r[1] for r in rows})==100 and all(len(r)==6 for r in rows)
photos=json.loads(Path("lib/kailash-photos.json").read_text())
assert len(photos)==16 and all(p["source"].startswith("https://unsplash.com/photos/") for p in photos.values())
urls=[e.text for e in ET.parse("out/sitemap.xml").findall(".//{*}loc")]
assert urls.count(BASE)==1 and urls.count(hub)==1 and len([u for u in urls if u.startswith(BASE+"/")])==201
global_hub=Path("out/kailash-mansarovar-yatra.html").read_text()
india_hub=Path("out/kailash-mansarovar-yatra/from-india.html").read_text()
assert 'href="/kailash-mansarovar-yatra/from-india"' in global_hub and 'id="kailash-origin"' in india_hub
assert "2027 government application window" in global_hub and "Route on hold" in global_hub
names=set(); city_counts=Counter(); modes=Counter(); titles=set()
def check(name,row,catalogue,city=None,bespoke=None):
 slug=re.sub(r"[^a-z0-9]+","-",name.lower()).strip("-")
 path=urlsplit(BASE).path+"/"+slug
 url=BASE+"/"+slug
 assert row[2] in photos and name not in names,url
 names.add(name);modes[row[0]]+=1
 assert url in urls and f'href="{path}"' in catalogue,url
 s=Path("out"+path+".html").read_text()
 title=html.unescape(re.search(r"<title>(.*?)</title>",s)[1])
 assert title not in titles and len(title)<=65 and name in title,url
 titles.add(title)
 assert s.count("<h1")==1 and "noindex" not in s and f'<link rel="canonical" href="{url}"' in s,url
 assert "No booking, payment, confirmed departure or official selection" in s,url
 assert "WhatsApp" in s and "images.unsplash.com" in s and "Day-by-day gateway plan &amp; flexible pilgrimage stages" in s,url
 assert "Official KMY portal" in s and "2027 government application window" in s,url
 assert s.count('class="pcat-day"')>=4,url
 info=row[0] in {"RK","RL","ML","MN"}
 if row[0] in {"RK","RL"}:
  assert "Route on hold" in s and "no departure scheduled" in s and "not taking deposits" in s,url
 elif row[0] in {"ML","MN"}:
  assert "Official-route guidance only" in s and "Government portal" in s and "independent local logistics" in s,url
 elif row[0] in {"AK","AL","AT"}:
  assert "No landing at Mount Kailash" in s and "viewing-only" in s,url
 elif row[0] in {"AD","GH","NP"}:
  assert "Separate pilgrimage alternative" in s and ("does not visit Mount Kailash" in s or "not Mount Kailash" in s),url
 else:
  assert "Do not ascend with symptoms" in s and "TAR entry permit" in s and "no fixed dates" in s.lower(),url
 if city:
  assert title==name and f'value="{city}, India"' in s and '<option selected="">INR</option>' in s,url
  assert bespoke in html.unescape(s),url
 schema=[item for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s) for item in (json.loads(b) if isinstance(json.loads(b),list) else [])]
 d={item["@type"]:item for item in schema}
 assert d["WebPage" if info else "TouristTrip"]["url"]==url and d["BreadcrumbList"]["itemListElement"][-1]["item"]==url,url
 assert len(d["FAQPage"]["mainEntity"])==s.count('<details class="faq"')==10,url
 assert "Offer" not in d,url
for row in rows:check(row[1],row,global_hub)
for line in Path("lib/kailash-india-plans.ts").read_text().split("`")[1].strip().splitlines():
 if "|" not in line: city=line;continue
 n,title,bespoke=line.split("|");row=rows[int(n)-1]
 city_counts[city]+=1
 check(title+" from "+city,row,india_hub,city,bespoke)
assert len(names)==200 and len(city_counts)==20 and all(v==5 for v in city_counts.values())
print(f"Validated {len(names)} Kailash planning pages, {len(city_counts)} markets × 5, 16 licensed photos, 10 answer-first FAQs each, and correct government/held/aerial/alternative statuses.")
