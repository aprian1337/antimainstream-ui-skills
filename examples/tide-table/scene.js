// The picture: sky, boat, water and the sandbar, cut open. It reads level(), need() and minute from tide.js.
(() => {
  const canvas = $("scene");
  const g = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const pictures = Object.fromEntries(["boat", "keel"].map((name) => [name, Object.assign(new Image(), { src: `${name}.webp` })]));
  const night = {};
  let W, H, density, visible = true, running = false, last = 0;
  let water = null, x = null, keel = null; // What is drawn. They follow the real values softly.

  const random = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(11);
  const STARS = Array.from({ length: 170 }, () => [random(), random() * 0.6, 0.5 + random() * 1.5, random()]);
  const PEBBLES = Array.from({ length: 90 }, () => [random(), random(), random()]);
  const FISH = Array.from({ length: 9 }, (_, i) => [random(), 0.2 + random() * 1.1, 0.7 + random() * 0.6, ["#ff8a3c", "#ffd45e", "#ff6f91"][i % 3]]);

  const css = (rgb, alpha = 1) => `rgb(${rgb.map((v) => v | 0).join(" ")} / ${alpha})`;
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const fade = (x0, y0, x1, y1, stops) => {
    const f = g.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([at, color]) => f.addColorStop(at, color));
    return f;
  };
  const glow = (cx, cy, r, stops) => {
    const f = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    stops.forEach(([at, color]) => f.addColorStop(at, color));
    return f;
  };

  const phone = () => W < 860;
  const scale = () => H * (phone() ? 0.04 : 0.071); // Pixels per meter of water.
  const floor = () => H - (phone() ? 236 : 172); // Chart level zero.
  const barX = () => W * (phone() ? 0.36 : 0.66);
  const waitX = () => W * (phone() ? 0.76 : 0.875);
  /** Height of the sand above chart level, in meters. */
  function sand(px) {
    const d = (px - barX()) / (phone() ? W * 0.2 : W * 0.105);
    return -0.55 + 1.75 * Math.exp(-(d ** 4) * 0.42 - d * d * 0.35) + 0.05 * Math.sin(px / 37) + 0.03 * Math.sin(px / 13);
  }
  const swell = (px, t) => 4.2 * Math.sin(px / 74 + t * 1.1) + 2.6 * Math.sin(px / 31 - t * 1.7) + 1.4 * Math.sin(px / 13 + t * 2.3);

  function shade(name) {
    const image = pictures[name];
    if (night[name] || !image.naturalWidth) return night[name];
    const c = Object.assign(document.createElement("canvas"), { width: image.width, height: image.height });
    const k = c.getContext("2d");
    k.drawImage(image, 0, 0);
    k.globalCompositeOperation = "source-atop";
    k.fillStyle = "rgb(12 18 66 / .62)";
    k.fillRect(0, 0, c.width, c.height);
    return (night[name] = c);
  }
  function put(name, dark, ...box) {
    if (!pictures[name].naturalWidth) return;
    g.drawImage(pictures[name], ...box);
    if (dark < 0.02) return;
    g.globalAlpha = dark;
    g.drawImage(shade(name), ...box);
    g.globalAlpha = 1;
  }

  function draw(time) {
    const t = time / 1000;
    const hour = minute / 60;
    const [high, low, sea] = light(hour);
    const dark = Math.min(1, Math.max(0, hour < 12 ? (6.6 - hour) / 1.8 : (hour - 17.6) / 2));
    const s = scale();
    const top = floor() - water * s;
    g.setTransform(density, 0, 0, density, 0, 0);

    // Sky, stars, sun and moon.
    g.fillStyle = fade(0, 0, 0, top, [[0, css(high)], [1, css(low)]]);
    g.fillRect(0, 0, W, H);
    if (dark) for (const [sx, sy, r, a] of STARS) {
      g.globalAlpha = dark * (0.3 + 0.7 * a);
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(sx * W, sy * H, r, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
    const day = (hour - 6) / 12;
    const up = day >= 0 && day <= 1;
    const k = up ? day : ((hour + 6) % 24) / 12;
    const cx = W * (0.56 + 0.4 * k);
    const cy = Math.max(phone() ? 245 : 0, top - Math.sin(Math.PI * k) * top * 0.8) - 6;
    const r = Math.min(W, H) * (up ? 0.066 : 0.045);
    const gold = up ? mix([255, 120, 70], [255, 244, 200], Math.min(1, Math.sin(Math.PI * k) * 1.8)) : [255, 246, 220];
    g.fillStyle = glow(cx, cy, r * 6, [[0, css(gold, 0.6)], [0.3, css(gold, 0.2)], [1, css(gold, 0)]]);
    g.fillRect(cx - r * 6, cy - r * 6, r * 12, r * 12);
    g.fillStyle = css(gold);
    g.beginPath();
    g.arc(cx, cy, r, 0, 7);
    g.fill();

    // Far hills and the lighthouse, faint because they are far.
    const far = mix(low, mix(sea, [20, 30, 80], 0.25), 0.42), near = mix(low, mix(sea, [10, 30, 70], 0.3), 0.72);
    for (const [color, size, phase] of [[far, 58, 1], [near, 34, 4]]) {
      g.fillStyle = css(color);
      g.beginPath();
      g.moveTo(0, top + 9);
      for (let px = 0; px <= W + 8; px += 8) g.lineTo(px, top + 5 - size * Math.max(0, 0.55 + 0.45 * Math.sin(px / 190 + phase) + 0.18 * Math.sin(px / 61 + phase) - px / W * (phase === 4 ? 1.5 : 0.75)));
      g.lineTo(W, top + 9);
      g.fill();
    }
    const lx = W * (phone() ? 0.1 : 0.3), ly = top - (phone() ? 22 : 12), lh = phone() ? 46 : 70;
    if (dark > 0.3) for (const way of [0, Math.PI]) {
      const a = Math.sin(t * 0.35) * 0.32 + way, reach = W * 0.5;
      g.fillStyle = glow(lx, ly - lh, reach, [[0, `rgb(255 236 170 / ${dark * 0.6})`], [1, "rgb(255 236 170 / 0)"]]);
      g.beginPath();
      g.moveTo(lx, ly - lh);
      g.lineTo(lx + Math.cos(a - 0.07) * reach, ly - lh + Math.sin(a - 0.07) * reach);
      g.lineTo(lx + Math.cos(a + 0.07) * reach, ly - lh + Math.sin(a + 0.07) * reach);
      g.fill();
    }
    const paint = (color) => css(mix(color, [30, 36, 92], dark * 0.55));
    for (let i = 0; i < 5; i++) {
      const w0 = 10 - i * 0.9, w1 = 10 - (i + 1) * 0.9, y0 = ly + 14 - (i * (lh + 6)) / 5, y1 = ly + 14 - ((i + 1) * (lh + 6)) / 5;
      g.fillStyle = paint(i % 2 ? [255, 250, 240] : [226, 60, 52]);
      g.beginPath();
      g.moveTo(lx - w0, y0); g.lineTo(lx + w0, y0); g.lineTo(lx + w1, y1); g.lineTo(lx - w1, y1);
      g.fill();
    }
    g.fillStyle = dark > 0.3 ? "#ffe9a0" : paint([60, 80, 110]);
    g.fillRect(lx - 5, ly - lh - 4, 10, 12);
    g.fillStyle = paint([23, 54, 95]);
    g.beginPath();
    g.moveTo(lx - 8, ly - lh - 4); g.lineTo(lx, ly - lh - 13); g.lineTo(lx + 8, ly - lh - 4);
    g.fill();

    // The boat. Its hull sits in the water, and the keel is as deep as the slider says, in the scale of the water.
    const size = phone() ? Math.min(H * 0.31, floor() - 4.4 * s - 122 - 1.84 * Math.min(84, Math.max(50, W * 0.144))) : H * 0.43, wide = size * 0.795;
    const bob = swell(x, t) * 0.7, lean = (swell(x + 40, t) - swell(x - 40, t)) / 80 * 0.6;
    g.save();
    g.translate(x, top + bob);
    g.rotate(lean);
    g.scale(-1, 1);
    const hull = size * 0.035;
    const long = Math.max(12, keel * s - hull + 5), kw = wide * 0.42;
    put("keel", dark, -kw * 0.52, hull - 5, kw, long);
    put("boat", dark, -wide / 2, hull - size, wide, size);
    g.restore();

    // The water, in front of the boat, so everything under the line takes its color.
    const line = (y) => {
      g.beginPath();
      g.moveTo(-9, H + 9);
      for (let px = -9; px <= W + 12; px += 6) g.lineTo(px, y + swell(px, t));
      g.lineTo(W + 9, H + 9);
      g.closePath();
    };
    line(top);
    g.fillStyle = fade(0, top, 0, floor() + s * 0.6, [[0, css(mix(sea, [160, 240, 235], 0.32 * (1 - dark)), 0.56)], [1, css(mix(sea, [4, 26, 66], 0.35), 0.9)]]);
    g.fill();
    g.save();
    g.clip();
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 7; i++) {
      const px = ((i * 0.17 + 0.05) * W + Math.sin(t * 0.25 + i * 2) * 26), w = W * (0.02 + 0.012 * (i % 3)), slant = H * 0.16;
      g.fillStyle = fade(0, top, 0, floor(), [[0, `rgb(190 255 240 / ${0.2 * (1 - dark * 0.75)})`], [1, "rgb(190 255 240 / 0)"]]);
      g.beginPath();
      g.moveTo(px, top - 9); g.lineTo(px + w, top - 9); g.lineTo(px + w * 2.4 - slant, floor()); g.lineTo(px - slant, floor());
      g.fill();
    }
    g.globalCompositeOperation = "source-over";
    for (const [fx, up, f, color] of FISH) {
      const px = ((fx * W * 1.2 + t * 15 * f) % (W * 1.2)) - W * 0.1, h = sand(px) + up;
      if (h > water - 0.4) continue;
      const y = floor() - h * s + Math.sin(t * 1.4 + fx * 20) * 4, z = 9 * f;
      g.fillStyle = css(mix([parseInt(color.slice(1, 3), 16), parseInt(color.slice(3, 5), 16), parseInt(color.slice(5), 16)], sea, 0.25 + dark * 0.5));
      g.beginPath();
      g.ellipse(px, y, z, z * 0.48, 0, 0, 7);
      g.moveTo(px - z * 0.7, y); g.lineTo(px - z * 1.6, y - z * 0.5 - Math.sin(t * 9 + fx * 9) * 1.5); g.lineTo(px - z * 1.6, y + z * 0.5);
      g.fill();
    }
    g.restore();
    line(top);
    g.save();
    g.clip();
    g.strokeStyle = `rgb(255 255 255 / ${0.85 - dark * 0.5})`;
    g.lineWidth = 5;
    g.stroke();
    g.restore();

    // The sand, with weed that leans in the current. It is drawn last: when it is higher than the water it is dry.
    const warm = mix([255, 214, 140], [58, 66, 128], dark * 0.72), under = mix([214, 142, 84], [26, 32, 82], dark * 0.75);
    for (let i = 0; i < 15; i++) {
      const px = ((i * 0.618 + 0.04) % 1) * W, h = sand(px);
      if (h > 0.5) continue;
      g.strokeStyle = css(mix([28, 140, 104], [14, 52, 90], dark * 0.8));
      g.lineCap = "round";
      for (let j = 0; j < 3; j++) {
        const long = 18 + ((i * 7 + j * 11) % 26), sway = Math.sin(t * 0.9 + i + j) * 6;
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(px + j * 7, floor() - h * s + 4);
        g.quadraticCurveTo(px + j * 7 - sway, floor() - h * s - long * 0.5, px + j * 7 + sway, floor() - h * s - long);
        g.stroke();
      }
    }
    g.beginPath();
    g.moveTo(0, H);
    for (let px = 0; px <= W + 5; px += 5) g.lineTo(px, floor() - sand(px) * s);
    g.lineTo(W, H);
    g.closePath();
    g.fillStyle = fade(0, floor() - 1.2 * s, 0, H, [[0, css(warm)], [0.4, css(mix(warm, under, 0.4))], [1, css(under)]]);
    g.fill();
    for (const [a, b, c] of PEBBLES) {
      const px = a * W, y = floor() - sand(px) * s + 14 + b * 90;
      g.fillStyle = css(under, 0.5);
      g.beginPath();
      g.ellipse(px, y, 2 + c * 4, 1.5 + c * 2, 0, 0, 7);
      g.fill();
    }

    // How much water there is over the bar, and how much this boat needs.
    const ok = level(start + minute * MIN) >= need();
    const goal = floor() - need() * s;
    g.strokeStyle = "#fff";
    g.lineWidth = 2.5;
    g.setLineDash([2, 8]);
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(barX() - W * (phone() ? 0.32 : 0.12), goal); g.lineTo(barX() + W * (phone() ? 0.3 : 0.12), goal);
    g.stroke();
    g.setLineDash([]);
    const words = `Needs ${(need() - BAR).toFixed(1)} m`, tx = barX() - W * (phone() ? 0.32 : 0.12);
    g.font = `700 ${phone() ? 15 : 17}px "Overpass Variable", Arial, sans-serif`;
    const tw = g.measureText(words).width + 24;
    g.fillStyle = ok ? "#0b1d33" : "#c2293a";
    g.beginPath();
    g.roundRect(tx - (phone() ? 0 : tw), goal - 16, tw, 32, 16);
    g.fill();
    g.fillStyle = "#fff";
    g.textBaseline = "middle";
    g.fillText(words, tx - (phone() ? 0 : tw) + 12, goal + 1.5);
  }

  function goals() {
    const height = level(start + minute * MIN);
    return [height, height >= need() ? barX() : waitX(), draught];
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const [w, to, d] = goals(), k = 1 - Math.exp(-dt * 9), slow = 1 - Math.exp(-dt * 2.6);
    water += (w - water) * k;
    keel += (d - keel) * k;
    x += (to - x) * slow;
    draw(now);
    running = visible && !document.hidden && !calm.matches;
    if (running) requestAnimationFrame(frame);
  }
  function wake() {
    if (!W || !visible) return;
    if (calm.matches) {
      [water, x, keel] = goals();
      return draw(0);
    }
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  function size() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    density = Math.min(2, devicePixelRatio || 1);
    canvas.width = W * density;
    canvas.height = H * density;
    [water, x, keel] = goals();
    draw(performance.now());
    wake();
  }
  window.seaView = { wake };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener("visibilitychange", wake);
  for (const image of Object.values(pictures)) image.addEventListener("load", () => W && size());
  document.fonts.ready.then(() => W && size());
})();
