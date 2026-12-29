// Validate the static files that GitHub Pages will actually serve.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { parseDocument, DomUtils } = require("htmlparser2");
const { SITE_URL, SITE_NAME } = require("../src/data/site.ts");

const read = (file) => fs.readFileSync(`out/${file}`, "utf8");
const files = new Set(fs.readdirSync("out", { recursive: true }));
const sitemap = parseDocument(read("sitemap.xml"), { xmlMode: true });
const locations = DomUtils.getElementsByTagName("loc", sitemap).map(DomUtils.textContent);
const canonicalUrls = new Set();
const postDescriptions = new Set();

assert.equal(locations.length, new Set(locations).size, "Duplicate sitemap URL");
assert.ok(read("robots.txt").includes(`Sitemap: ${SITE_URL}/sitemap.xml`));

for (const file of files) {
  if (!file.endsWith(".html")) continue;
  const route = file === "index.html" ? "/" : "/" + file.slice(0, -5);
  const url = new URL(route, SITE_URL).href;
  const doc = parseDocument(read(file));
  const tags = (name) => DomUtils.getElementsByTagName(name, doc);
  const meta = tags("meta");
  const value = (name) =>
    meta.find(({ attribs: a }) => (a.name || a.property) === name)?.attribs.content;
  const schemas = tags("script")
    .filter((el) => el.attribs.type === "application/ld+json")
    .map((el) => JSON.parse(DomUtils.textContent(el)));

  // Check exact case even when the local filesystem is case-insensitive.
  function checkLocalPath(href) {
    const link = new URL(href, url);
    if (link.origin !== SITE_URL) return;
    const path = decodeURIComponent(link.pathname).slice(1) || "index.html";
    assert.ok(files.has(path) || files.has(`${path}.html`), `${file} links to missing ${href}`);
  }
  for (const el of tags("a")) if (el.attribs.href) checkLocalPath(el.attribs.href);
  for (const el of tags("img")) checkLocalPath(el.attribs.src);

  if (file === "404.html" || file === "_not-found.html") {
    assert.match(value("robots"), /noindex/);
    continue;
  }

  const links = tags("link").filter((el) => el.attribs.rel === "canonical");
  assert.equal(links.length, 1, `Expected one canonical URL in ${file}`);
  const canonical = new URL(links[0].attribs.href).href;
  const refresh = meta.find((el) => el.attribs["http-equiv"] === "refresh");
  if (refresh) {
    assert.equal(refresh.attribs.content, `0;url=${new URL(canonical).pathname}`, file);
    assert.ok(locations.includes(canonical), `Redirect to a noncanonical page in ${file}`);
    if (route === "/cv") assert.equal(canonical, SITE_URL + "/about");
    continue;
  }

  const alias =
    route === "/blog/1"
      ? "/blog"
      : route === `/books/${new Date().getFullYear()}`
        ? "/books"
        : route;
  assert.equal(canonical, new URL(alias, SITE_URL).href, file);
  assert.equal(new URL(value("og:url")).href, canonical, file);
  assert.ok(!value("robots")?.includes("noindex"), file);
  assert.ok(value("description")?.trim(), `Missing description in ${file}`);
  assert.equal(value("og:description"), value("description"), file);
  assert.ok(DomUtils.textContent(tags("title")[0]).includes(SITE_NAME), file);
  checkLocalPath(value("og:image"));
  if (canonical === url) canonicalUrls.add(url);

  if (route === "/") {
    const graph = schemas.find((s) => s["@graph"])["@graph"];
    assert.ok(graph.some((s) => s["@type"] === "WebSite" && s.name === SITE_NAME));
    assert.ok(graph.some((s) => s["@type"] === "Person" && s.url === SITE_URL + "/about"));
  }
  if (route === "/about") {
    const profile = schemas.find((s) => s["@type"] === "ProfilePage");
    assert.equal(profile?.mainEntity.name, SITE_NAME);
    assert.equal(profile.mainEntity.url, url);
    const { givenName, familyName, alternateName } = profile.mainEntity;
    assert.equal(`${givenName} ${familyName}`, SITE_NAME);
    // Keep search misspellings in the visible clarification, out of the profile's aliases.
    const note = DomUtils.getElementById("spelling", doc);
    assert.ok(note, "Missing About page spelling note");
    const text = DomUtils.textContent(note).replace(/\s+/g, " ");
    assert.match(text, /\bMatthew Osborne\b/);
    assert.match(text, /\bOsborn\b/);
    for (const alias of alternateName) assert.doesNotMatch(alias, /\bOsborne\b/i);
  }
  if (route.startsWith("/blog/post/")) {
    const post = schemas.find((s) => s["@type"] === "BlogPosting");
    assert.equal(post?.url, url, file);
    assert.equal(post.author.url, SITE_URL + "/about");
    assert.equal(post.description, value("description"));
    assert.equal(post.datePublished, tags("time")[0].attribs.datetime);
    assert.ok(!postDescriptions.has(post.description), `Duplicate description in ${file}`);
    postDescriptions.add(post.description);
  }
}

assert.ok(files.has("cv.html") && files.has("about.html"));
assert.deepEqual(
  new Set(locations),
  canonicalUrls,
  "Sitemap must match the exported canonical pages",
);
console.log(
  `Checked ${canonicalUrls.size} canonical pages and ${postDescriptions.size} blog posts.`,
);
