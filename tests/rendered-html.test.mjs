import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Cayuga House home page with SEO and accessibility landmarks", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Cayuga House \| Downtown Ithaca Vacation Rental<\/title>/i);
  assert.match(html, /<meta name="description" content="A downtown Ithaca vacation rental/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.cayugahouse\.com\/"/);
  assert.match(html, /<script type="application\/ld\+json">/);
  assert.match(html, /"@type":"LodgingBusiness"/);
  assert.match(html, /href="#main">Skip to content/);
  assert.match(html, /aria-label="Primary navigation"/);
  assert.match(html, /<main id="main">/);
  assert.match(html, /Ithaca Vacation Home Downtown Getaway/);
  assert.match(html, /alt="Illustration of Cayuga House in downtown Ithaca\."/);
  assert.equal((html.match(/class="home-summary-gallery"/g) ?? []).length, 2);
  assert.equal((html.match(/loading="lazy" src="\/assets\/0[5-7]-/g) ?? []).length, 3);
  assert.equal((html.match(/loading="lazy" src="\/assets\/2[5-7]-/g) ?? []).length, 3);
  assert.match(html, /class="map-frame"/);
  assert.match(html, /class="map-embed"/);
  assert.match(html, /maps\.google\.com\/maps\?q=42\.4474718,-76\.4996099/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("renders the copied public routes", async () => {
  const expectations = [
    ["/townhouse-704", "The Modern Vintage", "Amenities"],
    ["/townhouse-706", "The Bohemian", "Townhouse 706"],
    ["/attractions", "Things to Do Near Cayuga House", "Ithaca is Gorges"],
    ["/reviews", "Reviews", "Laura"],
    ["/contact-us", "Contact Us", "704 N. Cayuga St"],
  ];

  for (const [path, title, marker] of expectations) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), path);
    assert.match(html, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), path);
    assert.match(html, /aria-label="Primary navigation"/, path);
    assert.match(html, /<footer class="site-footer">/, path);
  }
});

test("uses local assets and removes starter preview files", async () => {
  const [page, layout, siteData, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/site-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(siteData, /\/assets\/04-cayuga-house\.jpg/);
  assert.match(layout, /Cayuga House \| Downtown Ithaca Vacation Rental/);
  assert.doesNotMatch(page + layout + siteData + packageJson, /codex-preview|SkeletonPreview|react-loading-skeleton/);
  await access(new URL("../public/assets/04-cayuga-house.jpg", import.meta.url));
  await access(new URL("../public/assets/02-cayuga-logo-redgold-trans-01.png", import.meta.url));
  await assert.rejects(access(new URL("app/_sites-preview/SkeletonPreview.tsx", templateRoot)));
});
