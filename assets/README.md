# Brand & Design Assets

Curated keeper images pulled from the explorervan.com WordPress media library
(see `scripts/extract-images.js` and `audit/image-manifest.csv`). These are the
go-to images for design work — mockups, landing pages, social graphics.

## Folders

- **brand/** — the Explorer globe mark (`explorer-van-favicon.png`) and the
  professional `EXPLORER-VANS-###` brand photo shoot (Chevy Express conversion,
  globe badge visible).
- **heroes/** — the current site's homepage/hero slider images.
  Note: `home-slide-van-on-road.webp` and `family-in-van.webp` appear to be
  generic stock (not Explorer vehicles) — fine as background/mood imagery,
  avoid where the actual product should be shown.
- **lifestyle/** — staged Explorer marketing photos (golf, soccer, boat,
  garage, shopping scenarios) for both Chevy/GMC and Ford Transit platforms,
  exterior and interior.
- **diagrams/** — overhead see-through floor-plan illustrations, 7- and
  9-passenger layouts, Chevy/GMC and Ford Transit.

## Notes

- No full wordmark/logo file exists in the media library — the site logo
  likely lives in the WordPress theme. Grab it from the theme (or a vector
  original) before serious brand work.
- The full 1,491-image library is NOT in this repo (see `.gitignore`);
  re-run `node scripts/extract-images.js` to fetch everything.
