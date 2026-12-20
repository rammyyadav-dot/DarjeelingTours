import re,json,xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urljoin,urlsplit
tree=ET.parse('out/sitemap.xml')
urls=[e.text for e in tree.findall('.//{*}loc')]
mods=[e.text for e in tree.findall('.//{*}lastmod')]
assert len(mods)==len(urls) and all(re.fullmatch(r'\d{4}-\d{2}-\d{2}(T.*)?',m) for m in mods),'every sitemap URL needs a lastmod date'
assert len(set(urls))==len(urls)>0
assert "Sitemap: "+urls[0]+"sitemap.xml" in Path("out/robots.txt").read_text()
FAQ_PATHS={'/northeast-india-tour-packages'}|{u for u in [urlsplit(x).path for x in urls] if u.startswith(('/international/','/things-to-do/','/tawang-meghalaya-tours/','/assam-kaziranga-tours/','/north-sikkim-gangtok-tours/'))}|{'/places-to-visit-in-north-east-india','/assam-kaziranga-tours'}|{'/'+m for m in re.findall(r'slug: "([a-z0-9-]+)"',Path('lib/intent-pages.ts').read_text()+Path('lib/assam-intents.ts').read_text())}
seen=set()
links=set()
for u in urls:
 path=urlsplit(u).path
 s=Path('out'+('/index' if path=='/' else path)+'.html').read_text()
 canonical=re.findall('<link rel="canonical" href="([^"]+)"',s)
 assert len(canonical)==1 and canonical[0].rstrip("/")==u.rstrip("/"),u
 assert s.count('<h1')==1 and 'noindex' not in s,u
 for pat in ['<title>(.*?)</title>','<meta name="description" content="([^"]+)"']:
  v=re.findall(pat,s)
  assert len(v)==1 and v[0] not in seen,(u,v)
  seen.add(v[0])
 blocks=[json.loads(x) for x in re.findall('<script type="application/ld\\+json">(.*?)</script>',s)]
 assert len(blocks)==1+int('/destinations/' in path or '/guides/' in path or '/holidays/' in path or '/dmc/' in path or path in FAQ_PATHS),u
 if path.startswith('/dmc/'):
  nodes=next(b['@graph'] for b in blocks if b.get('@graph') and b['@graph'][0]['@type']=='Service')
  assert nodes[0]['url']==u==nodes[1]['itemListElement'][-1]['item'],u
 if path.startswith('/holidays/'):
  entities={item['@type']:item for block in blocks if isinstance(block,list) for item in block}
  assert entities['TouristTrip']['url']==u==entities['BreadcrumbList']['itemListElement'][-1]['item'],u
  assert len(entities['FAQPage']['mainEntity'])==s.count('<details class="faq"')>0,u
 if path in FAQ_PATHS:
  faq=[b for b in blocks if b.get('@type')=='FAQPage'][0]
  assert len(faq['mainEntity'])==s.count('<details class="faq"'),u
 for href in re.findall('<a [^>]*?href="(/[^"]*)"',s):
  links.add(urljoin(u,urlsplit(href).path))
print(len(urls),'valid', 'unlinked',set(urls)-links,'broken',links-set(urls))
assert set(urls)==links
