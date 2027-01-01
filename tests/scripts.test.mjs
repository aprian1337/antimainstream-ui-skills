import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = path.join(root, "skills/check-ui/scripts/check-page.mjs");
const scan = path.join(root, "skills/check-ui/scripts/scan-source.mjs");
const capture = path.join(root, "skills/find-ui-references/scripts/capture-reference.mjs");
const render = path.join(root, "skills/make-ui-images/scripts/render-object.mjs");
const findImages = path.join(root, "skills/make-ui-images/scripts/find-images.mjs");
const preview = path.join(root, "skills/build-ui/scripts/preview-options.mjs");
const library = path.join(root, "skills/find-ui-references/scripts/library.mjs");
const logo = path.join(root, "skills/make-brand/scripts/logo-sheet.mjs");
const slop = path.join(root, "tests/fixtures/slop.html");
const tide = path.join(root, "examples/tide-table");
const temp = () => mkdtempSync(path.join(os.tmpdir(), "antimainstream-ui-skills-"));

const run = (script, args, cwd, env = {}) =>
  new Promise((resolve) => {
    execFile(process.execPath, [script, ...args], { cwd, encoding: "utf8", env: { ...process.env, ...env } }, (error, stdout, stderr) =>
      resolve({ code: error?.code ?? 0, stdout, stderr })
    );
  });

test("the generic page is caught", async () => {
  const cwd = temp();
  const { code, stdout } = await run(check, [slop, "--json", "--widths", "390,1440", "--themes", "light"], cwd);
  assert.equal(code, 1);
  const rules = new Set(JSON.parse(stdout).findings.map((f) => f.rule));
  for (const rule of [
    "contrast", "text-overlap", "missing-image", "invisible-text", "sideways-scroll", "no-name", "dead-link", "missing-font", "no-lang",
    "no-focus-ring", "reduced-motion", "gradient-text", "purple-gradient", "glass", "eyebrow", "all-centered",
    "icon-card-grid", "filler-copy", "vague-action", "invented-proof", "emoji-chrome", "reveal-everything", "average-look",
  ]) assert.ok(rules.has(rule), `${rule} was not reported`);
  assert.ok(existsSync(path.join(cwd, ".ui/shots")));
});

test("a screen filled with the default blue is caught, another color is not", async () => {
  const cwd = temp();
  const rules = async (name, color) => {
    const file = path.join(cwd, `${name}.html`);
    writeFileSync(file, `<!doctype html><html lang="en"><title>${name}</title><body style="margin:0"><main style="background:${color};color:#fff;min-height:100vh"><h1>Today</h1></main></body></html>`);
    const { stdout } = await run(check, [file, "--json", "--widths", "1440", "--themes", "light"], cwd);
    return JSON.parse(stdout).findings.map((f) => f.rule);
  };
  assert.ok((await rules("royal", "#2138b5")).includes("stock-blue"));
  assert.ok(!(await rules("bottle", "#0f4a3c")).includes("stock-blue"));
});

test("glass over a picture is fine, glass over a flat page is not", async () => {
  const cwd = temp();
  const rules = async (name, behind) => {
    const file = path.join(cwd, `${name}.html`);
    const panel = (left) => `<div style="position:absolute;left:${left}px;top:300px;width:300px;height:120px;background:#0c1626cc;backdrop-filter:blur(16px);color:#fff"><p>Sky</p></div>`;
    writeFileSync(file, `<!doctype html><html lang="en"><title>${name}</title><body style="margin:0;background:#0c1626;color:#fff"><main style="position:relative;min-height:100vh">${behind}<h1>Tonight</h1>${panel(40)}${panel(400)}</main></body></html>`);
    const { stdout } = await run(check, [file, "--json", "--widths", "1440", "--themes", "light"], cwd);
    return JSON.parse(stdout).findings.map((f) => f.rule);
  };
  assert.ok(!(await rules("sky", '<canvas width="1440" height="900" style="position:absolute;inset:0"></canvas>')).includes("glass"));
  assert.ok((await rules("flat", "")).includes("glass"));
});

test("a single matter of taste is a question and does not fail", async () => {
  const cwd = temp();
  const file = path.join(cwd, "dusk.html");
  writeFileSync(file, `<!doctype html><html lang="en"><title>Dusk</title><body style="margin:0;font-family:sans-serif"><main style="background:linear-gradient(#4a1fa8,#b05ce0);color:#fff;min-height:100vh"><h1>Tonight at dusk</h1></main></body></html>`);
  const { code, stdout } = await run(check, [file, "--json", "--widths", "1440", "--themes", "light"], cwd);
  const report = JSON.parse(stdout);
  assert.equal(report.findings.find((f) => f.rule === "purple-gradient")?.level, "style", stdout);
  assert.equal(code, 0, stdout);
});

test("dashes and dotted chips are reported, compound words are not", async () => {
  const cwd = temp();
  const page = async (name, body) => {
    const file = path.join(cwd, `${name}.html`);
    writeFileSync(file, `<!doctype html><html lang="en"><title>${name}</title><style>.chip{display:inline-block;padding:4px 12px;border:1px solid #777;border-radius:999px}.chip::before{content:"";display:inline-block;width:6px;height:6px;margin-right:6px;border-radius:50%;background:#0a7}</style><body style="background:#fff;color:#111"><main>${body}</main></body></html>`);
    const { stdout } = await run(check, [file, "--json", "--widths", "1440", "--themes", "light"], cwd);
    return JSON.parse(stdout).findings.map((f) => f.rule);
  };
  const bad = await page("bad", '<h1>Fast — and simple</h1><p><span class="chip">Open now</span></p>');
  assert.ok(bad.includes("dash-copy") && bad.includes("dot-chip"), bad.join());
  const good = await page("good", "<h1>Sign-in for walk-ins</h1><p>Open 9 to 5.</p>");
  assert.ok(!good.includes("dash-copy") && !good.includes("dot-chip"), good.join());
});

test("the example page passes", async () => {
  const [page, source] = await Promise.all([
    // The sky and water deliberately change with the hour. Check a reproducible daytime view.
    run(check, [path.join(tide, "index.html"), "--json", "--at", "2026-12-24T12:27:30Z"], temp()),
    run(scan, [".", "--json"], tide),
  ]);
  assert.equal(page.code, 0, page.stdout || page.stderr);
  assert.equal(source.code, 0, source.stdout);
});

test("the browser clock can be fixed for time-dependent pages", async () => {
  const cwd = temp();
  const file = path.join(cwd, "clock.html");
  const at = "2026-12-24T12:00:00Z";
  writeFileSync(file, `<!doctype html><html lang="en"><title>Clock</title><body style="margin:0;background:#0f4a3c;color:#fff"><main><h1>Clock</h1></main><script>
    if (Date.now() !== Date.parse("${at}") || new Date().getHours() !== 12) throw new Error("Clock was not fixed to UTC");
  </script></body></html>`);
  const { code, stdout, stderr } = await run(check, [file, "--json", "--widths", "1440", "--themes", "light", "--at", at], cwd, { TZ: "Asia/Jakarta" });
  assert.equal(code, 0, stdout || stderr);
  assert.equal((await run(check, [file, "--at", "invalid"], cwd)).code, 2);
});

test("the before and after pages differ the way the README says", async () => {
  const pages = ["coffee-landing", "gym-dashboard", "barber-booking", "plant-shop", "hum-to-score", "observatory", "ceramics-sales"].flatMap((name) => ["without", "with"].map((kind) => [name, kind]));
  await Promise.all(pages.map(async ([name, kind]) => {
    const file = path.join(root, "examples/before-after", name, `${kind}.html`);
    const cwd = kind === "with" ? path.dirname(file) : temp(); // Its folder may hold a ui-check.json with reasons.
    const { stdout } = await run(check, [file, "--json", "--widths", "390,1440", "--themes", "light", "--at", "2026-12-30T15:30:00Z"], cwd);
    const report = JSON.parse(stdout);
    if (kind === "with") assert.ok(report.pass, `${name}: ${stdout}`);
    else assert.ok(report.findings.some((f) => f.level !== "note"), `${name}: nothing to ask about the page without the skills`);
  }));
});

test("the pages made with the library pass", async () => {
  await Promise.all(readdirSync(path.join(root, "examples/library"), { withFileTypes: true }).filter((e) => e.isDirectory()).map(async ({ name }) => {
    const cwd = path.join(root, "examples/library", name);
    const { code, stdout } = await run(check, ["index.html", "--json", "--widths", "390,1440", "--themes", "light"], cwd);
    assert.equal(code, 0, `${name}: ${stdout}`);
  }));
});

test("a tell can be allowed with a reason, and only with one", async () => {
  const cwd = temp();
  const args = [slop, "--json", "--widths", "1440", "--themes", "light"];
  writeFileSync(path.join(cwd, "ui-check.json"), JSON.stringify({ allow: [{ rule: "glass", reason: "Panels float above a live map" }, { rule: "contrast", reason: "Trying to hide a broken thing" }] }));
  const report = JSON.parse((await run(check, args, cwd)).stdout);
  assert.deepEqual(report.allowed.map((f) => f.rule), ["glass"]);
  assert.ok(report.findings.some((f) => f.rule === "contrast"));
  writeFileSync(path.join(cwd, "ui-check.json"), JSON.stringify({ allow: [{ rule: "glass", reason: "nice" }] }));
  assert.equal((await run(check, args, cwd)).code, 2);
});

test("the source scan reads code and the design record", async () => {
  const cwd = temp();
  writeFileSync(path.join(cwd, "a.css"), "button{outline:none;transition:all .3s}\n@keyframes x{to{opacity:1}}\n.b{color:#12ab34}");
  writeFileSync(path.join(cwd, "a.tsx"), '<div\n  onClick={go}>x</div>\n<div className="from-purple-500 to-indigo-600" />');
  writeFileSync(path.join(cwd, "DESIGN.md"), "# D\n\n## References\n\n[One](https://one.example)\n\n## Color\n\n#111111 #222222 #333333");
  const { code, stdout } = await run(scan, [".", "--json"], cwd);
  assert.equal(code, 1);
  const rules = new Set(JSON.parse(stdout).findings.map((f) => f.rule));
  for (const rule of ["outline-removed", "transition-all", "no-reduced-motion", "click-on-div", "stock-gradient", "no-references", "undeclared-color"]) {
    assert.ok(rules.has(rule), `${rule} was not reported`);
  }
});

test("a reference is measured", async () => {
  const cwd = temp();
  const { code } = await run(capture, [path.join(tide, "index.html"), "--screens", "2"], cwd);
  assert.equal(code, 0);
  const dir = path.join(cwd, ".ui/references", readdirSync(path.join(cwd, ".ui/references"))[0]);
  const { desktop } = JSON.parse(readFileSync(path.join(dir, "measurements.json"), "utf8"));
  assert.equal(desktop.type.h1.family, "Overpass Variable");
  assert.equal(desktop.type.h1.weight, "800");
  assert.equal(desktop.type.h1.tracking, "-0.04em");
  assert.ok(existsSync(path.join(dir, "phone-1.png")));
});

test("an object is rendered from code", async () => {
  const cwd = temp();
  const { code, stderr } = await run(render, [path.join(root, "skills/make-ui-images/assets/object.example.mjs"), "--out", path.join(cwd, "cup.webp"), "--width", "400"], root);
  assert.equal(code, 0, stderr);
  const file = readFileSync(path.join(cwd, "cup.webp"));
  assert.equal(file.toString("latin1", 8, 12), "WEBP");
  assert.ok(file.length > 3000, "the picture looks empty");
});

// The image sites are played by a local server, with answers in the shape of the real ones.
test("free pictures are found, filtered by license and credited", async () => {
  const cwd = temp();
  const photo = readFileSync(path.join(root, "docs/tide-desktop.jpg"));
  const server = createServer((request, response) => {
    const at = `http://localhost:${server.address().port}`;
    const json = (body) => response.setHeader("content-type", "application/json").end(JSON.stringify(body));
    const { pathname } = new URL(request.url, at);
    if (pathname === "/v1/images/") return json({ results: [
      { title: "Chalk | hands", creator: "Ana", license: "by", license_url: "https://creativecommons.org/licenses/by/2.0/", foreign_landing_url: "https://example.org/1", url: `${at}/a.jpg`, thumbnail: `${at}/a.jpg`, width: 3000, height: 2000, source: "flickr" },
      { title: "Too small", creator: "Bo", license: "cc0", foreign_landing_url: "https://example.org/2", url: `${at}/a.jpg`, thumbnail: `${at}/a.jpg`, width: 300, height: 200 },
    ] });
    const info = (license, id) => ({ title: `File:Plate ${id}.jpg`, index: id, imageinfo: [{ url: `${at}/b.jpg`, thumburl: `${at}/b.jpg`, descriptionurl: `https://example.org/c${id}`, width: 2400, height: 1600, extmetadata: { LicenseShortName: { value: license }, Artist: { value: "<a href='#'>Cy</a>" } } }] });
    if (pathname === "/w/api.php") return json({ query: { pages: { 1: info("Public domain", 1), 2: info("CC BY-SA 4.0", 2) } } });
    return response.setHeader("content-type", "image/jpeg").end(photo);
  });
  await new Promise((resolve) => server.listen(0, resolve));
  const base = `http://localhost:${server.address().port}`;
  const env = { OPENVERSE_URL: base, COMMONS_URL: base };
  try {
    const search = await run(findImages, ["barbell", "--shape", "wide"], cwd, env);
    assert.equal(search.code, 0, search.stderr);
    const found = JSON.parse(readFileSync(path.join(cwd, ".ui/images/found.json"), "utf8"));
    assert.deepEqual(found.map((p) => p.license).sort(), ["by", "pdm"]);
    assert.ok(existsSync(path.join(cwd, ".ui/images/sheet.jpg")));
    const taken = await run(findImages, ["--take", "1,2", "--to", "img", "--width", "800"], cwd, env);
    assert.equal(taken.code, 0, taken.stderr);
    const credits = readFileSync(path.join(cwd, "img/CREDITS.md"), "utf8");
    assert.match(credits, /Chalk hands\]\(https:\/\/example\.org\/1\) \| Ana \| \[CC BY\]/);
    assert.match(credits, /\| Cy \| Public domain/);
    assert.equal(readdirSync(path.join(cwd, "img")).filter((f) => f.endsWith(".webp")).length, 2);
  } finally {
    server.close();
  }
});

test("design options are shown side by side, and bad ones are named", async () => {
  const cwd = temp();
  const page = (name, body, css, extra = "") => writeFileSync(path.join(cwd, `${name}.html`), `<!doctype html><html lang="en"><title>${name} & co</title><style>body{margin:0}${css}</style><h1>${body}</h1>${extra}</html>`);
  page("red", "One", "body{background:#c21}h1{font-family:serif}");
  page("dark", "Two", "body{background:#012}h1{font-family:monospace}");
  page("pale", "Three", "body{background:#fe9}h1{font-family:cursive}", `<p id="p">"quotes" &amp; more</p><script>document.querySelector("#p").textContent += "!"</script>`);
  const good = await run(preview, ["red.html", "dark.html", "pale.html", "--recommend", "3", "--label", "Pilihan AI"], cwd);
  assert.equal(good.code, 0, good.stdout + good.stderr);
  assert.doesNotMatch(good.stdout, /Note|Broken/);
  for (const file of ["options.png", "option-3-phone.png"]) assert.ok(existsSync(path.join(cwd, ".ui/options", file)), file);
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  try {
    const tab = await browser.newPage();
    await tab.goto(pathToFileURL(path.join(cwd, ".ui/options/index.html")).href);
    assert.equal(await tab.frameLocator("iframe").locator("p").textContent(), '"quotes" & more!');
    assert.match(await tab.locator("[aria-pressed=true]").textContent(), /3\. pale & co \(Pilihan AI\)/);
    await tab.getByRole("button", { name: "1. red" }).click();
    assert.equal(await tab.frameLocator("iframe").locator("h1").textContent(), "One");
  } finally {
    await browser.close();
  }
  mkdirSync(path.join(cwd, ".ui/styles"), { recursive: true });
  for (const [name, css] of [["a", "body{background:#c21}h1{font-family:serif}"], ["b", "body{background:#012}h1{font-family:monospace}"], ["c", "body{background:#fe9}h1{font-family:cursive}"]]) {
    writeFileSync(path.join(cwd, `.ui/styles/${name}.html`), `<!doctype html><html lang="en"><title>Same</title><style>${css}</style><h1>Same</h1></html>`);
  }
  assert.equal((await run(preview, ["a", "b", "c"].map((name) => `.ui/styles/${name}.html`), cwd)).code, 0);
  assert.match(readFileSync(path.join(cwd, ".ui/styles/index.html"), "utf8"), />1\. a<[\s\S]*>3\. c</);
  page("twin", "One", "body{background:#c21}h1{font-family:serif}");
  page("wide", "Wide", "h1{width:3000px}", '<img src="cat.png" alt="">');
  const bad = await run(preview, ["red.html", "twin.html", "wide.html"], cwd);
  assert.equal(bad.code, 1);
  for (const text of [/1 and 2 look almost the same/, /wider than the screen/, /uses other files/]) assert.match(bad.stdout, text);
  assert.equal((await run(preview, ["red.html", "dark.html"], cwd)).code, 2);
});

test("logo drafts are tested small and become icon files", async () => {
  const cwd = temp();
  const svg = (name, inside) => writeFileSync(path.join(cwd, name), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${inside}</svg>`);
  svg("good.svg", '<path fill="#e4572e" d="M8 8h48v48H32V32H8z"/>');
  svg("black.svg", '<circle cx="32" cy="32" r="30" fill="#1c1c1c"/>');
  svg("half.svg", '<path fill="#14213d" d="M0 0h20v64H0z"/><path fill="#ff4b2b" d="M30 0h30v30H30z"/>');
  svg("bad.svg", '<text y="40">Hi</text><circle r="9"><animate attributeName="r" to="3" dur="1s"/></circle>');
  const first = await run(logo, ["good.svg", "black.svg", "half.svg", "--recommend", "1", "--label", "Rekomendasi"], cwd);
  assert.equal(first.code, 0, first.stderr);
  assert.match(first.stdout, /good\.svg: nothing will break/);
  assert.match(first.stdout, /almost vanishes on a dark tab/);
  assert.match(first.stdout, /half\.svg:\s+look: it loses a part of itself on a dark tab/);
  assert.ok(existsSync(path.join(cwd, ".ui/logo/sheet.png")));
  const bad = await run(logo, ["bad.svg", "--export", "no", "--background", "#fff"], cwd);
  assert.equal(bad.code, 1);
  assert.match(bad.stdout, /<text>[\s\S]*moves/);
  assert.ok(!existsSync(path.join(cwd, "no")));
  const made = await run(logo, ["good.svg", "--export", "public", "--background", "#ffffff", "--name", "Good"], cwd);
  assert.equal(made.code, 0, made.stderr);
  const width = (file, at = 16) => readFileSync(path.join(cwd, "public", file)).readUInt32BE(at);
  assert.deepEqual(["apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-mask-512.png"].map((f) => width(f)), [180, 192, 512, 512]);
  assert.equal(width("favicon.ico", 22 + 16), 32);
  assert.equal(JSON.parse(readFileSync(path.join(cwd, "public/site.webmanifest"), "utf8")).icons.length, 3);
  assert.equal((await run(logo, ["good.svg", "--export", "x"], cwd)).code, 2);
  assert.equal((await run(logo, ["good.svg", "--recommend", "4"], cwd)).code, 2);
});

test("every skill has valid front matter and working links", () => {
  for (const name of readdirSync(path.join(root, "skills"))) {
    const dir = path.join(root, "skills", name);
    const text = readFileSync(path.join(dir, "SKILL.md"), "utf8");
    assert.equal(text.match(/^name: (.+)$/m)[1], name);
    assert.ok(text.match(/^description: (.+)$/m)[1].length <= 1024, `${name}: description too long`);
    const paths = [...text.matchAll(/\]\((?!https?:)([^)#]+)/g), ...text.matchAll(/`(\.\.\/[^`]+)`/g)].map((m) => m[1]);
    assert.doesNotMatch(text.match(/^description: (.+)$/m)[1], /^[^"']*: /, `${name}: a colon in the description breaks the YAML`);
    for (const target of paths) assert.ok(existsSync(path.join(dir, target)), `${name}: ${target} does not exist`);
  }
  const main = readFileSync(path.join(root, "skills/build-ui/SKILL.md"), "utf8");
  for (const name of readdirSync(path.join(root, "skills"))) if (name !== "build-ui") assert.ok(main.includes(`](../${name}/SKILL.md) |`), `build-ui does not say when to use ${name}`);
  const copies = ["build-ui", "check-ui", "find-ui-references", "make-ui-images", "make-brand"].map((s) => readFileSync(path.join(root, `skills/${s}/scripts/browser.mjs`), "utf8"));
  assert.equal(new Set(copies).size, 1, "the copies of browser.mjs differ");
});

test("every reference in the library is complete and has a source", () => {
  const load = (set) => JSON.parse(readFileSync(path.join(root, `skills/find-ui-references/library/${set}.json`), "utf8"));
  const [worlds, products, compositions, fonts, kinds, twists] = ["worlds", "products", "compositions", "fonts", "kinds", "twists"].map(load);
  assert.ok(worlds.length >= 100 && products.length >= 40);
  const ids = [...worlds, ...products, ...compositions, ...fonts, ...kinds, ...twists].map((item) => item.id);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], "ids are used twice");
  for (const item of [...worlds, ...products]) {
    for (const [name, hex] of Object.entries(item.colors)) assert.match(hex, /^#[0-9a-f]{6}$/, `${item.id}: ${name}`);
    assert.ok(item.tags.length >= 3 && item.source, item.id);
  }
  for (const w of worlds) {
    assert.ok(Object.keys(w.colors).length >= 3, `${w.id}: colors`);
    assert.match(w.source, /^https:\/\//, w.id);
    for (const field of ["look", "build", "type", "motion", "family"]) assert.ok(w[field], `${w.id}: ${field}`);
  }
  for (const p of products) assert.match(p.source, /^@?[\w./-]+@\d+\.\d+\.\d+/, `${p.id}: no pinned package`);
  const wild = load("wild");
  assert.ok(wild.length >= 2000);
  assert.equal(new Set([...ids, ...wild.map((w) => w.id)]).size, ids.length + wild.length, "a wild id is used twice");
  for (const w of wild) assert.ok(w.name && w.kind && w.source.startsWith("https://en.wikipedia.org/wiki/"), w.id);
  for (const k of kinds) {
    for (const id of k.worlds) assert.ok(worlds.some((w) => w.id === id), `${k.id}: no world ${id}`);
    for (const id of k.products) assert.ok(products.some((p) => p.id === id), `${k.id}: no product ${id}`);
  }
});

test("a brief knows the product and gives different directions, every time", async () => {
  const kinds = { "booking app for a barbershop": "barbershop", "plant shop": "plants", "podcast player": "podcast", "personal budget tracker": "budget", "rooms to rent for students": "real-estate", "dental clinic front desk": "clinic", "restaurant menu": "restaurant", "train times": "transport", "appointment booking for a neighborhood barbershop": "barbershop", "neighborhood dues and spending for a treasurer": "community-cash", "a small laundry where customers follow their wash": "laundry" };
  await Promise.all(Object.entries(kinds).map(async ([request, kind]) => {
    const cwd = temp();
    const seen = new Set();
    for (let round = 0; round < 6; round++) {
      const { code, stdout, stderr } = await run(library, ["brief", request, "--json", "--seed", `${request}${round}`], cwd);
      assert.equal(code, 0, stderr);
      const brief = JSON.parse(stdout);
      assert.equal(brief.kind.id, kind, request);
      assert.equal(brief.directions.length, 3);
      assert.equal(new Set(brief.sparks.map((s) => s.kind)).size, 3, `${request}: wild leads`);
      assert.equal(new Set(brief.directions.map((d) => d.world.family)).size, 3, `${request}: same family twice`);
      const hues = brief.directions.map((d) => d.colors.hue).filter((h) => h !== null);
      for (const [i, a] of hues.entries()) for (const b of hues.slice(i + 1)) {
        assert.ok(Math.min(Math.abs(a - b), 360 - Math.abs(a - b)) >= 40, `${request}: two directions share a color`);
      }
      for (const d of brief.directions) {
        assert.ok(!seen.has(d.world.id), `${request}: ${d.world.id} came back`);
        seen.add(d.world.id);
        assert.ok(d.colors.ratio >= 4.5, `${request}: ${d.world.id} has unreadable text`);
      }
    }
  }));
});

test("the library answers in words and repeats a brief from its seed", async () => {
  const cwd = temp();
  const again = () => run(library, ["brief", "bakery", "--seed", "x", "--log", "none"], cwd);
  const [one, two] = [await again(), await again()];
  assert.equal(one.stdout, two.stdout);
  assert.match(one.stdout, /What everybody does\. Do it much better/);
  assert.match(one.stdout, /not a style to follow/);
  // The agent finds its own fonts and colors, so a brief never names any.
  assert.doesNotMatch(one.stdout, /#[0-9a-f]{6}|\*\*(Type|Color)/i);
  assert.ok(!existsSync(path.join(cwd, ".ui")));
  const search = await run(library, ["search", "waiting in line", "--in", "worlds"], cwd);
  assert.equal(search.code, 0);
  const shown = await run(library, ["show", "sbb"], cwd);
  assert.match(shown.stdout, /npmjs\.com\/package\/@sbb-esta\/lyne-design-tokens\/v\//);
  assert.equal((await run(library, ["show", "nothing-here"], cwd)).code, 2);
  assert.equal((await run(library, ["search", "x", "--in", "recipes"], cwd)).code, 2);
});
