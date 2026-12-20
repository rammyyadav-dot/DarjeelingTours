"""Check search and social previews in the Next.js export and print a CSV."""
import csv
import html
import re
import struct
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit

root = Path("out")
images = set()
writer = csv.writer(sys.stdout)
writer.writerow(["URL", "Title", "Description", "Tags", "Open Graph and X image", "Image alt text"])
for entry in ET.parse(root / "sitemap.xml").findall(".//{*}loc"):
    url = entry.text
    path = urlsplit(url).path.strip("/") or "index"
    source = (root / (path + ".html")).read_text()
    title = html.unescape(re.search(r"<title>(.*?)</title>", source)[1])
    tags = {k: html.unescape(v) for k, v in re.findall(r'<meta (?:property|name)="([^"]+)" content="([^"]*)"', source)}
    assert tags["og:url"].rstrip("/") == url.rstrip("/"), url
    assert tags["og:title"] == tags["twitter:title"] == title, url
    assert tags["og:description"] == tags["twitter:description"] == tags["description"], url
    assert tags["twitter:card"] == "summary_large_image"
    assert tags["og:image:alt"] == tags["twitter:image:alt"] != ""
    assert len(tags["description"]) <= 160 and len(title) <= 65, url
    image = tags["og:image"]
    assert image == tags["twitter:image"] and image not in images
    assert urlsplit(image).netloc == urlsplit(url).netloc
    images.add(image)
    data = (root / urlsplit(image).path.lstrip("/")).read_bytes()
    assert data.startswith(b"\xff\xd8") and len(data) > 20000
    from PIL import Image
    import io
    assert Image.open(io.BytesIO(data)).size == (1200, 630)
    writer.writerow([url, title, tags["description"], tags["keywords"], image, tags["og:image:alt"]])
assert images
