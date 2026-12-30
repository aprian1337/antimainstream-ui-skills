// A little row of houses on a hill, one window lit.
export default function build({ THREE, make }) {
  const all = new THREE.Group();
  const house = (x, z, w, h, d, wall, roof, lit, r = 0) => { const g = new THREE.Group(), b = make.box(w, h, d, .06, make.matte(wall)); b.position.y = h / 2; g.add(b);
    const s = new THREE.Shape(); s.moveTo(-w / 2 - .35, 0); s.lineTo(w / 2 + .35, 0); s.lineTo(0, w * .52); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d + .7, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 }), make.matte(roof)); rf.position.set(0, h - .02, -d / 2 - .35); g.add(rf);
    const win = (px, py, on, ww = .5, hh = .62) => { const f = make.box(ww + .16, hh + .16, .1, .03, make.matte("#fff6ea")); f.position.set(px, py, d / 2 + .02); g.add(f); const q = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), new THREE.MeshBasicMaterial({ color: on ? "#ffd45e" : "#3b3358" })); q.position.set(px, py, d / 2 + .08); g.add(q); for (const [a, c] of [[.05, hh], [ww, .05]]) { const m = make.box(a, c, .03, .01, make.matte("#fff6ea")); m.position.set(px, py, d / 2 + .1); g.add(m); } };
    win(0, h + w * .15, lit, .46, .5); win(-w * .25, h * .58, false); win(w * .25, h * .58, lit);
    const door = make.box(.62, 1.15, .1, .04, make.paint("#e0442e")); door.position.set(0, .58, d / 2 + .04); if (h > 2.2) g.add(door);
    const ch = make.box(.42, 1.3, .42, .03, make.matte("#b85a43")); ch.position.set(w * .28, h + w * .42, -.3); g.add(ch); g.position.set(x, hill(x, z), z); g.rotation.y = r; all.add(g); };
  const hill = (x, z) => 2.2 * Math.exp(-(x * x) / 90 - z * z / 60) - 1.2;
  const g = new THREE.PlaneGeometry(34, 14, 180, 80); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hill(p.getX(i), p.getZ(i)) + .12 * Math.sin(p.getX(i) * .9) * Math.cos(p.getZ(i))); g.computeVertexNormals(); all.add(new THREE.Mesh(g, make.matte("#2f7d6b")));
  house(-.4, .4, 2.9, 2.6, 2.6, "#ff9f7a", "#7c2f52", true, .12); house(-4.6, -.5, 2.4, 1.9, 2.2, "#ffd9a8", "#38407c", false, .25); house(3.7, -.2, 2.5, 2.1, 2.3, "#f7c2cf", "#a83a4c", false, -.16); house(7.3, -.9, 2.1, 1.7, 2, "#ffe7c4", "#3f5a8c", false, -.3); house(-8.2, -1, 2.1, 1.7, 2, "#ffb38a", "#8a3b5a", false, .35);
  let s = 5; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 34; i++) { const x = -15 + rnd() * 30, z = -3.4 + rnd() * 5.6; if ([-.4, -4.6, 3.7, 7.3, -8.2].some((h) => Math.abs(h - x) < 2) && z > -2) continue; const k = .5 + rnd() * .8, t = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 24), make.matte(rnd() > .5 ? "#23705f" : "#3b9a7c")); t.scale.set(k, k * 1.15, k); t.position.set(x, hill(x, z) + k * .8, z); all.add(t); }
  return all;
}
