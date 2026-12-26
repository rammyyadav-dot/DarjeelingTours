"""Validate the authored Nepal plan data and the entire static export for Nepal."""
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import html
import json
import re
import xml.etree.ElementTree as ET

BASE = "https://darjeelingtours.in/nepal-tour-packages"
rows = Path("lib/nepal-plans.ts").read_text().split("`")[1].strip().splitlines()
photos = json.loads(Path("lib/nepal-photos.json").read_text())
catalogue = Path("out/nepal-tour-packages.html").read_text()
urls = [e.text for e in ET.parse("out/sitemap.xml").findall(".//{*}loc")]
nepal = [u for u in urls if u.startswith(BASE + "/") and not re.search(r"/[^/]+-from-(?:surat|ahmedabad|mumbai|pune|new-delhi|bengaluru|hyderabad|chennai|kolkata|vadodara|rajkot|gurugram|noida|coimbatore|jaipur|nagpur|indore|lucknow|kochi|visakhapatnam)$",u) and u!=BASE+"/from-india"]
assert len(rows) == len(nepal) == len(set(nepal)) == 100
assert urls.count(BASE) == 1
assert Counter(r.split("|")[0] for r in rows) == {"classic":20,"comfort":15,"trek":25,"wildlife":10,"spiritual":15,"adventure":15}
assert len(photos) >= 14
names, programs, days_total = set(), set(), 0
for row in rows:
    category, name, pace, image, audience, intro, program = row.split("|")
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    assert name not in names and program not in programs and len(intro) >= 65, name
    names.add(name); programs.add(program)
    days = [part.split("~") for part in program.split("^")]
    assert all(len(d)==2 and all(d) for d in days)
    assert days[0][0]=="Kathmandu" and days[-1][0]=="Depart" and all(d[0]!="Depart" for d in days[:-1]), name
    assert days[-2][0]=="Kathmandu" or name=="Kathmandu Bhaktapur Nagarkot Escape", name
    days_total += len(days)
    assert image in photos and photos[image]["source"].startswith("https://unsplash.com/photos/"), name
    url = BASE + "/" + slug
    path = urlsplit(url).path
    assert url in nepal and f'href="{path}"' in catalogue, url
    s = Path("out"+path+".html").read_text()
    assert re.search(r'<link rel="canonical" href="'+re.escape(url)+'"',s), url
    assert "noindex" not in s and s.count("<h1")==1, url
    assert s.count('class="pcat-day"')==len(days), url
    assert f'{len(days)-1} nights' in s and "Price on request" in s, url
    assert "Departure city / country" in s and "Preferred quote currency" in s, url
    assert "Request written quote on WhatsApp" in s and "No booking, payment or confirmed departure" in s, url
    assert "Official guidance:" in s and "images.unsplash.com" in s, url
    assert s.count('class="faq"')==7, url
    title = html.unescape(re.search(r"<title>(.*?)</title>",s)[1])
    assert len(title)<=65, (name,title)
print(f"Validated {len(rows)} products, {days_total} itinerary days, {len(photos)} credited photo sources and 100 linked canonical Nepal pages.")
