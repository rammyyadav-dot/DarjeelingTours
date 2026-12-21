# Tailor-made holiday catalogue

The catalogue uses the 21 December 2026 100-package / 100-origin market research workbook. Each of the five regional collections has a canonical, destination-and-experience-specific product route at `/packages/<slug>`. The city selection only changes recommendations and quote context, not canonical URLs. Existing `/holidays`, regional hubs and travel guides remain intact; do not generate 10,000 city-product doorway pages.

The source-market prioritization is a commercial hypothesis, not verified keyword volume or a formal wealth ranking. The data represents proposed itineraries, not live availability. Do not add an Offer price, ratings, reviews, confirmed hotel, flight or guaranteed access without verified supplier evidence.

## Verification

- `python scripts/check-packages.py`: source counts, unique metadata, route nights and dates, market references.
- `pnpm exec tsc --noEmit`: types.
- `pnpm build`: static routes, including individual local share images.
- `python scripts/check-export.py`: all canonical URLs, indexability, internal links and schema.
- `python scripts/check-metadata.py`: search and social preview consistency and local image dimensions.

The design intentionally reuses existing Outfit/Inter typography, Himalayan palette, licensed regional photo pool and WhatsApp number. For illustrative photo galleries, use truthful alt text; do not claim an image depicts an exact hotel or activity unless verified. Final quoted prices, actual inclusions, accessibility and restricted-area permits need supplier confirmation.

Official planning references are available on each product page. These include Darjeeling district tourism, Sikkim Tourism permits, Meghalaya Tourism, Assam Tourism and Tawang district tourism / Arunachal e-ILP.
