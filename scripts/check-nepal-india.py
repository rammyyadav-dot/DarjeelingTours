"""Validate 100 India-specific Nepal products against the complete static export."""
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import html, json, re
import xml.etree.ElementTree as ET

BASE="https://darjeelingtours.in/nepal-tour-packages"
hub=BASE+"/from-india"
rows=Path("lib/nepal-india-plans.ts").read_text().split("`")[1].splitlines()
base=Path("lib/nepal-plans.ts").read_text().split("`")[1].strip().splitlines()
urls=[e.text for e in ET.parse("out/sitemap.xml").findall(".//{*}loc")]
catalogue=Path("out/nepal-tour-packages/from-india.html").read_text()
global_hub=Path("out/nepal-tour-packages.html").read_text()
assert hub in urls and 'href="/nepal-tour-packages/from-india"' in global_hub
assert 'id="nepal-origin"' in catalogue
counts=Counter(); categories=Counter(); names=set(); routes=set(); all_days=0
for row in rows:
    if "|" not in row: city=row; continue
    n,title,place,extra=row.split("|")
    base_row=base[int(n)-1].split("|")
    category=base_row[0]
    name=f"{title} from {city}"
    slug=re.sub(r"[^a-z0-9]+","-",name.lower()).strip("-")
    path=urlsplit(BASE).path+"/"+slug
    url=BASE+"/"+slug
    assert name not in names and len(name)<=60 and extra not in routes
    names.add(name);routes.add(extra);counts[city]+=1;categories[category]+=1
    assert url in urls and f'href="{path}"' in catalogue,url
    s=Path("out"+path+".html").read_text()
    title=html.unescape(re.search(r"<title>(.*?)</title>",s)[1])
    assert title==name and s.count("<h1")==1 and "noindex" not in s,url
    assert f'<link rel="canonical" href="{url}"' in s,url
    assert f'value="{city}, India"' in s and '<option selected="">INR</option>' in s,url
    assert "Land plus flights" in s and "India–Nepal travel documents" in s,url
    assert "Aadhaar, PAN and downloaded voter-ID copies are not accepted" in s,url
    assert "Price on request" in s and "images.unsplash.com" in s,url
    assert html.escape(extra, quote=False) in html.unescape(s) or extra in html.unescape(s),url
    days=len(base_row[-1].split("^"))+1
    assert s.count('class="pcat-day"')==days,url
    assert f"{days-1} nights" in s,url
    schema=[item for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s) for item in (json.loads(b) if isinstance(json.loads(b),list) else [])]
    d={item["@type"]:item for item in schema}
    assert d["TouristTrip"]["url"]==url and d["BreadcrumbList"]["itemListElement"][-1]["item"]==url
    assert len(d["FAQPage"]["mainEntity"])==s.count('<details class="faq"')==10,url
    all_days+=days
assert len(names)==100 and len(counts)==20 and all(n==5 for n in counts.values())
assert len([u for u in urls if u.startswith(BASE+"/")])==201
print(f"Validated 100 city-specific Nepal products, {len(counts)} markets x 5, {all_days} itinerary days; category mix {dict(categories)}.")
