// A striped bucket of popcorn. --set pile=1..3 says how full, --set one=1 gives a single piece.
export default function build({ THREE, make, options }) {
  const all = new THREE.Group(); let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const mats = ["#fff0bf", "#ffdf8e", "#fff9e8"].map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .75, sheen: .6, sheenRoughness: .5 })), hull = make.matte("#d98a2b");
  const blob = () => { const g = new THREE.SphereGeometry(1, 40, 28), p = g.attributes.position, a = rnd() * 9, b = rnd() * 9; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i), k = 1 + .13 * Math.sin(v.x * 3.4 + a) * Math.cos(v.y * 3.1 + b) + .06 * Math.sin(v.z * 7 + a); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; };
  const blobs = Array.from({ length: 6 }, blob);
  const piece = (size) => { const g = new THREE.Group(), n = 5 + Math.floor(rnd() * 3), m = mats[Math.floor(rnd() * 3)];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(), up = rnd() * 1.1 - .2, q = new THREE.Mesh(blobs[Math.floor(rnd() * 6)], m); q.position.set(Math.cos(a) * .62, up * .62, Math.sin(a) * .62); q.scale.setScalar(.48 + rnd() * .26); g.add(q); }
    const h = new THREE.Mesh(blobs[0], hull); h.scale.set(.3, .2, .3); h.position.y = -.45; g.add(h); g.scale.setScalar(size); g.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); return g; };
  if (options.one) { s = 7 + 31 * options.one; for (let i = 0; i < 5; i++) rnd(); all.add(piece(1)); return all; }
  // The bucket: a cone with soft flutes and printed stripes.
  const H = 9, r0 = 3.1, r1 = 4.5, N = 384, V = 40, P = [], C = [], I = [], red = new THREE.Color("#e8202e"), white = new THREE.Color("#fffaf0");
  for (let i = 0; i <= V; i++) for (let j = 0; j <= N; j++) { const v = i / V, a = j / N * Math.PI * 2, f = Math.cos(a * 18), r = r0 + (r1 - r0) * v + .05 * f * Math.min(1, v * 6), wave = i === V ? .16 * Math.abs(Math.cos(a * 9)) : 0; P.push(Math.cos(a) * r, v * H + wave, Math.sin(a) * r); const c = f > 0 ? red : white; C.push(c.r, c.g, c.b); }
  for (let i = 0; i < V; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + 1; I.push(a, a + N + 1, b, b, a + N + 1, b + N + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); G.computeVertexNormals();
  all.add(new THREE.Mesh(G, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .4, clearcoat: .5, clearcoatRoughness: .3, side: THREE.DoubleSide })));
  const pile = +(options.pile ?? 2), top = [0, .5, 2.6, 4.6][pile], n = [0, 90, 150, 230][pile];
  for (let i = 0; i < n; i++) { const t = Math.sqrt((i + .5) / n), a = i * 2.39996, r = t * (4.1 + (pile > 2 ? .5 : 0)), y = H - .7 + top * (1 - t * t) + rnd() * .25; const q = piece(.78 + rnd() * .16); q.position.set(Math.cos(a) * r, y, Math.sin(a) * r); all.add(q); }
  return all;
}
