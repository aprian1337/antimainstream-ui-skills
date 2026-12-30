// Over-ear headphones. Units: centimeters.
export default function build({ THREE, make, options }) {
  const c = options.color ?? "ff6a2b", d = options.dark ?? "2a0a02", pad = options.pad ?? "ffd9c2";
  const shell = () => make.paint("#" + c, { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
  const cushion = () => make.rubber("#" + pad, { roughness: 0.85, sheen: 1, sheenRoughness: 0.5 });
  const steel = () => make.metal("#d9dbe0", { roughness: 0.2 });
  if (options.explode) return explode({ THREE, make, shell, cushion, steel, d });
  const all = new THREE.Group();
  const W = 8.1, top = 11.2;
  // Headband: a flat padded strap swept along an arch.
  const arch = new THREE.CatmullRomCurve3([[-W, 1.6], [-W, 4.6], [-7.75, 7.4], [-6.1, 10.3], [-3.2, 11.95], [0, 12.4], [3.2, 11.95], [6.1, 10.3], [7.75, 7.4], [W, 4.6], [W, 1.6]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const strap = (w, t, curve, mat, from = 0, to = 1) => {
    const n = 220, m = 28, pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const u = from + (to - from) * i / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u), nn = new THREE.Vector3(-tg.y, tg.x, 0);
      const e = Math.min(1, Math.sqrt(Math.min(i, n - i) / 7));
      for (let j = 0; j < m; j++) { const a = j / m * Math.PI * 2, k = .38, ca = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** k, sa = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .8;
        const q = p.clone().addScaledVector(nn, sa * t * e); q.z += ca * w * (e*.3+.7); pos.push(q.x, q.y, q.z); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; idx.push(a, b, a + m, b, b + m, a + m); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    mat.side = THREE.DoubleSide; return new THREE.Mesh(g, mat);
  };
  all.add(strap(1.55, .36, arch, shell(), .095, .905));
  const inner = new THREE.CatmullRomCurve3(arch.getPoints(60).map((p) => new THREE.Vector3(p.x * .93, p.y * .955, 0)));
  all.add(strap(1.3, .5, inner, cushion(), .27, .73));
  for (const s of [-1, 1]) {
    const side = new THREE.Group();
    // Slider and fork.
    side.add(make.box(.3, 4.4, 1.5, .14, steel()).translateY(3.9));
    const fork = make.tube([[.1, 2.6, 0], [.15, 2.2, 1.6], [.1, .9, 3.1], [0, -.6, 3.55]], .24, steel()); side.add(fork);
    const f2 = fork.clone(); f2.scale.z = -1; side.add(f2);
    for (const z of [-3.6, 3.6]) { const pin = make.turned([[0, -.4], [.42, -.4], [.42, .4], [0, .4]], steel(), 48); pin.rotation.x = Math.PI / 2; pin.position.set(0, -.6, z); side.add(pin); }
    // Cup: a turned pebble, slightly taller than wide.
    const cup = new THREE.Group();
    cup.add(make.turned([[0, 1.64], ...make.curve([[1.2, 1.62], [2.5, 1.46], [3.3, 1.0], [3.62, .3], [3.6, -.3], [3.42, -.7]]), [0, -.7]], shell()));
    cup.add(make.turned([...make.curve([[3.05, -.72], [3.5, -.95], [3.62, -1.5], [3.3, -2.15], [2.6, -2.3], [2.1, -1.9], [2.0, -1.2]])], cushion()));
    cup.add(make.turned([[0, -1.1], [2.2, -1.1]], make.matte("#" + d)));
    // Dial on the outer face, with a notch to hold.
    cup.add(make.turned([[0, 1.98], [1.36, 1.98], ...make.curve([[1.5, 1.94], [1.55, 1.82], [1.55, 1.4]])], steel()));
    cup.add(make.turned([[1.66, 1.62], [1.84, 1.61], [1.84, 1.3], [1.66, 1.3]], make.matte("#" + d)));
    const mark = make.box(.13, .12, .72, .05, make.matte("#" + d)); mark.position.set(0, 1.98, .85); cup.add(mark);
    const led = make.turned([[0, 0], [.09, 0], [.09, .06], [0, .06]], make.plastic("#ffffff"), 24); led.position.set(0, 1.55, -2.5); cup.add(led);
    cup.scale.set(1.1, 1, 1); // Taller than wide once it stands.
    cup.rotation.z = -Math.PI / 2; cup.position.y = -.6; side.add(cup);
    side.scale.x = s; side.position.x = s * W; 
    all.add(side);
  }
  all.rotation.set(0, 0, options.lean ? +options.lean : 0);
  return all;
}

/** One ear taken apart along its axis, outside to the left. */
function explode({ THREE, make, shell, cushion, steel, d }) {
  const all = new THREE.Group(), dark = () => make.matte("#" + d);
  const put = (x, ...parts) => { const g = new THREE.Group(); parts.forEach((p) => g.add(p)); g.rotation.z = Math.PI / 2; g.position.x = x; all.add(g); };
  put(-11, make.turned([[0, .5], [1.4, .5], ...make.curve([[1.5, .46], [1.55, .34], [1.55, -.2]]), [0, -.2]], steel()), (() => { const m = make.box(.14, .12, .75, .05, dark()); m.position.set(0, .5, .85); return m; })());
  put(-6.6, make.turned([[1.6, 1.6], ...make.curve([[2.5, 1.46], [3.3, 1.0], [3.62, .3], [3.6, -.3], [3.42, -.9]]), [3.2, -.9], [3.2, .2], [1.6, 1.2], [1.6, 1.6]], shell()));
  // Battery and board.
  const board = make.turned([[0, .12], [2.7, .12], [2.7, -.05], [0, -.05]], make.plastic("#1f6b52")); const parts = [board];
  for (const [x, z, w, h, c] of [[-1.1, -.9, 1.1, 1.1, "#15171a"], [.9, -1.2, .7, .5, "#15171a"], [1.2, .5, .5, .9, "#c9a14a"], [-.3, 1.5, 1.5, .5, "#d9dbe0"], [-1.6, .7, .4, .4, "#c9a14a"]]) { const b = make.box(w, .24, h, .05, make.plastic(c)); b.position.set(x, .24, z); parts.push(b); }
  put(-2.6, ...parts);
  // Driver: a gold cone in a steel basket.
  put(.9, make.turned([[2.5, .3], [2.72, .3], [2.72, -.3], [2.4, -.45], [1.2, -.95], [0, -.95]], steel()), make.turned([[0, .34], ...make.curve([[.3, .33], [.75, .1], [.8, -.05]]), ...make.curve([[.9, -.05], [1.7, .16], [2.2, .3], [2.5, .25]])], make.metal("#e2a24a", { roughness: .3 })));
  put(4.3, make.turned([[0, .1], [3.2, .1], [3.2, -.1], [0, -.1]], make.rubber("#" + d, { roughness: 1 })));
  put(8, make.turned([...make.curve([[3.05, .7], [3.55, .5], [3.7, -.1], [3.35, -.75], [2.65, -.9], [2.15, -.5], [2.1, .7]]), [3.05, .7]], cushion()));
  return all;
}
