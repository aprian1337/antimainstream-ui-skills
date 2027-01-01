#!/usr/bin/env node
// Shows logo drafts where they will really be seen, and makes the favicon and app icon files.
//
//   node logo-sheet.mjs a.svg b.svg c.svg [--recommend 2] [--label Recommended] [--out .ui/logo]
//   node logo-sheet.mjs mark.svg --export public --background "#0b5d4e" --name "Product" [--small mark-small.svg]
//
// Exit code: 0 nothing will break, 1 something will, 2 could not run.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { launchBrowser, parseArgs } from "./browser.mjs";

const { options, positional: files } = parseArgs(process.argv.slice(2), { values: ["out", "recommend", "label", "export", "background", "name", "small"] });
const stop = (message) => {
  console.error(`${message}\nUsage: node logo-sheet.mjs <a.svg> [b.svg ...] [--recommend 2] [--label Recommended] [--out folder]\n       node logo-sheet.mjs <mark.svg> --export <folder> --background <color> --name <product> [--small <small.svg>]`);
  process.exit(2);
};
if (!files.length || files.length > 6) stop("Give one to six SVG files.");
for (const file of [...files, ...(options.small ? [options.small] : [])]) if (!existsSync(file) || !/\.svg$/i.test(file)) stop(`${file} is not an SVG file that exists.`);
const recommended = options.recommend === undefined ? 0 : Number(options.recommend);
if (options.recommend !== undefined && !(Number.isInteger(recommended) && recommended >= 1 && recommended <= files.length)) stop(`--recommend must be a number from 1 to ${files.length}.`);
if (options.export && files.length > 1) stop("Export one logo at a time.");
if (options.export && !options.background) stop("--export needs --background, because phones fill an empty background with a color you did not choose.");

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const uri = (file) => `data:image/svg+xml;base64,${readFileSync(file).toString("base64")}`;

/** What is in the file that will break or blur somewhere. */
function read(file) {
  const svg = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const broken = [], notes = [];
  const box = svg.match(/viewBox\s*=\s*["']\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (!box) broken.push("has no viewBox, so it cannot change size");
  if (/<text[\s>]/.test(svg)) broken.push("has <text>. Turn it into paths, or it shows another font on another computer");
  if (/<(animate|animateTransform|animateMotion|set)[\s>]|@keyframes|<script/.test(svg)) broken.push("moves. The still mark comes first; keep the moving one in its own file");
  if (/<image[\s>]|data:image\//.test(svg)) broken.push("holds a pixel picture. A logo is drawn as shapes");
  if (/<foreignObject/.test(svg)) broken.push("holds HTML, which most places do not show");
  if (/<filter[\s>]/.test(svg)) notes.push("uses a filter (shadow, blur or glow). The mark has to work without it");
  const shapes = (svg.replace(/<(defs|clipPath|mask)[\s>][\s\S]*?<\/\1>/g, "").match(/<(path|rect|circle|ellipse|polygon|polyline|line|use)[\s>/]/g) ?? []).length;
  if (shapes > 12) notes.push(`has ${shapes} shapes. Which of them would nobody miss?`);
  const colors = new Set((svg.match(/#[0-9a-f]{3,8}\b/gi) ?? []).map((c) => c.toLowerCase()));
  if (colors.size > 4) notes.push(`uses ${colors.size} colors. One or two are easier to remember and to print`);
  const ratio = box ? box[3] / box[4] : 1;
  return { file, name: path.basename(file, path.extname(file)), src: uri(file), broken, notes, ratio };
}

const logos = files.map(read);
const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 2 });

/** Share of the square in which the mark stands out from a background, at 32px. */
const visible = (src, background) => page.evaluate(async ([src, background]) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = Object.assign(document.createElement("canvas"), { width: 32, height: 32 });
  const g = canvas.getContext("2d");
  g.fillStyle = background;
  g.fillRect(0, 0, 32, 32);
  const empty = g.getImageData(0, 0, 1, 1).data;
  const k = Math.min(32 / (image.naturalWidth || 32), 32 / (image.naturalHeight || 32));
  const w = (image.naturalWidth || 32) * k, h = (image.naturalHeight || 32) * k;
  g.drawImage(image, (32 - w) / 2, (32 - h) / 2, w, h);
  const px = g.getImageData(0, 0, 32, 32).data;
  let seen = 0;
  for (let i = 0; i < px.length; i += 4) if (Math.hypot(px[i] - empty[0], px[i + 1] - empty[1], px[i + 2] - empty[2]) > 90) seen++;
  return seen / 1024;
}, [src, background]);

await page.setContent("<!doctype html><title>logo</title>");
for (const logo of logos) {
  try {
    const seen = { light: await visible(logo.src, "#ffffff"), dark: await visible(logo.src, "#202124") };
    const most = Math.max(seen.light, seen.dark);
    for (const name of ["light", "dark"]) {
      if (seen[name] < 0.04) logo.notes.push(`almost vanishes on a ${name} tab. Give it its own ${name} version`);
      else if (seen[name] < most * 0.8) logo.notes.push(`loses a part of itself on a ${name} tab. Give it its own ${name} version`);
    }
  } catch {
    logo.broken.push("does not open as a picture. Is the SVG valid, with xmlns set?");
  }
  if (logo.ratio > 1.4 || logo.ratio < 0.7) logo.notes.push("is far from square. Draw a compact mark for tabs and app icons");
}

// ---------- the sheet ----------

const img = (src, size, style = "") => `<img src="${src}" style="width:${size}px;height:${size}px;object-fit:contain;${style}">`;
const tab = (logo, dark) => `<div class="tab ${dark ? "dark" : ""}">${[16, 32].map((s) => `<span>${img(logo.src, s)}${escape(logo.name)}</span>`).join("")}</div>`;
const background = options.background ?? "#ffffff";
const rows = logos.map((logo, i) => `<section><h2>${i + 1}. ${escape(logo.name)}${i + 1 === recommended ? ` <b>${escape(options.label ?? "Recommended")}</b>` : ""}</h2><div class="row">
  <div>${img(logo.src, 220)}</div><div>${img(logo.src, 110, "filter:grayscale(1)")}</div>
  <div>${img(logo.src, 110, "filter:brightness(0)")}</div><div class="black">${img(logo.src, 110, "filter:brightness(0) invert(1)")}</div>
  <div class="tabs">${tab(logo, false)}${tab(logo, true)}</div>
  <div class="apps"><i style="background:${escape(background)}">${img(logo.src, 76)}</i><i style="background:${escape(background)};border-radius:50%">${img(logo.src, 64)}</i></div></div></section>`).join("");
await page.setContent(`<!doctype html><title>Logos</title><style>
body{margin:0;padding:28px;background:#fff;color:#111;font:14px/1.3 system-ui,sans-serif;width:1444px;box-sizing:border-box}h2{font-size:20px;margin:0 0 8px}h2 b{background:#111;color:#fff;font-size:14px;padding:4px 9px;margin-left:8px}
.head,.row{display:grid;grid-template-columns:270px 150px 150px 170px 350px 1fr;align-items:center}.head{color:#555;margin-bottom:16px}section{margin-bottom:26px}
.black{background:#000;display:grid;place-items:center;width:150px;height:150px}.tab{background:#e9ebee;padding:10px 14px;display:flex;gap:18px;margin:6px 0;border-radius:8px}.tab.dark{background:#202124;color:#eee}
.tab span{display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;max-width:130px}.tabs{padding-right:24px}.apps{display:flex;gap:18px}.apps i{width:110px;height:110px;border-radius:25px;display:grid;place-items:center;box-shadow:0 0 0 1px #0002}</style>
<div class="head"><span>As drawn</span><span>Gray</span><span>One color</span><span>Reversed</span><span>Browser tab, 16 and 32px</span><span>App icon</span></div>${rows}`);
await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => undefined))));
const out = options.out ?? ".ui/logo";
mkdirSync(out, { recursive: true });
await page.screenshot({ path: path.join(out, "sheet.png"), fullPage: true });

const bad = logos.some((logo) => logo.broken.length);
for (const logo of logos) {
  console.log(`${logo.file}: ${logo.broken.length + logo.notes.length ? "" : "nothing will break"}`.trim());
  for (const line of logo.broken) console.log(`  BROKEN ${line}.`);
  for (const line of logo.notes) console.log(`  look: it ${line}${line.endsWith("?") ? "" : "."}`);
}
console.log(`\nOpen ${path.join(out, "sheet.png")}. The script does not know what the mark means. Ask that yourself: "It is a ___, because ___."`);

// ---------- favicon and app icons ----------

if (options.export && bad) console.log("\nNo icons were made. Fix what is broken first.");
if (options.export && !bad) {
  const to = (name) => path.join(options.export, name);
  mkdirSync(options.export, { recursive: true });
  const small = options.small ? uri(options.small) : logos[0].src;
  const shot = async (src, size, share, fill) => {
    const view = await browser.newPage({ viewport: { width: size, height: size } });
    await view.setContent(`<!doctype html><title>icon</title><body style="margin:0;height:100vh;display:grid;place-items:center;background:${fill ? escape(fill) : "transparent"}"><img src="${src}" style="width:${share * 100}vw;height:${share * 100}vw;object-fit:contain">`);
    await view.evaluate(() => document.images[0].decode());
    const png = await view.screenshot({ omitBackground: !fill });
    await view.close();
    return png;
  };
  // An .ico file may hold a PNG: a 6 byte header, one 16 byte entry, then the picture.
  const png = await shot(small, 32, 1, null);
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.set([32, 32, 0, 0, 1, 0, 32, 0], 6);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  writeFileSync(to("favicon.ico"), Buffer.concat([head, png]));
  const source = options.small ?? files[0];
  if (path.resolve(source) !== path.resolve(to("icon.svg"))) copyFileSync(source, to("icon.svg"));
  writeFileSync(to("apple-touch-icon.png"), await shot(logos[0].src, 180, 0.76, options.background));
  for (const size of [192, 512]) writeFileSync(to(`icon-${size}.png`), await shot(logos[0].src, size, 0.76, options.background));
  // Android may cut everything outside the middle circle, which is 80% wide. A square of 56% fits inside it.
  writeFileSync(to("icon-mask-512.png"), await shot(logos[0].src, 512, 0.56, options.background));
  const manifest = to("site.webmanifest");
  const kept = existsSync(manifest);
  const name = options.name ?? logos[0].name;
  const icon = (src, size, purpose) => ({ src, type: "image/png", sizes: `${size}x${size}`, ...(purpose && { purpose }) });
  const icons = [icon("icon-192.png", 192), icon("icon-512.png", 512), icon("icon-mask-512.png", 512, "maskable")];
  if (!kept) writeFileSync(manifest, JSON.stringify({ name, icons }, null, 2) + "\n");
  console.log(`\nMade favicon.ico, icon.svg, apple-touch-icon.png, icon-192.png, icon-512.png and icon-mask-512.png in ${options.export}.`);
  console.log(kept ? `${manifest} was there already and is unchanged. Its "icons" should be:\n${JSON.stringify(icons, null, 2)}` : `Made ${manifest}.`);
  console.log(`\nIn <head>, with the address your site uses for that folder:\n<link rel="icon" href="/favicon.ico" sizes="32x32">\n<link rel="icon" href="/icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">`);
}
await browser.close();
process.exit(bad ? 1 : 0);
