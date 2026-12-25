/** Procedural point clouds: one "form" per chapter of the portfolio. All fit in a radius of ~2.2. */

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const jit = (a: number) => (rnd() - 0.5) * a;
const TAU = Math.PI * 2;

type V = [number, number, number];
const lerp = (a: V, b: V, t: number, j = 0.02): V => [
  a[0] + (b[0] - a[0]) * t + jit(j),
  a[1] + (b[1] - a[1]) * t + jit(j),
  a[2] + (b[2] - a[2]) * t + jit(j),
];

function sphere(r: number): V {
  const u = rnd() * 2 - 1;
  const t = rnd() * TAU;
  const s = Math.sqrt(1 - u * u);
  return [r * s * Math.cos(t), r * u, r * s * Math.sin(t)];
}

// 0 — core: a dense planet with two tilted orbital rings
function core(): V {
  const k = rnd();
  if (k < 0.55) return sphere(1.05 + (rnd() < 0.85 ? jit(0.02) : jit(0.35)));
  const a = rnd() * TAU;
  const inner = k < 0.8;
  const r = (inner ? 1.65 : 2.2) + jit(inner ? 0.14 : 0.06);
  const x = Math.cos(a) * r;
  const z = Math.sin(a) * r;
  const tilt = inner ? 0.35 : -0.22;
  return [x * Math.cos(tilt), x * Math.sin(tilt) + jit(0.03), z];
}

// 1 — galaxy: the "about" chapter
function galaxy(): V {
  const r = Math.pow(rnd(), 0.7) * 2.3;
  const arm = (Math.floor(rnd() * 3) / 3) * TAU;
  const a = arm + r * 2.1 + jit(0.55);
  return [Math.cos(a) * r, jit(0.3) * (1 - r / 2.6), Math.sin(a) * r];
}

// 2 — neural network
const layers = [4, 7, 7, 3].map((n, l) =>
  Array.from({ length: n }, (_, i): V => [(l - 1.5) * 1.15, (i - (n - 1) / 2) * 0.55, Math.sin(i * 2.3 + l) * 0.45]),
);
function network(): V {
  const l = Math.floor(rnd() * 4);
  if (rnd() < 0.42) {
    const n = layers[l][Math.floor(rnd() * layers[l].length)];
    const s = sphere(0.11);
    return [n[0] + s[0], n[1] + s[1], n[2] + s[2]];
  }
  const m = Math.min(2, l);
  const a = layers[m][Math.floor(rnd() * layers[m].length)];
  const b = layers[m + 1][Math.floor(rnd() * layers[m + 1].length)];
  return lerp(a, b, rnd(), 0.012);
}

// 3 — cube lattice
function lattice(): V {
  const g = () => (Math.floor(rnd() * 4) - 1.5) * 0.85;
  const axis = Math.floor(rnd() * 3);
  const p: V = [g(), g(), g()];
  p[axis] = (rnd() - 0.5) * 2.55;
  return [p[0] + jit(0.015), p[1] + jit(0.015), p[2] + jit(0.015)];
}

// 4 — rippling surface
function surface(): V {
  const line = (Math.floor(rnd() * 42) / 41 - 0.5) * 3.6;
  const free = (rnd() - 0.5) * 4.4;
  const d = Math.hypot(free, line);
  return [free, Math.sin(d * 3.2) * 0.38 * Math.max(0.2, 1 - d / 3.5), line];
}

// 5 — torus knot
function knot(): V {
  const t = rnd() * TAU;
  const r = Math.cos(3 * t) + 2.2;
  const c: V = [r * Math.cos(2 * t) * 0.65, r * Math.sin(2 * t) * 0.65, -Math.sin(3 * t) * 0.7];
  const s = sphere(0.2);
  return [c[0] + s[0], c[1] + s[1], c[2] + s[2]];
}

// 6 — twisting ribbon
function ribbon(): V {
  const x = (rnd() - 0.5) * 4.6;
  const w = (Math.floor(rnd() * 14) / 13 - 0.5) * 1.3;
  const a = x * 1.7;
  return [x, Math.sin(x * 1.3) * 0.6 + Math.cos(a) * w, Math.sin(a) * w];
}

// 7 — interlocking loops
function loops(): V {
  const i = Math.floor(rnd() * 3);
  const a = rnd() * TAU;
  const tooth = rnd() < 0.3 ? (Math.sin(a * 14) > 0 ? 0.13 : 0) : 0;
  const r = 0.92 + tooth + jit(0.07);
  const c = Math.cos(a) * r;
  const s = Math.sin(a) * r;
  const ox = (i - 1) * 1.22;
  return i === 1 ? [ox + c, jit(0.07), s] : [ox + c, s, jit(0.07)];
}

// 8 — device blueprint: stacked interface planes
function device(): V {
  const layer = Math.floor(rnd() * 3);
  const z = (layer - 1) * 0.7;
  const W = 1.15;
  const H = 1.9;
  const k = rnd();
  let x: number, y: number;
  if (k < 0.55) {
    const t = rnd() * 2 * (W + H);
    if (t < W) [x, y] = [t - W / 2, H / 2];
    else if (t < W + H) [x, y] = [W / 2, t - W - H / 2];
    else if (t < 2 * W + H) [x, y] = [t - W - H - W / 2, -H / 2];
    else [x, y] = [-W / 2, t - 2 * W - H - H / 2];
  } else {
    const row = Math.floor(rnd() * (3 + layer));
    x = (rnd() - 0.5) * W * (row % 2 ? 0.5 : 0.8);
    y = H * 0.32 - row * 0.28;
  }
  return [x * 1.35 + z * 0.55 + jit(0.012), y * 1.2 + jit(0.012), z];
}

const makers = [core, galaxy, network, lattice, surface, knot, ribbon, loops, device];

export function buildShapes(count: number) {
  return makers.map((make) => {
    seed = 11;
    const out = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) out.set(make(), i * 3);
    return out;
  });
}
