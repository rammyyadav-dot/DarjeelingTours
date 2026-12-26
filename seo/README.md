# Darjeeling keyword plan (100 pages)

`keyword-plan.csv` lists 100 high-intent Darjeeling holiday-package keywords grouped into 9 clusters, each with a search intent, an editorial priority, a page title (65 characters or fewer), a tagline, and the page URL (an existing page, or a proposed one).

**Search volume, competition and bid columns are intentionally blank.** They come from Google Keyword Planner, which needs a Google Ads account. Paste a Keyword Planner export next to this file, then sort by volume to finalise the build order.

Do not put prices, EMI or "free cancellation" claims in titles or taglines unless they are confirmed terms.

## Generated pages

The 65 "New page" rows are built by `scripts/gen-seo-pages.py`, which writes `lib/seo-pages-data.ts`. They render through `app/[slug]/page.tsx` using the shared intent-page layout, are listed on `/darjeeling-trip-ideas`, and appear in the sitemap. Re-run the script after editing it:

```bash
python3 scripts/gen-seo-pages.py
```

## Retired and noindexed pages

`lib/seo-policy.json` lists pages that 301 to another page and pages that are kept out of search results. When you change `redirects`, change `public/_redirects` to match; `scripts/check-export.py` fails if they differ. Pages retired this way are no longer built or listed in the sitemap.
