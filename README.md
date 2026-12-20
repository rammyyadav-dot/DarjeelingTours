# DarjeelingTours
Use Node.js 24 and Corepack with the pinned pnpm version.

- Install with `corepack pnpm install --frozen-lockfile`.
- Start with `corepack pnpm dev`.
- Check types separately with `corepack pnpm exec tsc --noEmit --incremental false` because the Next configuration skips type errors.
- Generate the static site with `corepack pnpm build`.

For Cloudflare Pages use the static HTML export preset, build command `pnpm build` and output directory `out`. Set Node.js 24 and pnpm 12.3.4. Check the homepage, /about and /contact on the preview before attaching darjleeingtours.in. The enquiry page copies text locally and has no delivery service.
