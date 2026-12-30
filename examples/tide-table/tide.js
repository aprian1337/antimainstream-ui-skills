// Sample tide: four real constituents (speeds in degrees per hour) with made-up size and phase.
const PARTS = [
  { speed: 28.984104, size: 1.55, phase: 40 }, // Moon, twice a day
  { speed: 30.0, size: 0.5, phase: 75 }, // Sun, twice a day
  { speed: 15.041069, size: 0.18, phase: 110 },
  { speed: 13.943036, size: 0.14, phase: 20 },
];
const MEAN = 2.6;
const BAR = 1.2;
const SPARE = 0.5;
const TOP = 5.2;
const VIEW = 7.6; // The chart is taller than the highest tide, for the labels.
const MIN = 60_000;
const onChart = (height) => (1 - height / VIEW) * 100;

const level = (ms) =>
  PARTS.reduce((sum, p) => sum + p.size * Math.cos(((p.speed * ms) / 3_600_000 - p.phase) * (Math.PI / 180)), MEAN);

const $ = (id) => document.getElementById(id);
const clock = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const meters = (m) => `${m.toFixed(1)} m`;
const span = (ms) => {
  const total = Math.max(1, Math.round(ms / MIN));
  const h = Math.floor(total / 60);
  return h ? `${h} h ${String(total % 60).padStart(2, "0")} min` : `${total} min`;
};
const dayStart = (offset = 0) => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset).getTime();
};

let draught = 1.4;
const need = () => BAR + draught + SPARE;

/** Finds the next time the water passes the depth we need. */
function nextChange(from) {
  const deep = level(from) >= need();
  for (let t = from; t < from + 36 * 60 * MIN; t += MIN) if (level(t) >= need() !== deep) return t;
  return null;
}

function windows(start) {
  const list = [];
  for (let i = 0; i < 1440; i++) {
    if (level(start + i * MIN) < need()) continue;
    const last = list.at(-1);
    if (last && last[1] === i - 1) last[1] = i;
    else list.push([i, i]);
  }
  return list;
}

function turns(start) {
  const list = [];
  for (let i = 1; i < 1440; i++) {
    const [a, b, c] = [-1, 0, 1].map((d) => level(start + (i + d) * MIN));
    if ((b >= a && b > c) || (b <= a && b < c)) list.push({ i, height: b, high: b > c });
  }
  return list;
}

/** Path of the water surface, from minute a to minute b, in a box of 1440 by TOP. */
function area(start, a = 0, b = 1440, step = 10) {
  let d = `M${a} ${TOP}`;
  for (let i = a; i < b; i += step) d += `L${i} ${(TOP - level(start + i * MIN)).toFixed(3)}`;
  return `${d}L${b} ${(TOP - level(start + b * MIN)).toFixed(3)}L${b} ${TOP}Z`;
}

// Hour, top of the sky, sky at the water, the water.
const HOURS = [
  [0, [9, 16, 52], [44, 52, 110], [10, 44, 84]],
  [4.5, [9, 16, 52], [44, 52, 110], [10, 44, 84]],
  [6.3, [108, 128, 206], [255, 176, 140], [30, 110, 138]],
  [8.5, [62, 164, 228], [206, 240, 246], [14, 142, 168]],
  [15.5, [62, 164, 228], [206, 240, 246], [14, 142, 168]],
  [17.8, [122, 92, 176], [255, 158, 112], [32, 98, 136]],
  [20, [9, 16, 52], [44, 52, 110], [10, 44, 84]],
  [24, [9, 16, 52], [44, 52, 110], [10, 44, 84]],
];
function light(hour) {
  const i = Math.max(0, HOURS.findIndex(([h]) => h > hour) - 1);
  const [from, to] = [HOURS[i], HOURS[i + 1]];
  const k = (hour - from[0]) / (to[0] - from[0]);
  return [1, 2, 3].map((c) => from[c].map((v, n) => Math.round(v + (to[c][n] - v) * k)));
}
const brightness = (rgb) => {
  const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const start = dayStart();
const minuteNow = () => Math.min(1439, Math.floor((Date.now() - start) / MIN));
let minute = minuteNow();
let following = true;

function drawMoment() {
  const t = start + minute * MIN;
  const height = level(t);
  const deep = height >= need();
  const change = nextChange(t);
  const rising = level(t + MIN) > height;
  const wait = change && `<span>${span(change - t)}</span>`;

  $("answer").innerHTML = following
    ? deep
      ? change ? `Clear for ${wait}` : "Cross any time today"
      : change ? `Wait ${wait}` : "Too shallow all day"
    : deep
      ? `Clear at ${clock(t)}`
      : `Too shallow at ${clock(t)}`;
  const direction = rising ? "rising" : "falling";
  const over = Math.max(0, height - BAR);
  const then = !change ? "" : deep ? ` Too shallow from ${clock(change)}.` : ` Deep enough from ${clock(change)}.`;
  $("detail").textContent = `${meters(over)} over the bar and ${direction}.${then}`;

  const [sky] = light(minute / 60);
  const root = document.querySelector(".sea").style;
  root.setProperty("--sky", `rgb(${sky})`);
  root.setProperty("--on-sky", brightness(sky) > 0.2 ? "#0b1d33" : "#ffffff");
  $("head").style.left = `${(minute / 1440) * 100}%`;
  $("head").style.setProperty("--y", `${onChart(height)}%`);
  $("scrub").value = minute;
  $("scrub").setAttribute("aria-valuetext", `${clock(t)}, ${meters(over)} over the bar`);
  $("back").hidden = following;
  window.seaView?.wake();
}

function drawDay() {
  const deep = windows(start).map(([a, b]) => `<path class="deep" d="${area(start, a, b + 1)}"/>`).join("");
  $("curve").setAttribute("viewBox", `0 0 1440 ${VIEW}`);
  $("curve").innerHTML = `<g transform="translate(0 ${VIEW - TOP})"><path class="thin" d="${area(start)}"/>${deep}</g>`;
  $("turns").innerHTML = turns(start)
    .filter(({ i }) => i > 70 && i < 1370)
    .map(({ i, height, high }) => `<p class="turn"${high ? " data-high" : ""} style="left:${(i / 1440) * 100}%;top:${onChart(height)}%"><b>${clock(start + i * MIN)}</b>${high ? "High" : "Low"} ${meters(height)}</p>`)
    .join("");
}

function drawWeek() {
  $("week").innerHTML = Array.from({ length: 7 }, (_, n) => {
    const from = dayStart(n);
    const name = n === 0 ? "Today" : n === 1 ? "Tomorrow" : new Date(from).toLocaleDateString("en-GB", { weekday: "long" });
    const open = windows(from);
    const times = open.map(([a, b]) => `${a === 0 ? "00:00" : clock(from + a * MIN)} to ${b === 1439 ? "24:00" : clock(from + b * MIN)}`);
    const deep = open.map(([a, b]) => `<path class="deep" d="${area(from, a, b + 1)}"/>`).join("");
    return `<li><b>${name}</b><svg viewBox="0 0 1440 ${TOP}" preserveAspectRatio="none" aria-hidden="true"><path class="thin" d="${area(from)}"/>${deep}</svg><span>${times.join("<br>") || "Too shallow all day"}</span></li>`;
  }).join("");
}

function setDraught(value) {
  draught = value;
  const input = $("draught");
  $("draughtValue").textContent = meters(value);
  input.setAttribute("aria-valuetext", meters(value));
  input.style.setProperty("--fill", `${((value - input.min) / (input.max - input.min)) * 100}%`);
  drawDay();
  drawMoment();
  drawWeek();
}

$("scrub").addEventListener("input", (event) => {
  following = false;
  minute = +event.target.value;
  drawMoment();
});
$("draught").addEventListener("input", (event) => setDraught(+event.target.value));

let frame = 0;
$("back").addEventListener("click", () => {
  const [from, to, began] = [minute, minuteNow(), performance.now()];
  const time = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 520;
  cancelAnimationFrame(frame);
  $("scrub").focus({ preventScroll: true });
  const move = (now) => {
    const k = Math.min(1, (now - began) / time);
    minute = Math.round(from + (to - from) * (1 - (1 - k) ** 4));
    following = k === 1;
    drawMoment();
    if (k < 1) frame = requestAnimationFrame(move);
  };
  frame = requestAnimationFrame(move);
});
setInterval(() => {
  if (!following) return;
  minute = minuteNow();
  drawMoment();
}, 30_000);

setDraught(draught);
