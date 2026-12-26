import re,json,xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path
from urllib.parse import urljoin,urlsplit
tree=ET.parse('out/sitemap.xml')
root = tree.getroot()
ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
assert root.tag == ns + 'urlset'
urls = []
for entry in root:
 assert entry.tag == ns + 'url'
 assert len(entry.findall(ns + 'loc')) == len(entry.findall(ns + 'lastmod')) == 1
 url = entry.findtext(ns + 'loc')
 assert url.startswith('https://darjeelingtours.in/') and '?' not in url and '#' not in url, url
 stamp = entry.findtext(ns + 'lastmod')
 assert date.fromisoformat(stamp).isoformat() == stamp, url
 urls.append(url)
assert 0 < len(urls) == len(set(urls)) <= 50000
robots = Path('out/robots.txt').read_text().lower().splitlines()
assert 'allow: /' in robots and 'sitemap: https://darjeelingtours.in/sitemap.xml' in robots
FAQ_PATHS={'/northeast-india-tour-packages','/darjeeling-sikkim-tour-packages'}|{u for u in [urlsplit(x).path for x in urls] if u.startswith(('/international/','/things-to-do/','/tawang-meghalaya-tours/','/assam-kaziranga-tours/','/north-sikkim-gangtok-tours/'))}|{'/places-to-visit-in-north-east-india','/assam-kaziranga-tours'}|{'/'+m for m in re.findall(r'"?slug"?: "([a-z0-9-]+)"',Path('lib/intent-pages.ts').read_text()+Path('lib/assam-intents.ts').read_text()+Path('lib/seo-pages-data.ts').read_text())}
seen=set()
links=set()
for u in urls:
 path=urlsplit(u).path
 s=Path('out'+('/index' if path=='/' else path)+'.html').read_text()
 canonical=re.findall('<link rel="canonical" href="([^"]+)"',s)
 assert len(canonical)==1 and (canonical[0]==u or path=="/" and canonical[0]==u.rstrip("/")),u
 assert s.count('<h1')==1 and 'noindex' not in s,u
 for pat in ['<title>(.*?)</title>','<meta name="description" content="([^"]+)"']:
  v=re.findall(pat,s)
  assert len(v)==1 and v[0] not in seen,(u,v)
  seen.add(v[0])
 blocks=[json.loads(x) for x in re.findall('<script type="application/ld\\+json">(.*?)</script>',s)]
 assert len(blocks)==1+int('/destinations/' in path or '/guides/' in path or '/holidays/' in path or ('/packages/' in path and path != '/packages/south-india') or '/dmc/' in path or path in FAQ_PATHS),u
 if path.startswith('/dmc/'):
  nodes=next(b['@graph'] for b in blocks if b.get('@graph') and b['@graph'][0]['@type']=='Service')
  assert nodes[0]['url']==u==nodes[1]['itemListElement'][-1]['item'],u
 if path.startswith(('/holidays/','/packages/')) and path != '/packages/south-india':
  entities={item['@type']:item for block in blocks if isinstance(block,list) for item in block}
  assert entities['TouristTrip']['url']==u==entities['BreadcrumbList']['itemListElement'][-1]['item'],u
  assert len(entities['FAQPage']['mainEntity'])==s.count('<details class="faq"')>0,u
 if path in FAQ_PATHS:
  faq=[b for b in blocks if b.get('@type')=='FAQPage'][0]
  assert len(faq['mainEntity'])==s.count('<details class="faq"'),u
 for href in re.findall('<a [^>]*?href="(/[^"]*)"',s):
  links.add(urljoin(u,urlsplit(href).path))
policy=json.loads(Path('lib/seo-policy.json').read_text())
origin='https://darjeelingtours.in'
noindex={origin+p for p in policy['noindex']}
retired={origin+p for p in policy['redirects']}
assert Path('out/_redirects').read_text().split('\n')[:-1]==[f'{a} {b} 301' for a,b in policy['redirects'].items()]
for a,b in policy['redirects'].items():
 assert origin+b in urls, ('redirect target not indexable',b)
 assert not Path('out'+a+'.html').exists(), ('retired page still built',a)
for u in noindex:
 assert u not in urls and re.search('<meta name="robots" content="noindex, follow',Path('out'+urlsplit(u).path+'.html').read_text()),u
print(len(urls),'valid', len(noindex),'noindex', len(retired),'redirected', 'unlinked',set(urls)-links,'broken',links-set(urls)-noindex)
assert set(urls)<=links and links<=set(urls)|noindex

# The actual 404 document must remain outside the sitemap and help travellers
# recover without a catch-all redirect or misleading searchable soft 404.
not_found=Path("out/404.html").read_text()
assert "noindex" in not_found and "Page not found" in not_found
for href in ["/packages", "/destinations", "/contact", "/packages/south-india"]:
 assert f'href="{href}"' in not_found, href
 assert 'https://darjeelingtours.in'+href in urls, href
assert 'https://darjeelingtours.in/404' not in urls
assert 'https://darjeelingtours.in/404.html' not in urls
home=Path("out/index.html").read_text()
assert "Rukminigaon" not in home
assert "Contact our team to confirm your meeting location." in home
for city in ["Pune", "Ahmedabad"]:
 guide=Path(f'out/darjeeling-tour-package-from-{city.lower()}.html').read_text()
 assert f'href="/packages/darjeeling-heritage-toy-train?from={city}#quote"' in guide
print("404 recovery, office contact link and city-specific package links validated")
