"""Verify South India product map, city title/URL alignment and exported metadata."""
from pathlib import Path
from collections import Counter
from html import unescape
import json,re,xml.etree.ElementTree as ET
from urllib.parse import urlsplit

source=json.loads(Path("lib/south-holiday-selections.json").read_text())
base=json.loads(Path("lib/packages-catalogue.json").read_text())
assert len(source)==20
assert len({r[0] for r in source})==20
assert {r[1] for r in source}=={"Tamil Nadu","Karnataka","Telangana","Kerala","Andhra Pradesh"}
assert len({value for r in source for value in r[4:8]})==80
assert set(r[0] for r in source)<={c["city"] for c in base["cities"]}
for r in source:
 assert sum(int(v.rsplit(" ",1)[1]) for v in r[10].split("; "))==int(r[9])
slugs=lambda s:re.sub(r"[^a-z0-9]+","-",s.lower()).strip("-")
root=Path("out")
if not (root/"sitemap.xml").exists():
 print("Source matrix checks passed. Run after build for route validation.")
 exit()
paths=[urlsplit(e.text).path for e in ET.parse(root/"sitemap.xml").findall(".//{*}loc")]
products=[p for p in paths if p.startswith("/packages/") and p!="/packages/south-india" and any(p.endswith("-from-"+slugs(r[0])) for r in source)]
assert len(products)==100, len(products)
assert "/packages/south-india" in paths
counts=Counter()
tripura=0
for p in products:
 r=next(r for r in source if p.endswith("-from-"+slugs(r[0])))
 city=r[0]
 s=(root/(p.lstrip("/")+".html")).read_text()
 title=unescape(re.search(r"<title>(.*?)</title>",s)[1])
 assert f"from {city}" in title and len(title)<=60,(p,title)
 assert f"Getting there from {city}" in re.sub(r"<!--.*?-->","",s),p
 assert "SOUTH-" in s and "Request quote on WhatsApp" in s,p
 assert "/packages/south-india" in s,p
 counts[city]+=1
 if p.startswith("/packages/tripura-"):tripura+=1
assert tripura==20,tripura
assert set(counts.values())=={5},counts
print("Verified 100 South India product URLs, 20 origins (five per city), 20 Tripura products, city in every SEO title.")
