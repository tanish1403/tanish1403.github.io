/* ============================================================
   One cloud of points, four shapes, in plain WebGL (no library).
   An eye that follows the visitor, a scanned brain, a page of
   text with attention links, and a chip: one per field of work.
   Behind the other sections it becomes a trophy, a helix, a ship in a
   detection box, a tunnel, a network and a page being read. Shapes are computed once; the graphics card does the moving.
   ============================================================ */

/* onReady() runs after the first frame. */
function startPoints(canvas, { still = false } = {}) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) throw new Error("WebGL 2 is not available");
  const mix = (a, b, t) => a + (b - a) * t, lim = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
  const TAU = Math.PI * 2, N = innerWidth < 761 ? 30000 : 64000;

  /* ── Shapes ─────────────────────────────────────────────────
     Each point: x, y, z, tone, then normal x, y, z and kind.
     Kind 0 is a surface, 1 the iris, 2 a path that carries pulses
     (its tone is the place along the path). */
  const shape = (make) => { const out = new Float32Array(N * 8); for (let i = 0; i < N; i++) out.set(make(i), i * 8); return out; };
  const onSphere = () => { const z = rnd(-1, 1), a = rnd(TAU), r = Math.sqrt(1 - z * z); return [r * Math.cos(a), r * Math.sin(a), z]; };

  const IRIS = 0.56, PUPIL = 0.2;
  const eye = () => shape(() => {
    if (Math.random() < 0.66) {
      // Fibres: each has its own bend and brightness.
      const f = Math.floor(rnd(230)), h = Math.abs(Math.sin(f * 127.1) * 43758.5) % 1, t = Math.pow(Math.random(), 0.8);
      const a = (f / 230) * TAU + Math.sin(t * (5 + h * 7) + h * 30) * 0.022 + (Math.random() - 0.5) * 0.012, r = mix(PUPIL, IRIS, t);
      const ring = Math.exp(-((t - 0.3 - h * 0.07) ** 2) * 160), edge = t > 0.93 ? 0.25 : 1;
      return [r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - IRIS * IRIS) - 0.1 + t * 0.1 + h * 0.012, (0.3 + h * 0.5 + ring * 0.5) * edge, 0, 0, t, 1];
    }
    let p; do p = onSphere(); while (Math.hypot(p[0], p[1]) < IRIS * 1.03 && p[2] > 0);
    const vein = Math.pow(1 - Math.abs(Math.sin(Math.atan2(p[1], p[0]) * 9 + Math.sin(p[2] * 7) * 1.3 + Math.sin(p[2] * 17) * 0.4)), 7);
    return [...p, 0.1 + vein * 0.55 + Math.exp(-((p[2] - 0.8) ** 2) * 160) * 0.3, ...p, 0];
  });

  // Folds of the cortex: winding bands between the level lines of a smooth field. The furrows stay empty.
  const fold = (x, y, z) => { const q = Math.sin(x * 3.1 + 1.3 * Math.sin(z * 2.7)) + Math.sin(y * 3.9 + 1.4 * Math.sin(x * 2.9 + 1)) + Math.sin(z * 4.3 + 1.5 * Math.sin(y * 3.3 + 2)); return Math.abs(Math.sin(q * 3.3 + 0.5 * Math.sin(x * 9 + z * 7))); };
  const brain = () => shape(() => {
    const q = Math.random();
    if (q < 0.1) { const p = onSphere(), l = 0.5 + 0.5 * Math.sin(p[1] * 42); return [p[0] * 0.46, -0.52 + p[1] * 0.23, -0.66 + p[2] * 0.33, l * 0.55, ...p, 0]; }
    if (q < 0.13) { const a = rnd(TAU), t = Math.random(), r = 0.13 - t * 0.04; return [r * Math.cos(a), -0.45 - t * 0.55, -0.32 - t * 0.14 + r * Math.sin(a), 0.3, Math.cos(a), 0, Math.sin(a), 0]; }
    for (;;) {
      const p = onSphere(), side = Math.random() < 0.5 ? -1 : 1; p[0] = Math.abs(p[0]);
      const f = fold(p[0] * side + side, p[1], p[2]); if (Math.random() > (f < 0.42 ? 0.04 : 0.35 + f * 0.65)) continue;
      const r = 0.95 + f * 0.07, under = p[1] < 0 ? 0.72 : 1;
      return [side * (0.035 + p[0] * 0.66 * r), p[1] * 0.74 * r * under + 0.06, p[2] * 1.02 * r, 0.12 + f * f * 0.6, p[0] * side, p[1], p[2], 0];
    }
  });

  // Words on lines; arcs lead from words to the words they attend to.
  const words = [];
  for (let l = 0; l < 9; l++) for (let x = -1.15, end = l === 8 ? 0.1 : l % 3 ? 1.15 : 0.95; x < end - 0.12; ) { const w = Math.min(0.1 + Math.abs(Math.sin(words.length * 7.7 + 1)) * 0.3, end - x); words.push([x + w / 2, 0.92 - l * 0.23, w]); x += w + 0.07; }
  const links = Array.from({ length: 26 }, (_, i) => { const a = words[(i * 11 + 3) % words.length], b = words[(i * 17 + 20) % words.length]; return [a, b, 0.25 + 0.42 * Math.hypot(a[0] - b[0], a[1] - b[1])]; });
  const text = () => shape(() => {
    if (Math.random() < 0.6) {
      const k = Math.floor(rnd(words.length)), [x, y, w] = words[Math.random() < 0.5 ? k : words.length - 1 - k], hot = k % 9 === 0, rim = Math.random() < 0.3, u = rnd(-0.5, 0.5), v = rnd(-0.5, 0.5);
      return [x + u * w, y + (rim ? Math.sign(v) * 0.5 : v) * 0.115, rnd(-0.015, 0.015), hot ? 0.85 : rim ? 0.6 : 0.32, 0, 0, 0, 0];
    }
    const i = Math.floor(rnd(links.length)), [a, b, h] = links[i], t = Math.random();
    return [mix(a[0], b[0], t) + rnd(-0.005, 0.005), mix(a[1], b[1], t) + rnd(-0.005, 0.005), Math.sin(t * Math.PI) * h, t, 0, 0, i / links.length, 2];
  });

  // Traces leave the die, bend once at 45 degrees and end in a pin.
  const chip = () => shape(() => {
    const q = Math.random(), turn = Math.floor(rnd(4)), rot = (x, y, z, ...m) => { const [X, Y] = [[x, y], [-y, x], [-x, -y], [y, -x]][turn]; return [X, Y, z, ...m]; };
    if (q < 0.28) { const c = 14, x = (Math.floor(rnd(c)) + rnd(0.12, 0.88)) / c - 0.5, y = (Math.floor(rnd(c)) + rnd(0.12, 0.88)) / c - 0.5, cell = Math.abs(Math.sin(Math.floor((x + 0.5) * c) * 12.9 + Math.floor((y + 0.5) * c) * 78.2) * 437.5) % 1; return [x * 0.72, y * 0.72, 0.13, 0.2 + cell * 0.75, 0, 0, 0, 0]; }
    if (q < 0.36) return rot(0.38, rnd(-0.38, 0.38), rnd(0, 0.13), 0.6, 0, 0, 0, 0);
    if (q < 0.46) return rot(1.0, rnd(-1.0, 1.0), rnd(-0.08, 0), 0.55, 0, 0, 0, 0);
    const n = 15, i = Math.floor(rnd(n)), s = i / (n - 1) - 0.5, y0 = s * 0.68, y1 = s * 1.8, bend = Math.abs(y1 - y0), x1 = 0.46 + (0.5 - Math.abs(s)) * 0.1;
    if (q < 0.6) return rot(rnd(1.03, 1.22), y1 + rnd(-0.028, 0.028), -0.05, 0.5, 0, 0, 0, 0);
    const t = Math.random(), len = [x1 - 0.38, bend * 1.414, 1.0 - x1 - bend], d = t * (len[0] + len[1] + len[2]);
    const p = d < len[0] ? [0.38 + d, y0] : d < len[0] + len[1] ? [x1 + (d - len[0]) / 1.414, y0 + (Math.sign(s) * (d - len[0])) / 1.414] : [x1 + bend + d - len[0] - len[1], y1];
    return rot(p[0], p[1] + rnd(-0.007, 0.007), 0.01, t, 0, 0, ((i * 7 + turn * 4) % 19) / 19, 2);
  });

  /* Quiet shapes that fill the screen behind the other sections.
     Kind 3 is the sea, kind 4 a tunnel; both move in the shader. */
  const dust = () => shape(() => { const p = onSphere(), r = rnd(1.4, 3.6); return [p[0] * r, p[1] * r, p[2] * r, 0.2, 0, 0, 0, 0]; });
  // A ship at sea inside a detector's box, as in the published ship-detection work.
  const beam = (x) => 0.2 * (x > 0.45 ? Math.sqrt(Math.max(0, 1 - ((x - 0.45) / 0.6) ** 2)) : x < -0.85 ? 0.9 : 1);
  const stacks = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) stacks.push([-0.52 + i * 0.13, (j - 1) * 0.115, 0.1 + 0.055 * (1 + Math.floor(Math.abs(Math.sin(i * 5.1 + j * 2.3)) * 3.4))]);
  const boxSide = (cx, cy, cz, sx, sy, sz, w) => { // a point on the skin of a box, brighter along its edges
    const f = Math.floor(rnd(3)), u = [rnd(-0.5, 0.5), rnd(-0.5, 0.5), rnd(-0.5, 0.5)]; u[f] = Math.random() < 0.5 ? -0.5 : 0.5;
    const edge = Math.random() < 0.35; if (edge) { const g = (f + 1) % 3; u[g] = Math.sign(u[g]) * 0.5; }
    const n = [0, 0, 0]; n[f] = Math.sign(u[f]);
    return [cx + u[0] * sx, cy + u[1] * sy, cz + u[2] * sz, edge ? Math.min(1, w * 2.4) : w, ...n, 0];
  };
  const ship = () => shape(() => {
    const q = Math.random();
    if (q < 0.3) return [rnd(-3.6, 3.6), -0.2, rnd(-3.6, 2.2), Math.pow(Math.random(), 3) * 0.8, 0, 0, 0, 3];
    if (q < 0.48) { const x = rnd(-1, 1.05), s = Math.random() < 0.5 ? -1 : 1, t = Math.random(), rim = Math.random() < 0.14; return [x, rim ? 0.1 : mix(-0.26, 0.1, t), s * beam(x) * (rim ? 1 : 0.72 + 0.28 * t), rim ? 0.45 : 0.3 + 0.2 * t, 0, 0.1, s, 0]; }
    if (q < 0.72) { const [x, z, top] = stacks[Math.floor(rnd(stacks.length))]; return boxSide(x, (0.1 + top) / 2 + 0.01, z, 0.118, top - 0.1 + 0.02, 0.1, 0.24 + 0.2 * Math.abs(Math.sin(x * 31 + z * 57))); }
    if (q < 0.8) return Math.random() < 0.8 ? boxSide(-0.8, 0.28, 0, 0.17, 0.36, 0.32, 0.4) : boxSide(-0.8, 0.52, 0, 0.03, 0.14, 0.03, 0.5);
    // the box: twelve edges carrying pulses, heavier at the corners
    const c = [1.2, 0.46, 0.34], f = Math.floor(rnd(3)), v = [0, 0, 0].map((_, i) => (Math.random() < 0.5 ? -1 : 1) * c[i]), t = Math.random(), corner = Math.random() < 0.45;
    v[f] = c[f] * (corner ? (Math.random() < 0.5 ? -1 : 1) * (1 - rnd(0.22)) : t * 2 - 1);
    const j3 = () => rnd(-0.006, 0.006); return [v[0] + j3(), v[1] + 0.16 + j3(), v[2] + j3(), t, 0, 0, corner ? 0.5 : 0.1, 2];
  });
  const helix = () => shape(() => {
    const y = rnd(-1.5, 1.5), q = Math.random(), a = y * 4.2, s = Math.random() < 0.5 ? 0 : Math.PI, r = 0.34;
    if (q < 0.62) { const j = () => (Math.random() - 0.5) * 0.045; return [r * Math.cos(a + s) + j(), y + j(), r * Math.sin(a + s) + j(), rnd(0.25, 0.9), 0, 0, 0, 0]; }
    const n = Math.round(y * 9), b = (n / 9) * 4.2, u = rnd(-1, 1); // rungs carry pulses
    return [r * u * Math.cos(b), n / 9, r * u * Math.sin(b), (u + 1) / 2, 0, 0, (Math.abs(n * 7) % 11) / 11, 2];
  });
  // A cup on its plinth, with a slow spiral of sparks around it.
  const trophy = () => shape(() => {
    const q = Math.random(), a = rnd(TAU), c = Math.cos(a), s = Math.sin(a);
    if (q < 0.24) { const d = 0.8 + Math.pow(Math.random(), 0.8) * 1.9, b = Math.floor(rnd(3)) * (TAU / 3) + d * 2.4 + (Math.random() - 0.5) * 0.9; return [d * Math.cos(b), -0.2 + rnd(-0.05, 0.05), d * Math.sin(b), Math.random() * 0.4, 0, 0, 0, 0]; }
    if (q < 0.6) { const rim = Math.random() < 0.07, t = rim ? 1 : Math.random(), r = 0.06 + 0.42 * Math.pow(t, 0.42), flute = 0.5 + 0.5 * Math.cos(a * 16); return [r * c, 0.02 + t * 0.78, r * s, rim ? 0.42 : 0.16 + 0.5 * flute * flute, c, -0.25, s, 0]; }
    if (q < 0.76) { const g = Math.random() < 0.5 ? -1 : 1, b = rnd(-1.75, 1.75), k = rnd(TAU), R = 0.25 + 0.032 * Math.cos(k); return [g * (0.4 + R * Math.cos(b) * 0.95), 0.5 + R * Math.sin(b), 0.032 * Math.sin(k), 0.65, g * Math.cos(b) * Math.cos(k), Math.sin(b) * Math.cos(k), Math.sin(k), 0]; }
    if (q < 0.84) { const t = Math.random(), r = 0.055 + 0.13 * Math.pow(Math.abs(t * 2 - 1), 5) + 0.05 * Math.exp(-((t - 0.5) ** 2) * 260); return [r * c, 0.04 - t * 0.42, r * s, 0.55, c, 0, s, 0]; }
    return Math.random() < 0.45 ? boxSide(0, -0.45, 0, 0.44, 0.13, 0.44, 0.3) : boxSide(0, -0.6, 0, 0.62, 0.17, 0.62, 0.3);
  });
  const tunnel = () => shape(() => { const a = (Math.floor(rnd(72)) / 72) * TAU, r = 1.12 + rnd(0.05); return [r * Math.cos(a), r * Math.sin(a) * 0.72, rnd(7), Math.pow(Math.random(), 2), 0, 0, 0, 4]; });
  const nodes = [5, 8, 10, 8, 4].map((n, l) => Array.from({ length: n }, (_, i) => [(l - 2) * 0.5, ((i + 0.5) / n - 0.5) * 1.15, Math.sin(i * 2.3 + l) * 0.22]));
  const net = () => shape(() => {
    const l = Math.floor(rnd(5)), a = nodes[l][Math.floor(rnd(nodes[l].length))];
    if (l === 4 ? Math.random() < 0.3 : Math.random() < 0.05) { const p = onSphere(); return [a[0] + p[0] * 0.012, a[1] + p[1] * 0.012, a[2] + p[2] * 0.012, 0.5, 0, 0, 0, 0]; }
    const l2 = l === 4 ? 3 : l + 1, b = nodes[l2][Math.floor(rnd(nodes[l2].length))], t = Math.random();
    return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), t, 0, 0, Math.abs(Math.sin(a[1] * 31 + b[1] * 57)), 2];
  });
  // A page being read line by line, with more pages behind it.
  const rows = [[-0.16, 0.82, 0.6, 0.075, 1], [-0.24, 0.7, 0.44, 0.03, 0.6]];
  for (let b = 0, y = 0.52; b < 4; b++, y -= 0.1) { rows.push([-0.3, y, 0.32, 0.045, 0.95]); y -= 0.085; for (let l = 0; l < 3; l++, y -= 0.066) { const w = 0.92 - Math.abs(Math.sin(b * 3.7 + l * 5.3)) * 0.34; rows.push([-0.46 + w / 2, y, w, 0.026, 0.42]); } }
  const area = rows.reduce((s, r) => s + r[2] * (r[3] + 0.02), 0);
  const page = () => shape(() => {
    const q = Math.random(), back = q < 0.3 ? 1 + Math.floor(rnd(3)) : 0, W2 = 0.62, H2 = 0.96;
    if (q < 0.46) { const l = Math.random() * (W2 + H2) * 2, s = Math.random() < 0.5 ? -1 : 1, on = l < W2 * 2, x = on ? l - W2 : s * W2, y = on ? s * H2 : ((l - W2 * 2) / 2 / H2) * 2 * H2 - H2; return [x + back * 0.13, y + back * 0.07, -back * 0.3, back ? 0.5 - back * 0.1 : 0.85, 0, 0, 0, 0]; }
    if (q < 0.54) return [rnd(-0.6, 0.6), rnd(-0.94, 0.94), 0, 0.12, 0, 0, 0, 0];
    let k = Math.random() * area, i = 0; while ((k -= rows[i][2] * (rows[i][3] + 0.02)) > 0 && i < rows.length - 1) i++;
    const [x, y, w, h, b] = rows[i], u = Math.random(), read = Math.random() < 0.4; // some points of each line carry the reading pulse
    return read ? [x + (u - 0.5) * w, y + rnd(-0.5, 0.5) * h, 0.012, u, 0, 0, ((rows.length - i) / rows.length) * 0.9, 2] : [x + (u - 0.5) * w, y + rnd(-0.5, 0.5) * h, 0.012, b, 0, 0, 0, 0];
  });
  const SHAPES = [eye, brain, text, chip, dust, ship, helix, trophy, tunnel, net, page];
  const DUST = 4;

  /* ── Program ────────────────────────────────────────────── */
  const prog = gl.createProgram();
  [[gl.VERTEX_SHADER, `#version 300 es
    precision highp float;
    layout(location = 0) in vec4 a0; layout(location = 1) in vec4 a1; layout(location = 2) in vec4 b0; layout(location = 3) in vec4 b1; layout(location = 4) in float r;
    uniform mat3 uRa, uRb; uniform vec4 uCam; uniform vec2 uView; uniform vec3 uPtr, uRip; uniform vec3 uCa, uHa, uCb, uHb, uPale; uniform float uFlow, uT, uTime, uPupil, uSize, uScan;
    out vec4 vC;
    vec3 place(vec4 p, vec4 m) {
      if (m.w > .5 && m.w < 1.5) { float l = length(p.xy); p.xy *= mix(uPupil, ${IRIS}, (l - ${PUPIL}) / ${(IRIS - PUPIL).toFixed(3)}) / l; }
      if (m.w > 3.5) p.z = mod(p.z + uTime * .22 + uFlow * .55, 7.) - 5.;
      else if (m.w > 2.5) p.y += .1 * sin(p.x * 2.6 + uTime * .7) + .09 * sin(p.z * 3.1 - uTime * .9 + uFlow) + .05 * sin((p.x + p.z) * 5.3 + uTime * .5);
      return p.xyz;
    }
    vec4 paint(vec4 p, vec4 m, mat3 R, vec3 COOL, vec3 WARM) {
      vec3 c; float a = p.w;
      if (m.w < .5) {
        c = mix(COOL, mix(COOL, uPale, .5), smoothstep(.15, .8, p.w));
        if (dot(m.xyz, m.xyz) > .1) {
          float f = (R * normalize(m.xyz)).z; a *= smoothstep(-.15, .5, f) * (1. + .9 * pow(1. - abs(f), 3.));
          float s = 1. - smoothstep(0., .07, abs(p.z - uScan)); c = mix(c, WARM, s); a += s * .55 * smoothstep(-.4, .1, f);
        }
      } else if (m.w < 1.5) { c = mix(mix(WARM, uPale, .15), COOL, smoothstep(.12, .5, m.z)); c = mix(c, uPale, smoothstep(.62, 1.05, p.w)); }
      else if (m.w > 2.5) { c = mix(COOL, uPale, p.w); a = .22 + p.w * .75; }
      else { float q = fract(p.w - uTime * .32 - m.z * 3.7), h = smoothstep(.86, 1., q); c = mix(COOL, WARM, smoothstep(.2, .7, h)); a = .2 + h * 1.1; }
      return vec4(c, a);
    }
    void main() {
      float t = smoothstep(r * .45, r * .45 + .55, uT), mid = sin(t * 3.14159);
      vec3 p = mix(uRa * place(a0, a1), uRb * place(b0, b1), t);
      float k = r * 43.7;
      p += mid * .34 * vec3(sin(k + p.y * 3. + uTime), cos(k * 1.7 + p.x * 3.), sin(k * 2.3 + p.x * 2.));
      p += .004 * vec3(sin(uTime * 1.3 + k * 9.), cos(uTime * 1.1 + k * 7.), 0.);
      vec4 c = mix(paint(a0, a1, uRa, uCa, uHa), paint(b0, b1, uRb, uCb, uHb), t);
      float z = uCam.w - p.z; vec2 s = uCam.xy + p.xy * uCam.z / z;               // pixels from the top left, y up from the centre
      vec2 d = s - uPtr.xy; float near = uPtr.z * exp(-dot(d, d) / 5200.); s += normalize(d + .001) * near * 26. * (.35 + r);
      vec2 e = s - uRip.xy; float ring = uRip.z < 2. ? exp(-pow((length(e) - uRip.z * 620.) / 46., 2.)) * exp(-uRip.z * 1.9) : 0.; s += normalize(e + .001) * ring * 40. * (.4 + r); c.rgb = mix(c.rgb, uHb, ring * .8); c.a += ring * .4;
      gl_Position = vec4(s.x / uView.x * 2. - 1., 1. - s.y / uView.y * 2., 0., 1.);
      gl_PointSize = uSize * (uCam.w / z) * (.7 + r * .75);
      c.a *= smoothstep(.2, .7, uCam.w / z);
      vC = vec4(c.rgb, clamp(c.a * .9, 0., 1.));
    }`], [gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float; in vec4 vC; out vec4 o;
    void main() { vec2 q = gl_PointCoord * 2. - 1.; float a = vC.a * (1. - smoothstep(.45, 1., dot(q, q))); o = vec4(vC.rgb * a, a * .35); }`]].forEach(([type, src]) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(prog, s);
  });
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const U = {}; for (let i = 0; i < gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(prog, i).name; U[n] = gl.getUniformLocation(prog, n); }
  const buffer = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  buffer(Float32Array.from({ length: N }, () => Math.random())); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 1, gl.FLOAT, false, 0, 0);
  // The four fields are ready at once; the rest are made in quiet moments, or when first needed.
  const VBO = [], vbo = (k) => VBO[k] || (VBO[k] = buffer(SHAPES[k]()));
  [0, DUST].forEach(vbo);
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60));
  const warm = (k) => { if (k < SHAPES.length) idle(() => { vbo(k); warm(k + 1); }); };
  warm(1);
  const bind = (at, k) => { gl.bindBuffer(gl.ARRAY_BUFFER, vbo(k)); for (const j of [0, 1]) { gl.enableVertexAttribArray(at + j); gl.vertexAttribPointer(at + j, 4, gl.FLOAT, false, 32, j * 16); } };

  /* ── Colour ─────────────────────────────────────────────────
     Four steps of the page's scale; each shape takes [body, highlight].
     The fields match their cards. */
  const scale = [[0.16, 0.84, 0.55], [0.66, 0.87, 0.2], [1, 0.67, 0.18], [1, 0.44, 0.17]];
  const TINT = [[2, 3], [1, 3], [2, 0], [3, 1], [0, 2], [0, 2], [0, 2], [2, 0], [0, 1], [1, 3], [1, 3]];
  const tint = (at, k) => { gl.uniform3fv(U["uC" + at], scale[TINT[k][0]]); gl.uniform3fv(U["uH" + at], scale[TINT[k][1]]); };

  /* ── State ──────────────────────────────────────────────── */
  const state = { focus: -1, visible: true, scroll: 0 }, cam = { x: 0.7, y: 0.5, s: 0.4, p: 1.6 };
  const ptr = { x: 0, y: 0, on: 0, want: 0, at: -9 }, drag = { on: false, x: 0, y: 0, yaw: 0, pitch: 0, v: 0, moved: 0 }, gaze = { x: 0, y: 0, tx: 0, ty: 0, next: 0 }, rip = [0, 0, 9];
  let W = 0, H = 0, dpr = 1, from = still ? 0 : DUST, to = 0, t = still ? 1 : 0, clock = 0, first = true, dirty = 3, draw = N, pupil = PUPIL, flow = 0;
  const wanted = () => Math.max(0, state.focus);
  function resize() { W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return; dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); first = true; dirty = 3; }

  const turn = (yaw, pitch) => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch); return [a, b * d, -b * c, 0, c, d, b, -a * d, a * c]; }; // column by column
  function pose(k) {
    const nx = W ? ptr.x / W - 0.5 : 0, ny = H ? ptr.y / H - 0.5 : 0, sway = Math.sin(clock * 0.35) * 0.22, dy = drag.yaw, dp = drag.pitch;
    if (k === 0) return turn(gaze.x + dy, gaze.y + dp);
    if (k === 1) return turn(-0.95 + clock * 0.16 + nx * 0.4 + dy, 0.24 + ny * 0.3 + dp);
    if (k === 2) return turn(-0.5 + sway + nx * 0.4 + dy, 0.2 + ny * 0.3 + dp);
    if (k === 3) return turn(0.35 + sway + nx * 0.3 + dy, -0.85 + ny * 0.3 + dp);
    if (k === 5) return turn(-0.62 + sway * 0.8 + nx * 0.3, 0.3 + ny * 0.12);
    if (k === 6) return turn(clock * 0.22 + flow * 1.3, 0.12 + ny * 0.15);
    if (k === 7) return turn(clock * 0.24 + flow * 0.6, 0.24 + ny * 0.15);
    if (k === 8) return turn(nx * 0.16, ny * 0.12);
    if (k === 10) return turn(0.5 + sway * 0.8 + nx * 0.4, 0.1 + ny * 0.2);
    if (k === 9) return turn(sway * 1.4 + nx * 0.3, ny * 0.2);
    return turn(clock * 0.05, 0);
  }
  function step(dt) {
    clock += dt; rip[2] += dt; flow += (state.scroll - flow) * (1 - Math.pow(0.02, dt));
    // Change shape, faster the faster the page scrolls. If yet another shape is already wanted, hurry through this one.
    if (t < 1) { t = Math.min(1, t + (dt / (from === DUST ? 1.2 : mix(0.7, 0.28, lim(Math.abs(state.scroll - flow) / 0.5, 0, 1)))) * (to !== wanted() ? 4 : 1)); }
    if (t === 1 && to !== wanted()) { from = to; to = wanted(); t = 0; }
    // The eye looks at the pointer, or around the room when there is none.
    const now = performance.now(), cx = cam.x * W, cy = cam.y * H;
    if (now - ptr.at < 2600) { gaze.tx = lim((ptr.x - cx) / (W * 0.62), -0.75, 0.75); gaze.ty = lim((ptr.y - cy) / (H * 0.95), -0.55, 0.55); }
    else if (clock > gaze.next) { gaze.next = clock + rnd(1.1, 2.8); const home = Math.random() < 0.4; gaze.tx = home ? 0 : rnd(-0.55, 0.45); gaze.ty = home ? 0 : rnd(-0.28, 0.28); }
    const e = 1 - Math.pow(0.0006, dt); gaze.x += (gaze.tx - gaze.x) * e; gaze.y += (gaze.ty - gaze.y) * e;
    // The pupil opens when something comes close.
    const close = ptr.on * Math.exp(-((ptr.x - cx) ** 2 + (ptr.y - cy) ** 2) / (H * 0.42) ** 2);
    pupil += (PUPIL * (0.92 + 0.5 * close + 0.07 * Math.sin(clock * 1.3)) - pupil) * (1 - Math.pow(0.02, dt));
    if (!drag.on) { drag.yaw += drag.v; drag.v *= 0.94; const back = Math.pow(0.35, dt); drag.yaw *= back; drag.pitch *= back; }
    ptr.on += (ptr.want - ptr.on) * (1 - Math.pow(0.004, dt));
  }
  function render(dt) {
    const small = W < 761, k = state.focus;
    const goal = small ? { x: 0.5, y: k < 0 ? 0.265 : 0.235, s: Math.min(W * 0.36, H * 0.17) } : { x: k < 0 ? 0.715 : 0.73, y: 0.52, s: Math.min(W * 0.25, H * 0.39) * ([1.08, 1.12, 0.95, 0.84][wanted()] || 1) };
    if (k === 0) goal.s *= small ? 1.05 : 1.14;
    goal.p = lim(goal.s / 165, 1.25, 2.7);
    if (k > DUST) {
      Object.assign(goal, { x: k === 6 ? (small ? 0.9 : 0.88) : 0.5, y: 0.5, s: Math.max(W, H * 1.1) * 0.5, p: small ? 1.3 : 1.7 });
      if (k === 9 && W > 1100) Object.assign(goal, { x: 0.83, y: 0.76, s: W * 0.17, p: 1.4 }); // the network keeps to the side, clear of the tool names
      const own = { 5: [0.6, 0.66, 0.5], 7: [0.62, 0.68, 0.44], 10: [0.62, 0.54, 0.44] }[k]; // [across, down, size] for the objects
      if (own) Object.assign(goal, { x: small ? 0.5 : own[0], y: own[1], s: small ? Math.min(W * 0.52, H * own[2]) : H * own[2] });
    }
    const ease = first || still ? 1 : 1 - Math.pow(0.003, dt); for (const n in goal) cam[n] += (goal[n] - cam[n]) * ease; first = false;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    bind(0, from); bind(2, to); tint("a", from); tint("b", to); gl.uniform3f(U.uPale, 1, 0.97, 0.91);
    // y runs down on the page, so the shapes are flipped once here.
    const flip = (m) => m.map((v, i) => (i % 3 === 1 ? -v : v));
    gl.uniformMatrix3fv(U.uRa, false, flip(pose(from))); gl.uniformMatrix3fv(U.uRb, false, flip(pose(to)));
    gl.uniform4f(U.uCam, cam.x * W, cam.y * H, cam.s * 4.2, 4.2); gl.uniform2f(U.uView, W, H); gl.uniform3f(U.uPtr, ptr.x, ptr.y, drag.on ? 0 : ptr.on); gl.uniform3f(U.uRip, ...rip);
    gl.uniform1f(U.uFlow, flow); gl.uniform1f(U.uT, t); gl.uniform1f(U.uTime, clock); gl.uniform1f(U.uPupil, pupil);
    gl.uniform1f(U.uSize, dpr * cam.p * Math.sqrt(N / draw)); gl.uniform1f(U.uScan, to === 1 || from === 1 ? Math.sin(clock * 0.75) * 1.15 : 9);
    gl.drawArrays(gl.POINTS, 0, draw);
  }

  /* ── Loop ───────────────────────────────────────────────── */
  let last = performance.now(), frames = 0, spent = 0, calm = 0, retries = 4;
  // Slower graphics draw fewer, larger points instead of fewer frames. After a short
  // busy spell the points come back, a few times at most so it never see-saws.
  function pace(ms) { if (ms > 250) return; frames++; spent += ms; if (frames < 40) return; const avg = spent / frames; calm = avg < 17.5 ? calm + 1 : 0; if (avg > 21 && draw > 14000) draw = Math.round(draw * 0.75); else if (calm > 2 && draw < N && retries > 0) { draw = N; calm = 0; retries--; } frames = spent = 0; }
  function loop(now) {
    requestAnimationFrame(loop);
    const ms = now - last, dt = Math.min(ms / 1000, 0.1); last = now;
    if (!state.visible || document.hidden || !W) return;
    if (still) { if (to !== wanted()) { from = to = wanted(); t = 1; dirty = 3; } if (dirty-- <= 0) return; } else { pace(ms); step(dt); }
    render(dt);
  }

  /* ── Pointer ────────────────────────────────────────────── */
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || drag.on) { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = performance.now(); }
    if (e.pointerType === "mouse") ptr.want = 1;
    if (drag.on) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.moved > 6) { drag.yaw += dx * 0.008; drag.v = dx * 0.002; if (e.pointerType === "mouse") drag.pitch = lim(drag.pitch + dy * 0.006, -1.2, 1.2); canvas.classList.add("is-held"); }
    }
    if (still) return; dirty = 3;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => (ptr.want = 0));
  canvas.addEventListener("pointerdown", (e) => { if (!e.button) Object.assign(drag, { on: true, moved: 0, x: e.clientX, y: e.clientY, v: 0 }); });
  const release = () => { drag.on = false; canvas.classList.remove("is-held"); };
  addEventListener("pointerup", release); addEventListener("pointercancel", release);
  const ripple = (x, y) => { rip[0] = x; rip[1] = y; rip[2] = 0; };
  canvas.addEventListener("click", (e) => { if (drag.moved <= 6) { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = performance.now(); ripple(e.clientX, e.clientY); } });

  new ResizeObserver(resize).observe(canvas);
  resize();
  requestAnimationFrame(loop);
  return {
    set(n) { Object.assign(state, n); dirty = 3; },
    pulse() { ripple(cam.x * W, cam.y * H); },

    info: () => ({ from, to, t, draw, gaze: [gaze.x, gaze.y] }),
  };
}
