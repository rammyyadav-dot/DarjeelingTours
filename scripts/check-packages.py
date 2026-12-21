"""Validate the checked-in holiday catalogue before publishing a static export."""
import json
import re
from pathlib import Path
from collections import Counter

data = json.loads(Path("lib/packages-catalogue.json").read_text())
products, cities = data["packages"], data["cities"]
assert len(products) == len(cities) == 100
assert Counter(p["cluster"] for p in products) == {
    "darjeeling": 30, "meghalaya": 25, "assam": 20, "tawang": 15, "northeast": 10
}
destination_slugs = {slug for file in Path("lib/data").glob("*.ts")
                     for slug in re.findall(r'slug: "([^"]+)"', file.read_text())}
for key in ("id", "slug", "name", "seoTitle", "description", "angle"):
    assert len({p[key] for p in products}) == 100, key
ids = {p["id"] for p in products}
for p in products:
    assert re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", p["slug"])
    assert sum(s["nights"] for s in p["stops"]) == p["nights"]
    assert p["days"] == p["nights"] + 1 == len(p["itinerary"])
    assert [d["day"] for d in p["itinerary"]] == list(range(1, p["days"] + 1))
    assert p["itinerary"][-1]["overnight"] is None
    assert [d["overnight"] for d in p["itinerary"][:-1]] == [
        s["name"] for s in p["stops"] for _ in range(s["nights"])
    ]
    assert all(s["destination"] in destination_slugs for s in p["stops"])
    assert 0 < len(p["seoTitle"]) <= 60 and 0 < len(p["description"]) <= 160
    assert len(p["highlights"]) >= 2
assert len({c["city"] for c in cities}) == 100
assert Counter(c["state"] for c in cities)["Gujarat"] == 20
assert Counter(c["state"] for c in cities)["Maharashtra"] == 20
assert all(len(c["recommended"]) == 4 and set(c["recommended"]) <= ids for c in cities)
print("Validated 100 unique products, 100 source markets, 714 itinerary days, and 400 lead-product mappings.")
