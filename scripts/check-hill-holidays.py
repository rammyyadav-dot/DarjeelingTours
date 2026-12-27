"""Validate the Eastern Himalayan collection against static output."""
import re,json,collections,html as htmlmod,xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit
root=Path('out')
hub='/darjeeling-sikkim-tour-packages'
urls=[x.text for x in ET.parse(root/'sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
paths=[urlsplit(u).path for u in urls if urlsplit(u).path.startswith(hub+'/') and urlsplit(u).path!=hub+'/from-india']
assert len(paths)==len(set(paths))==200
global_links=set(re.findall('href="('+hub+'/[^"/]+)"',(root/(hub[1:]+'.html')).read_text()))-{hub+'/from-india'}
india_links=set(re.findall('href="('+hub+'/[^"/]+)"',(root/(hub[1:]+'/from-india.html')).read_text()))-{hub+'/from-india'}
assert len(global_links)==len(india_links)==100 and not global_links&india_links
assert global_links|india_links==set(paths)
cities=re.findall(r'^ \["([^"]+)"',Path('lib/hill-india-plans.ts').read_text(),re.M)
assert len(cities)==20
counter=collections.Counter()
day_counts=collections.Counter()
all_plans=set()
for path in paths:
 html=(root/(path[1:]+'.html')).read_text()
 title=htmlmod.unescape(re.search("<title>(.*?)</title>",html).group(1))
 assert len(title)<=60,(path,title)
 blocks=[json.loads(x) for x in re.findall('<script type="application/ld\\+json">(.*?)</script>',html)]
 schema={x['@type']:x for block in blocks if isinstance(block,list) for x in block}
 trip=schema['TouristTrip']
 assert trip['url']=='https://darjeelingtours.in'+path and 'offers' not in trip
 assert len(schema['FAQPage']['mainEntity'])==html.count('<details class="faq"')==10
 assert 'Price on request' in html and 'Request written quote on WhatsApp' in html
 trip_days=len(re.findall('class="pcat-day"',html))
 assert trip_days>=4
 assert len(trip["image"])==3
 if path in india_links:
  city=next(c for c in cities if trip['name'].endswith(' from '+c))
  counter[city]+=1
  assert 'from '+city in title
  assert 'value="'+city+', India"' in html,(city,path)
  assert '<option selected="">INR</option>' in html or 'value="INR" selected=""' in html
  day_counts['India']+=trip_days
 else:
  day_counts['Global']+=trip_days
  route=tuple(re.findall('class="pcat-day".*?<p>(.*?)</p>',html))
  assert route not in all_plans,path
  all_plans.add(route)
assert counter==dict.fromkeys(cities,5),counter
print('200 product pages, 20 cities x 5, 10 FAQs each, itinerary days:',dict(day_counts))
