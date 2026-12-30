// A whale that floats. Units: meters.
export default function build({ THREE, make, options }) {
  const all = new THREE.Group(), L = 16;
  const back = new THREE.Color("#" + (options.back ?? "2b4f8f")), belly = new THREE.Color("#" + (options.belly ?? "ffe3d6"));
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .42, clearcoat: .5, clearcoatRoughness: .35, side: THREE.DoubleSide });
  const ease = (t) => t * t * (3 - 2 * t);
  // Radius along the body, nose to tail.
  const R = (u) => (u < .3 ? 2.75 * Math.sin(u / .3 * Math.PI / 2) ** .55 : 2.75 * (1 - ease((u - .3) / .7) * .87)) * (1 - ease(Math.max(0, (u - .95) / .05)));
  const mid = (u) => new THREE.Vector3((u - .42) * L, 1.5 * Math.max(0, u - .5) ** 2 * 7 - .25 * Math.sin(u * 3), 0);
  const N = 260, M = 200, pos = [], col = [], idx = [];
  for (let i = 0; i <= N; i++) { const u = i / N, c = mid(u), r = Math.max(.001, R(u));
    for (let j = 0; j < M; j++) { const a = j / M * Math.PI * 2, y = Math.sin(a), z = Math.cos(a);
      let k = r; const under = Math.max(0, -y - .12) / .88; // Grooves under the chin.
      const g = u > .03 && u < .56 ? Math.min(1, (u - .03) / .06) * Math.min(1, (.56 - u) / .16) : 0;
      const groove = Math.cos(a * 34); k *= 1 + under ** .4 * g * .022 * groove + (y < 0 && u < .5 ? .09 * -y * Math.sin(u / .5 * Math.PI) ** 2 : 0);
      const flat = 1 - .16 * Math.max(0, y) ;
      pos.push(c.x, c.y + y * k * flat, c.z + z * k * (1 - .25 * Math.max(0, u - .6) * 2));
      const edge = -.18 + .1 * Math.sin(u * 9) - Math.max(0, u - .5) * 1.1, m = Math.min(1, Math.max(0, (y - edge) / .13 + .5)), q = belly.clone().lerp(back, m);
      if (m < .5 && g > .2) q.multiplyScalar(.93 + .07 * groove); q.lerp(new THREE.Color("#5f8fd0"), m * Math.max(0, y) * .5); col.push(q.r, q.g, q.b); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; idx.push(a, b, a + M, b, b + M, a + M); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); G.setIndex(idx); G.computeVertexNormals(); all.add(new THREE.Mesh(G, mat));
  const skin = new THREE.MeshPhysicalMaterial({ color: back, roughness: .42, clearcoat: .5, clearcoatRoughness: .35, side: THREE.DoubleSide });
  // A fin: a leaf shape with thickness, swept along a curve.
  const fin = (pts, wide, thick) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n = 60, m = 24, P = [], I = [];
    for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPointAt(u), t = c.getTangentAt(u), side = new THREE.Vector3(1, 0, 0).addScaledVector(t, -t.x).normalize(), up = t.clone().cross(side), w = wide * Math.sin(Math.PI * (.22 + .78 * u) ** .8) ** .7 * (1 - .25 * u) + .02;
      for (let j = 0; j < m; j++) { const a = j / m * Math.PI * 2, v = p.clone().addScaledVector(side, Math.cos(a) * w).addScaledVector(up, Math.sin(a) * thick * (w / wide)); P.push(v.x, v.y, v.z); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; I.push(a, b, a + m, b, b + m, a + m); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return new THREE.Mesh(g, skin); };
  for (const s of [-1, 1]) { all.add(fin([[-2, -1.3, s * 2.1], [-1.4, -2.2, s * 3.6], [.4, -3.3, s * 4.8], [2.4, -3.7, s * 5.2]], .85, .2));
    const e = mid(1); all.add(fin([[e.x - .9, e.y - .2, -s * .3], [e.x - .3, e.y + .1, s * .9], [e.x + .5, e.y + .55, s * 2.3], [e.x + 1.7, e.y + .8, s * 3.4]], .95, .22)); }
  all.add(fin([[3.2, .9, 0], [3.9, 1.9, 0], [4.9, 2.35, 0]], .62, .2));
  for (const s of [-1, 1]) { const x = -4.35, eye = new THREE.Mesh(new THREE.SphereGeometry(.24, 40, 30), make.plastic("#0d1526", { roughness: .08 })); eye.position.set(x, -.38, s * 2.34); all.add(eye);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(.07, 20, 16), new THREE.MeshBasicMaterial({ color: "#ffffff" })); dot.position.set(x - .06, -.3, s * 2.56); all.add(dot); }
  all.rotation.z = .1; return all;
}
