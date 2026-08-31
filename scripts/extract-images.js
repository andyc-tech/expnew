#!/usr/bin/env node
/**
 * extract-images.js
 * Pulls ORIGINAL full-resolution images from a WordPress site's media library
 * via the public REST API. No credentials needed.
 *
 * Usage:   node extract-images.js
 * Output:  ./extracted-images/           (the image files)
 *          ./extracted-images/manifest.csv  (audit sheet)
 *
 * Requires Node 18+ (built-in fetch). No npm installs.
 */

const fs = require("fs");
const path = require("path");

const SITE = "https://www.explorervan.com";
const OUT_DIR = path.join(process.cwd(), "extracted-images");
const PER_PAGE = 100;
const DELAY_MS = 250; // be polite to the server

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": "image-extractor/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return { json: await res.json(), headers: res.headers };
}

async function downloadFile(url, dest, attempt = 1) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "image-extractor/1.0" } });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (err) {
    if (attempt < 3) {
      await sleep(1000 * attempt);
      return downloadFile(url, dest, attempt + 1);
    }
    throw err;
  }
}

/**
 * WordPress caps big uploads at 2560px and serves "-scaled.jpg" as the main file,
 * keeping the true original on disk. If media_details.original_image is present,
 * reconstruct the original's URL from the scaled one.
 */
function resolveOriginalUrl(item) {
  const scaledUrl = item.source_url;
  const orig = item.media_details && item.media_details.original_image;
  if (orig) {
    return scaledUrl.replace(/[^/]+$/, orig);
  }
  return scaledUrl;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const rows = [
    ["filename", "width", "height", "bytes", "mime", "alt_text", "title", "caption", "source_url", "category"].join(","),
  ];

  let page = 1;
  let totalPages = 1;
  let downloaded = 0;
  let skipped = 0;
  let missingAlt = 0;

  do {
    const url = `${SITE}/wp-json/wp/v2/media?per_page=${PER_PAGE}&page=${page}&media_type=image`;
    console.log(`Fetching media list page ${page}...`);
    const { json: items, headers } = await fetchJson(url);
    totalPages = parseInt(headers.get("x-wp-totalpages") || "1", 10);

    for (const item of items) {
      const srcUrl = resolveOriginalUrl(item);
      const filename = decodeURIComponent(srcUrl.split("/").pop());
      const dest = path.join(OUT_DIR, filename);

      if (fs.existsSync(dest)) {
        skipped++;
        continue;
      }

      let bytes = 0;
      try {
        bytes = await downloadFile(srcUrl, dest);
        downloaded++;
        process.stdout.write(`  ✓ ${filename} (${(bytes / 1024).toFixed(0)} KB)\n`);
      } catch (err) {
        process.stdout.write(`  ✗ FAILED ${filename}: ${err.message}\n`);
        continue;
      }

      const alt = (item.alt_text || "").trim();
      if (!alt) missingAlt++;

      const md = item.media_details || {};
      rows.push(
        [
          filename,
          md.width ?? "",
          md.height ?? "",
          bytes,
          item.mime_type ?? "",
          alt,
          item.title && item.title.rendered ? item.title.rendered : "",
          item.caption && item.caption.rendered
            ? item.caption.rendered.replace(/<[^>]+>/g, "").trim()
            : "",
          srcUrl,
          "", // category: fill during audit — interior / exterior / detail / lifestyle
        ]
          .map(csvEscape)
          .join(",")
      );

      await sleep(DELAY_MS);
    }

    page++;
  } while (page <= totalPages);

  fs.writeFileSync(path.join(OUT_DIR, "manifest.csv"), rows.join("\n"));

  console.log("\n---- Done ----");
  console.log(`Downloaded: ${downloaded}`);
  console.log(`Skipped (already present): ${skipped}`);
  console.log(`Missing alt text: ${missingAlt}`);
  console.log(`Manifest: ${path.join(OUT_DIR, "manifest.csv")}`);
  console.log("\nNext: open manifest.csv and fill the 'category' column");
  console.log("(interior / exterior / detail / lifestyle) — that's the audit.");
}

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
