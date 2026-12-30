// A heap of cloud. --set seed=2 gives another one.
export default function build({ THREE, options }) {
  const all = new THREE.Group(); let s = 11 * +(options.seed ?? 1); const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; rnd();
  const m = new THREE.MeshStandardMaterial({ color: "#fff3ee", roughness: 1 });
  for (let i = 0; i < 46; i++) { const x = (rnd() * 2 - 1) * 6, e = 1 - (x / 6.6) ** 2, r = (.5 + rnd() * 1.15) * (.35 + e); const b = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), m); b.position.set(x, r * .5 + rnd() * 1.5 * e, (rnd() - .5) * 2.4 * e); all.add(b); }
  return all;
}
