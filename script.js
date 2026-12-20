/* ============================================================
   Tanish Jain — portfolio: interaction layer.
   Content lives in data.js. No dependencies.
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const byId = (id) => PROJECTS.find((p) => p.id === id);

/* The four fields, in story order. Colours match the CSS custom properties. */
const FIELDS = [
  { cat: "CV & Detection", name: "Computer vision", color: "#1F6FB4", scene: "vision", scene_label: "Valley 1, blue",
    scene_desc: "A satellite tile drifting with fog. The detector sweeps across it and puts a rotated box on every ship, the problem behind the GeoStatNet and SAPNet papers.",
    desc: "Detection and recognition that hold up in hard conditions: fog-bound satellite imagery, thermal aerial footage, machined parts and faces." },
  { cat: "Medical Imaging", name: "Medical AI", color: "#C8322F", scene: "medical", scene_label: "Valley 2, red",
    scene_desc: "A CT volume pulled apart into its slices. The segmentation fills the liver in red and the tumour in amber, slice by slice, the way the 3D U-Net reads the whole volume.",
    desc: "Volumetric CT segmentation of liver and tumours, gigapixel pathology slides, and clinical risk prediction from patient records." },
  { cat: "GenAI & NLP", name: "Generative AI & LLMs", color: "#2B8A3E", scene: "genai", scene_label: "Valley 3, green",
    scene_desc: "A shelf of documents. The question reaches out, the three relevant ones lift out, and the answer is built only from them, with a citation for each.",
    desc: "Retrieval, agents and multimodal scoring whose answers can be checked, from a vision-language data-quality pipeline at Samsung R&D to RAG over tables." },
  { cat: "Tools & Systems", name: "Systems & edge AI", color: "#C9650B", scene: "systems", scene_label: "Valley 4, orange",
    scene_desc: "A full-precision model, layer by layer. Each layer is compressed as it moves onto the chip, ending as a model that runs on the device itself.",
    desc: "On-device inference, benchmarking and reviewable coding agents, built to run on the hardware people already own." },
];
const fieldOf = (cat) => FIELDS.find((f) => f.cat === cat);
const coverOf = (p) => (FEATURED.find((f) => f.id === p.id) || {}).image || p.cover;

document.addEventListener("DOMContentLoaded", () => {
  renderFields();
  renderAwards();
  renderTimeline();
  renderCards();
  renderPapers();
  renderSkills();
  renderCerts();
  initResume();
  initTheme();
  initRail();
  initSpace();
  initScrollEffects();
  initCounters();
  initMagnets();
  initTilt();
  initReveal();
  initCase();
  initCopy();
  initClock();
  $("#year").textContent = new Date().getFullYear();
});

/* ─────────────────────────────────────────────────────────────
   3D FIGURE: a loss landscape
   Drawn on a plain 2D canvas so it works on every machine. The
   surface is a loss function over two parameters with four valleys,
   one per field, coloured with the matplotlib cycle the CSS uses.
   An optimiser starts on the central ridge and runs gradient descent
   with momentum into one valley at a time, leaving its steps behind.
   In the Fields chapter the camera flies down to that field's valley.
   ───────────────────────────────────────────────────────────── */
const space = { focus: -1, hot: -1, progress: 0, visible: 1, heroT: 0 };
const TAU = Math.PI * 2;

/* Valley centres in parameter space, in FIELDS order. */
const BASINS = [[-0.55, -0.5], [0.55, -0.48], [-0.5, 0.55], [0.56, 0.5]];
function loss(x, z) {
  let f = 0.07 * (x * x + z * z) + 0.34 * Math.exp(-(x * x + z * z) / 0.1)
    + 0.05 * Math.sin(3.1 * x + 0.6) * Math.cos(2.7 * z) + 0.03 * Math.sin(5.3 * x) * Math.sin(4.4 * z + 1);
  BASINS.forEach(([bx, bz], k) => { f -= (0.36 + 0.04 * k) * Math.exp(-((x - bx) ** 2 + (z - bz) ** 2) / 0.11); });
  for (const [mx, mz] of MINIMA) f -= 0.05 * Math.exp(-((x - mx) ** 2 + (z - mz) ** 2) / 0.006);
  return f;
}

/* Every project is a local minimum on its field's valley floor, placed
   round the valley in the order it was built (oldest nearest the ridge). */
const MINIMA = [];
const FIELD_PROJECTS = FIELDS.map((f, k) => {
  const list = PROJECTS.filter((p) => p.category === f.cat)
    .map((p) => ({ p, y: parseInt(p.year, 10) || 0 }))
    .sort((a, b) => a.y - b.y).map((o) => o.p);
  const [bx, bz] = BASINS[k], n = list.length, entry = Math.atan2(-bz, -bx);
  return list.map((p, i) => {
    const a = entry + Math.PI * 0.35 + (n > 1 ? i / (n - 1) : 0.5) * Math.PI * 1.3;
    const pt = [bx + Math.cos(a) * 0.2, bz + Math.sin(a) * 0.2];
    MINIMA.push(pt);
    return { p, x: pt[0], z: pt[1] };
  });
});

function initSpace() {
  const canvas = $("#space-canvas"), ctx = canvas.getContext("2d"), labelsBox = $("#space-labels");
  const N = 54, EXT = 1.15, XY = 1.35, YS = 1.4, FLOOR = -0.8;
  const wx = (u) => u * XY, wy = (f) => f * YS;

  /* Surface vertices (world) and per-quad data, built once. */
  const V = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const x = -EXT + (2 * EXT * i) / N, z = -EXT + (2 * EXT * j) / N;
    V.push([wx(x), wy(loss(x, z)), wx(z)]);
  }
  const idx = (i, j) => i * (N + 1) + j;
  const quads = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const a = V[idx(i, j)], b = V[idx(i + 1, j)], c = V[idx(i + 1, j + 1)], d = V[idx(i, j + 1)];
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
    let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const l = Math.hypot(...n) || 1; n = n.map((q) => q / l);
    if (n[1] < 0) n = n.map((q) => -q);
    const cx = (-EXT + (2 * EXT * (i + 0.5)) / N), cz = (-EXT + (2 * EXT * (j + 0.5)) / N);
    // Colour fades in with depth inside each valley.
    let field = -1, best = 0.45, band = 0;
    BASINS.forEach(([bx, bz], k) => { const dd = Math.hypot(cx - bx, cz - bz); if (dd < best) { best = dd; field = k; } });
    if (field >= 0) {
      const lv = loss(cx, cz) - loss(...BASINS[field]);
      band = clamp((0.2 - lv) / 0.16);
      if (band <= 0) field = -1;
    }
    quads.push({ v: [idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)], n, field, band });
  }

  /* Gradient descent with momentum from the ridge, settling into each
     project's minimum in turn. stops[i] is the step it reaches project i. */
  const grad = (x, z) => { const e = 1e-3; return [(loss(x + e, z) - loss(x - e, z)) / (2 * e), (loss(x, z + e) - loss(x, z - e)) / (2 * e)]; };
  const paths = BASINS.map(([bx, bz], k) => {
    const a0 = Math.atan2(bz, bx);
    let x = Math.cos(a0) * 0.06, z = Math.sin(a0) * 0.06, vx = 0, vz = 0;
    const pts = [[x, z]], stops = [];
    FIELD_PROJECTS[k].forEach((m0) => {
      for (let s = 0; s < 60; s++) {
        const [gx, gz] = grad(x, z);
        vx = 0.6 * vx - 0.045 * (gx + 0.6 * (x - m0.x)); vz = 0.6 * vz - 0.045 * (gz + 0.6 * (z - m0.z));
        x += vx; z += vz; pts.push([x, z]);
        if (Math.hypot(x - m0.x, z - m0.z) < 0.012 && Math.hypot(vx, vz) < 0.006) break;
      }
      x = m0.x; z = m0.z; vx *= 0.3; vz *= 0.3; pts.push([x, z]);
      stops.push(pts.length - 1);
    });
    const w3 = pts.map(([px, pz]) => [wx(px), wy(loss(px, pz)) + 0.035, wx(pz)]);
    w3.stops = stops;
    return w3;
  });
  const minW = FIELD_PROJECTS.map((list) => list.map((m0) => [wx(m0.x), wy(loss(m0.x, m0.z)) + 0.04, wx(m0.z)]));

  labelsBox.innerHTML = FIELDS.map((f, k) =>
    `<button class="space-label" type="button" data-cat="${esc(f.cat)}" data-k="${k}">${esc(f.name)}<small>${esc(f.scene_label)}</small></button>`).join("");
  labelsBox.insertAdjacentHTML("beforeend",
    FIELD_PROJECTS.map((list, k) => list.map((m0, i) =>
      `<button class="space-proj" type="button" data-k="${k}" data-i="${i}" data-open="${esc(m0.p.id)}" style="--c:${FIELDS[k].color}" tabindex="-1">${esc(m0.p.title)}<small>${esc(m0.p.year)}</small></button>`).join("")).join(""));
  const projLabels = $$(".space-proj", labelsBox);
  projLabels.forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openCase(b.dataset.open); }));
  const labels = $$(".space-label", labelsBox);
  labels.forEach((b) => {
    b.addEventListener("click", () => goField(+b.dataset.k));
    b.addEventListener("pointerenter", () => (space.hot = +b.dataset.k));
    b.addEventListener("pointerleave", () => (space.hot = -1));
  });

  const PAL = {
    light: { surf: [216, 222, 228], edge: "21,24,28", edgeA: 0.08, amb: 0.62, pane: "21,24,28", paneA: 0.035, ink: "21,24,28", path: "21,24,28",
      fields: [[31, 111, 180], [200, 50, 47], [43, 138, 62], [201, 101, 11]] },
    dark: { surf: [70, 78, 90], edge: "236,238,234", edgeA: 0.06, amb: 0.45, pane: "236,238,234", paneA: 0.03, ink: "236,238,234", path: "236,238,234",
      fields: [[95, 164, 230], [238, 107, 100], [93, 194, 108], [242, 155, 66]] },
  };

  let W = 0, H = 0, FOC = 1;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight; FOC = Math.min(W, H) * 1.05;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);

  const cam = { yaw: -0.75, pitch: 0.72, dist: 6, tx: 0, ty: 0, tz: 0, cx: 0.7, cy: 0.52 };
  const drag = { on: false, x: 0, y: 0, vyaw: 0, yaw: 0, pitch: 0 };
  const mouse = { x: 0, y: 0, sx: -1, sy: -1 };
  addEventListener("pointermove", (e) => {
    mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5;
    mouse.sx = e.clientX; mouse.sy = e.clientY;
    if (drag.on) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      drag.yaw += dx * 0.006; drag.vyaw = dx * 0.006;
      drag.pitch = clamp(drag.pitch + dy * 0.004, -0.3, 0.5);
    }
  }, { passive: true });
  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || space.visible < 0.5) return;
    if (e.target.closest("a, button, input, .case, .lightbox, .rb, .rail, .field-list, .fields-index")) return;
    drag.on = true; drag.x = e.clientX; drag.y = e.clientY;
    document.body.style.cursor = "grabbing";
  });
  addEventListener("pointerup", () => { drag.on = false; document.body.style.cursor = ""; });

  let cyw = 1, syw = 0, cp = 1, sp = 0;
  const camv = (p) => {
    const x = p[0] - cam.tx, y = p[1] - cam.ty, z = p[2] - cam.tz;
    const x1 = x * cyw - z * syw, z1 = x * syw + z * cyw;
    return [x1, y * cp + z1 * sp, -y * sp + z1 * cp + cam.dist];
  };
  const scr = (v) => { const f = FOC / v[2]; return [W * cam.cx + v[0] * f, H * cam.cy - v[1] * f]; };
  const rot = (d) => { const x1 = d[0] * cyw - d[2] * syw, z1 = d[0] * syw + d[2] * cyw; return [x1, d[1] * cp + z1 * sp, -d[1] * sp + z1 * cp]; };
  const LIGHT = (() => { const v = [-0.45, 0.85, -0.3], n = Math.hypot(...v); return v.map((q) => q / n); })();
  const shade = (c, k) => `${c[0] * k | 0},${c[1] * k | 0},${c[2] * k | 0}`;
  const line = (a, b) => { const A = scr(camv(a)), B = scr(camv(b)); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); };

  /* Matplotlib-style axes: three back panes with grid lines. */
  const E = wx(EXT), TOP = 0.95;
  const drawAxes = (P) => {
    // the two walls on the far side of the camera, plus the floor
    const back = [[E * (syw >= 0 ? 1 : -1), "x"], [E * (cyw >= 0 ? 1 : -1), "z"]];
    ctx.lineWidth = 1;
    const panes = [
      [[-E, FLOOR, -E], [E, FLOOR, -E], [E, FLOOR, E], [-E, FLOOR, E]],
    ];
    back.forEach(([v, ax]) => panes.push(ax === "x"
      ? [[v, FLOOR, -E], [v, FLOOR, E], [v, TOP, E], [v, TOP, -E]]
      : [[-E, FLOOR, v], [E, FLOOR, v], [E, TOP, v], [-E, TOP, v]]));
    panes.forEach((q) => {
      ctx.beginPath(); q.forEach((p, i) => { const s = scr(camv(p)); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); }); ctx.closePath();
      ctx.fillStyle = `rgba(${P.pane},${P.paneA})`; ctx.fill();
    });
    ctx.beginPath(); ctx.strokeStyle = `rgba(${P.pane},${P.paneA * 3})`;
    for (let s = -2; s <= 2; s++) {
      const u = (s / 2) * E;
      line([u, FLOOR, -E], [u, FLOOR, E]); line([-E, FLOOR, u], [E, FLOOR, u]);
      back.forEach(([v, ax]) => {
        if (ax === "x") { line([v, FLOOR, u], [v, TOP, u]); } else { line([u, FLOOR, v], [u, TOP, v]); }
      });
      const y = FLOOR + ((s + 2) / 4) * (TOP - FLOOR);
      back.forEach(([v, ax]) => (ax === "x" ? line([v, y, -E], [v, y, E]) : line([-E, y, v], [E, y, v])));
    }
    ctx.stroke();
  };

  const ease = (x) => x * x * (3 - 2 * x);
  let last = performance.now(), t = 0, lastFocus = -2, focusT = 0;
  const caseEl = $("#case");
  function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 31) return;
    const raw = Math.min(1, (now - last) / 1000), dt = Math.min(0.05, raw); last = now;
    if (document.hidden || space.visible <= 0.01 || !caseEl.hidden) return;
    if (!reduceMotion) t += raw;
    const P = PAL[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];
    const mobile = W < 760, wide = W >= 1280, focus = space.focus;

    let tyaw = -0.75 + drag.yaw + (reduceMotion ? 0 : Math.sin(t * 0.12) * 0.35) + (finePointer ? mouse.x * 0.3 : 0);
    let tpitch = 0.72 + drag.pitch + (finePointer ? mouse.y * 0.12 : 0);
    let tdist = mobile ? 8.2 : wide ? 6.2 : 7.2, tt = [0, -0.15, 0], tcx = mobile ? 0.5 : wide ? 0.71 : 0.75, tcy = mobile ? 0.22 : 0.52;
    if (focus >= 0) {
      const [bx, bz] = BASINS[focus];
      let face = Math.atan2(-bx, -bz) + 0.4;
      while (face - cam.yaw > Math.PI) face -= TAU;
      while (face - cam.yaw < -Math.PI) face += TAU;
      tyaw = face + drag.yaw * 0.3 + (finePointer ? mouse.x * 0.25 : 0);
      tt = [wx(bx) * 0.9, wy(loss(bx, bz)) + 0.1, wx(bz) * 0.9];
      tdist = mobile ? 6.4 : wide ? 4.4 : 5.2; tpitch = 0.86 + drag.pitch; tcx = mobile ? 0.5 : wide ? 0.7 : 0.74; tcy = mobile ? 0.22 : 0.5;
    } else if (space.heroT > 0) tdist += space.heroT * 1.2;
    const k = reduceMotion ? 1 : 1 - Math.pow(0.003, dt);
    cam.yaw = lerp(cam.yaw, tyaw, k); cam.pitch = lerp(cam.pitch, tpitch, k); cam.dist = lerp(cam.dist, tdist, k);
    cam.tx = lerp(cam.tx, tt[0], k); cam.ty = lerp(cam.ty, tt[1], k); cam.tz = lerp(cam.tz, tt[2], k);
    cam.cx = lerp(cam.cx, tcx, k); cam.cy = lerp(cam.cy, tcy, k);
    if (!drag.on) drag.yaw += drag.vyaw *= 0.92;
    cyw = Math.cos(cam.yaw); syw = Math.sin(cam.yaw); cp = Math.cos(cam.pitch); sp = Math.sin(cam.pitch);

    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    drawAxes(P);

    // Which valley is active: the focused field, the hovered one, or a slow tour.
    const CYCLE = 4.2, tour = Math.floor(t / CYCLE) % 4;
    const active = focus >= 0 ? focus : space.hot >= 0 ? space.hot : tour;

    // Surface, painted back to front.
    const S = V.map((p) => { const v = camv(p); return { s: scr(v), z: v[2] }; });
    const order = quads.map((q, i) => ({ i, z: (S[q.v[0]].z + S[q.v[1]].z + S[q.v[2]].z + S[q.v[3]].z) / 4 })).sort((a, b) => b.z - a.z);
    for (const { i } of order) {
      const q = quads[i], n = rot(q.n);
      const lam = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
      const kk = P.amb + (1 - P.amb) * lam;
      const on = q.field >= 0 && (q.field === active || focus < 0);
      const fc = q.field >= 0 ? P.fields[q.field] : null;
      const w = fc && on ? Math.pow(q.band, 0.8) : 0;
      const base = w ? fc.map((c, j) => c * w + P.surf[j] * (1 - w)) : P.surf;
      ctx.beginPath();
      q.v.forEach((vi, j) => (j ? ctx.lineTo(S[vi].s[0], S[vi].s[1]) : ctx.moveTo(S[vi].s[0], S[vi].s[1])));
      ctx.closePath();
      ctx.fillStyle = `rgb(${shade(base, q.field >= 0 && on ? Math.min(1.08, kk + (q.field === active ? 0.08 : -0.04)) : kk)})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${P.edge},${P.edgeA})`; ctx.lineWidth = 0.5; ctx.stroke();
    }

    // Optimiser: the active path draws itself step by step.
    const path = paths[active];
    if (focus !== lastFocus) { lastFocus = focus; focusT = t; }
    const prog = focus >= 0 ? ease(clamp((t - focusT - 0.4) / 2.6)) : ease(clamp(((t % CYCLE) / CYCLE) / 0.7));
    const steps = Math.max(1, Math.floor(prog * (path.length - 1)));
    const col = P.fields[active].join(",");
    ctx.beginPath(); ctx.strokeStyle = `rgba(${P.path},.85)`; ctx.lineWidth = 1.6;
    for (let s = 0; s <= steps; s++) { const p = scr(camv(path[s])); s ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke();
    for (let s = 0; s <= steps; s += 3) {
      const p = scr(camv(path[s]));
      ctx.beginPath(); ctx.arc(p[0], p[1], 2.1, 0, TAU); ctx.fillStyle = `rgba(${P.path},.9)`; ctx.fill();
    }
    // Project minima: every field's dots, filled once the run has reached them.
    const bgc = document.documentElement.dataset.theme === "dark" ? "#121416" : "#FFFFFF";
    minW.forEach((list, k) => list.forEach((w, i) => {
      const p = scr(camv(w)), on = k === active, reached = on && steps >= path.stops[i];
      const r = on ? (focus >= 0 ? 6 : 4.5) : 3;
      ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU);
      ctx.fillStyle = reached || !on ? `rgb(${P.fields[k].join(",")})` : bgc; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = on && !reached ? `rgb(${P.fields[k].join(",")})` : bgc; ctx.stroke();
    }));
    const head = scr(camv(path[steps]));
    ctx.beginPath(); ctx.arc(head[0], head[1], 7, 0, TAU); ctx.fillStyle = `rgb(${col})`; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = document.documentElement.dataset.theme === "dark" ? "#121416" : "#FFFFFF"; ctx.stroke();

    // Axis names, as on a matplotlib 3D plot.
    ctx.font = '500 12px "IBM Plex Sans", system-ui, sans-serif'; ctx.fillStyle = `rgba(${P.ink},.6)`; ctx.textAlign = "center";
    const ax1 = scr(camv([0, FLOOR, E * 1.18])), ax2 = scr(camv([E * 1.18, FLOOR, 0])), ax3 = scr(camv([-E, TOP + 0.12, -E]));
    ctx.fillText("θ₁", ax1[0], ax1[1]); ctx.fillText("θ₂", ax2[0], ax2[1]); ctx.fillText("loss", ax3[0], ax3[1]);

    // Project names appear round the focused valley, pushed outward.
    projLabels.forEach((el) => {
      const k = +el.dataset.k, i = +el.dataset.i, show = focus === k && !mobile;
      el.classList.toggle("is-on", show);
      el.tabIndex = show ? 0 : -1;
      if (!show) return;
      const c = scr(camv([wx(BASINS[k][0]), minW[k][i][1], wx(BASINS[k][1])])), p = scr(camv(minW[k][i]));
      const dx = p[0] - c[0], dy = p[1] - c[1], d = Math.hypot(dx, dy) || 1;
      const x = p[0] + (dx / d) * 22, y = p[1] + (dy / d) * 22;
      el.style.transform = `translate(${x}px, ${y}px) translate(${dx < 0 ? "-100%" : "0"}, -50%)`;
      el.classList.toggle("is-reached", steps >= paths[k].stops[i]);
    });

    // Field labels sit above each valley.
    labels.forEach((el, i) => {
      const [bx, bz] = BASINS[i], p = scr(camv([wx(bx), wy(loss(bx, bz)) + 0.75, wx(bz)]));
      el.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -50%)`;
      el.classList.toggle("is-hot", i === active);
      el.style.visibility = focus >= 0 && i !== focus ? "hidden" : "";
    });
  }
  requestAnimationFrame(frame);
}

function goField(k) {
  const sec = $("#fields");
  const span = sec.offsetHeight - innerHeight;
  scrollTo({ top: sec.offsetTop + span * ((k + 0.5) / FIELDS.length), behavior: reduceMotion ? "auto" : "smooth" });
}

/* ─────────────────────────────────────────────────────────────
   FIELDS STORY
   ───────────────────────────────────────────────────────────── */
function renderFields() {
  $("#fields-index").innerHTML = FIELDS.map((f, k) =>
    `<li style="display:contents"><button type="button" data-cat="${esc(f.cat)}" data-k="${k}">${esc(f.name.split(" ")[0])}</button></li>`).join("");
  $("#fields-stage").innerHTML = FIELDS.map((f, k) => {
    const list = PROJECTS.filter((p) => p.category === f.cat);
    return `
      <article class="field" data-cat="${esc(f.cat)}" data-k="${k}" aria-hidden="true">
        <p class="field-num">${k + 1} of ${FIELDS.length} · ${list.length} project${list.length === 1 ? "" : "s"}</p>
        <h3 class="field-title">${esc(f.name)}</h3>
        <p class="field-desc">${esc(f.desc)}</p>
        <p class="field-scene"><span>In the figure</span>The ${esc(f.scene_label.split(", ")[1])} valley. Each dot on its floor is one of the ${list.length} projects below, and the descent path reaches them in the order they were built.</p>
        <ul class="field-list">${list.map((p) => `<li><button type="button" data-open="${esc(p.id)}" tabindex="-1"><b>${esc(p.title)}</b><span>${esc(p.year)}</span><svg class="icon"><use href="#i-arrow" /></svg></button></li>`).join("")}</ul>
      </article>`;
  }).join("");
  $$("#fields-index button").forEach((b) => b.addEventListener("click", () => goField(+b.dataset.k)));
  $$("#fields-stage [data-open]").forEach((b) => b.addEventListener("click", () => openCase(b.dataset.open)));
}

function setActiveField(k) {
  $$("#fields-stage .field").forEach((el, i) => {
    const on = i === k;
    el.classList.toggle("is-active", on);
    el.setAttribute("aria-hidden", String(!on));
    $$("button", el).forEach((b) => (b.tabIndex = on ? 0 : -1));
  });
  $$("#fields-index button").forEach((b, i) => b.classList.toggle("is-active", i === k));
}

/* ─────────────────────────────────────────────────────────────
   SCROLL: rail, fields steps, space visibility, timeline
   ───────────────────────────────────────────────────────────── */
function initRail() {
  const chapters = $$(".chapter");
  $("#rail-list").innerHTML = chapters.map((c) => `<li><a href="#${c.id}"><span>${esc(c.dataset.chapter)}</span></a></li>`).join("");
  const menu = $("#menu-btn"), rail = $("#rail");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    rail.classList.toggle("is-open", open);
  });
  $$("#rail a").forEach((a) => a.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "false");
    rail.classList.remove("is-open");
  }));
}

function initScrollEffects() {
  const head = $("#head"), fields = $("#fields"), spaceEl = $("#space"), labelsEl = $("#space-labels");
  const railLinks = $$("#rail a"), chapters = $$(".chapter");
  const idxBtns = $$("#fields-index button");
  const timeline = $("#timeline"), roles = () => $$(".role");
  let active = -2, ticking = false;

  const update = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    head.classList.toggle("is-stuck", y > 24);
    const docH = document.documentElement.scrollHeight - vh;
    $("#rail-fill").style.setProperty("--p", clamp(y / docH).toFixed(4));

    let cur = 0;
    chapters.forEach((c, i) => { if (c.getBoundingClientRect().top <= vh * 0.45) cur = i; });
    railLinks.forEach((a, i) => a.classList.toggle("is-active", i === cur));

    // Fields story progress
    const fTop = fields.offsetTop, span = fields.offsetHeight - vh;
    const p = (y - fTop) / span;
    let k = -1;
    if (p >= -0.02 && p < 1) k = clamp(Math.floor(p * FIELDS.length), 0, FIELDS.length - 1);
    space.focus = k;
    space.heroT = clamp(y / vh);
    idxBtns.forEach((b, i) => b.style.setProperty("--fp", clamp(p * FIELDS.length - i).toFixed(3)));
    if (k !== active) { active = k; setActiveField(k < 0 ? (p < 0 ? 0 : FIELDS.length - 1) : k); }

    // Space fades out once the story ends
    const endFade = clamp((y - (fTop + span)) / (vh * 0.7));
    space.visible = 1 - endFade;
    spaceEl.style.setProperty("--space-o", space.visible.toFixed(3));
    const labelO = 1 - clamp(y / (vh * 0.55));
    labelsEl.style.setProperty("--label-o", labelO.toFixed(3));
    labelsEl.style.setProperty("--layer-o", space.visible.toFixed(3));
    labelsEl.classList.toggle("is-off", labelO < 0.2);

    // Timeline draws itself
    const r = timeline.getBoundingClientRect();
    timeline.style.setProperty("--tp", clamp((vh * 0.6 - r.top) / r.height).toFixed(4));
    $("#tl-fill").style.setProperty("--tp", clamp((vh * 0.6 - r.top) / r.height).toFixed(4));
    roles().forEach((el) => el.classList.toggle("is-lit", el.getBoundingClientRect().top < vh * 0.6));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
}

/* ─────────────────────────────────────────────────────────────
   RECOGNITION
   ───────────────────────────────────────────────────────────── */
const isFirstAuthor = (p) => p.authors.startsWith("Tanish Jain");
const isIEEE = (p) => /IEEE/.test(p.venue + " " + (p.publisher || ""));

function renderAwards() {
  const venues = {};
  PUBLICATIONS.forEach((p) => {
    const v = /SPACE/.test(p.venue) ? "IEEE SPACE" : /Geoscience/.test(p.venue) ? "IEEE GRSL" : /NCC/.test(p.venue) ? "IEEE NCC" : /CVIP/.test(p.venue) ? "Springer CVIP" : p.venue;
    venues[v] = (venues[v] || 0) + 1;
  });
  const card = (a) => `
    <li class="award reveal tilt${a.featured ? " award-feat" : ""}">
      <div class="award-top">
        <span class="award-ic" aria-hidden="true"><svg class="icon"><use href="#${a.icon}" /></svg></span>
        <span class="award-rank">${esc(a.rank)}</span>
        <span class="award-year">${esc(a.year)}</span>
      </div>
      <p class="award-when">${esc(a.event)}${a.place ? `, ${esc(a.place)}` : ""}</p>
      <h3 class="award-title">${esc(a.title)}</h3>
      <p class="award-desc">${esc(a.desc)}</p>
      ${a.proof ? `<ul class="award-proof">${a.proof.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)}<svg class="icon"><use href="#i-arrow-ne" /></svg></a></li>`).join("")}</ul>` : ""}
    </li>`;
  $("#awards").innerHTML = AWARDS.map(card).join("") + `
    <li class="award award-record reveal">
      <div class="award-top">
        <span class="award-ic" aria-hidden="true"><svg class="icon"><use href="#i-doc" /></svg></span>
        <span class="award-rank">Publication record</span>
      </div>
      <p class="award-big"><b>${PUBLICATIONS.length}</b> peer-reviewed papers, <b>${PUBLICATIONS.filter(isFirstAuthor).length}</b> as first author</p>
      <ul class="venues">${Object.entries(venues).map(([v, n]) => `<li>${esc(v)}${n > 1 ? ` <b>×${n}</b>` : ""}</li>`).join("")}</ul>
      <a class="award-more" href="#research">See all papers<svg class="icon"><use href="#i-arrow" /></svg></a>
    </li>`;
}

/* ─────────────────────────────────────────────────────────────
   EXPERIENCE TIMELINE (accordion)
   ───────────────────────────────────────────────────────────── */
function renderTimeline() {
  $("#tl-list").innerHTML = EXPERIENCE.map((x, i) => `
    <li class="role reveal${i === 0 ? " is-open" : ""}">
      <button class="role-card" type="button" aria-expanded="${i === 0}" aria-controls="role-${i}">
        <span class="role-name">${esc(x.role)}</span>
        <span class="role-when">${esc(x.when.replace("—", "to"))}</span>
        <span class="role-org">${esc(x.org)}</span>
        <span class="role-where">${esc(x.where)}</span>
        <span class="role-more">${i === 0 ? "Hide details" : "What I did"}</span>
      </button>
      <div class="role-detail" id="role-${i}"><div><ul>${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div></div>
    </li>`).join("");
  $$(".role-card").forEach((b) => b.addEventListener("click", () => {
    const li = b.closest(".role"), open = !li.classList.contains("is-open");
    li.classList.toggle("is-open", open);
    b.setAttribute("aria-expanded", String(open));
    $(".role-more", b).textContent = open ? "Hide details" : "What I did";
  }));
}

/* ─────────────────────────────────────────────────────────────
   PROJECT CARDS
   ───────────────────────────────────────────────────────────── */
function renderCards() {
  const filters = [{ cat: "All", name: "All fields" }, ...FIELDS];
  $("#work-filters").innerHTML = filters.map((f) => {
    const n = f.cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f.cat).length;
    return `<button class="chip" type="button" ${f.cat === "All" ? "" : `data-cat="${esc(f.cat)}"`} data-f="${esc(f.cat)}" aria-pressed="${f.cat === "All"}">${esc(f.name)}<span class="chip-n">${n}</span></button>`;
  }).join("");
  // Round-robin across fields so the first row already shows the range of work.
  const byField = FIELDS.map((f) => PROJECTS.filter((p) => p.category === f.cat));
  const mixed = [];
  for (let i = 0; mixed.length < PROJECTS.length; i++) byField.forEach((list) => list[i] && mixed.push(list[i]));
  $("#cards").innerHTML = mixed.map((p) => `
    <li class="card reveal" data-cat="${esc(p.category)}">
      <button class="card-btn" type="button" data-open="${esc(p.id)}">
        <span class="card-media"><img src="${esc(coverOf(p))}" alt="" loading="lazy" /></span>
        <span class="card-body">
          <span class="card-meta"><span class="card-field">${esc(fieldOf(p.category).name)}</span><span>${esc(p.year)}</span></span>
          <span class="card-title">${esc(p.title)}</span>
          <span class="card-desc">${esc(p.description)}</span>
          <span class="card-open">Open project<svg class="icon"><use href="#i-arrow" /></svg></span>
        </span>
      </button>
    </li>`).join("");
  $$("#work-filters .chip").forEach((c) => c.addEventListener("click", () => {
    $$("#work-filters .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    const f = c.dataset.f;
    const apply = () => $$("#cards .card").forEach((card) => card.classList.toggle("is-hidden", f !== "All" && card.dataset.cat !== f));
    // Cards that stay slide to their new places; the rest fade out.
    if (!reduceMotion && document.startViewTransition) {
      $$("#cards .card").forEach((card, i) => (card.style.viewTransitionName = `card-${i}`));
      document.startViewTransition(apply).finished.finally(() => $$("#cards .card").forEach((card) => (card.style.viewTransitionName = "")));
    } else apply();
  }));
  // One listener for the whole grid: any click inside a card opens it.
  $("#cards").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openCase($("[data-open]", card).dataset.open);
  });
}

/* ─────────────────────────────────────────────────────────────
   PUBLICATIONS
   ───────────────────────────────────────────────────────────── */
function citation(p) {
  const tail = [p.venue, p.where && p.where.split(" · ")[0], p.publisher, p.year].filter(Boolean).join(", ");
  return `${p.authors}, "${p.title}," ${tail}.${p.doi ? " doi: " + p.doi + "." : p.url ? " " + p.url : ""}`;
}
const hostOf = (url) => (/ieeexplore|10\.1109/.test(url) ? "IEEE Xplore" : /springer/.test(url) ? "Springer" : "Read paper");

function renderPapers() {
  const list = [...PUBLICATIONS];
  const groups = [
    { key: "All", n: list.length },
    { key: "First author", n: list.filter(isFirstAuthor).length },
    { key: "IEEE", n: list.filter(isIEEE).length },
  ];
  $("#paper-filters").innerHTML = groups.map((g) =>
    `<button class="chip" type="button" data-pf="${esc(g.key)}" aria-pressed="${g.key === "All"}">${esc(g.key)}<span class="chip-n">${g.n}</span></button>`).join("");
  $("#papers").innerHTML = list.map((p, i) => {
    const authors = esc(p.authors).replace("Tanish Jain", "<strong>Tanish Jain</strong>");
    const title = p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>` : esc(p.title);
    const short = p.title.includes(":") ? p.title.split(":")[0] : "";
    const links = [
      p.url ? `<a class="paper-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-arrow-ne" /></svg>${hostOf(p.url)}</a>` : "",
      p.doi && !/doi\.org/.test(p.url || "") ? `<a class="paper-link" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener noreferrer">DOI ${esc(p.doi)}</a>` : "",
      `<button class="paper-link" type="button" data-cite="${i}"><svg class="icon"><use href="#i-quote" /></svg>Copy citation</button>`,
    ].join("");
    return `
      <li class="paper reveal" data-first="${isFirstAuthor(p)}" data-ieee="${isIEEE(p)}">
        <div class="paper-mark">
          ${short ? `<span class="paper-name">${esc(short)}</span>` : ""}
          <span class="paper-year">${esc(p.year)}</span>
        </div>
        <div>
          <div class="paper-badges"><span class="status">${esc(p.status)}</span>${isFirstAuthor(p) ? `<span class="badge-first">First author</span>` : ""}</div>
          <h3 class="paper-title">${title}</h3>
          <p class="paper-venue">${esc(p.venue)}${p.publisher ? `, ${esc(p.publisher)}` : ""}</p>
          ${p.where ? `<p class="paper-where"><svg class="icon"><use href="#i-pin" /></svg>${esc(p.where)}</p>` : ""}
          <p class="paper-authors">${authors}</p>
          <div class="paper-links">${links}</div>
        </div>
      </li>`;
  }).join("");
  $$("#paper-filters .chip").forEach((c) => c.addEventListener("click", () => {
    $$("#paper-filters .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    const f = c.dataset.pf;
    $$("#papers .paper").forEach((li) => {
      const hide = (f === "First author" && li.dataset.first !== "true") || (f === "IEEE" && li.dataset.ieee !== "true");
      li.classList.toggle("is-hidden", hide);
    });
  }));
  $$("#papers [data-cite]").forEach((b) => b.addEventListener("click", () => copyText(citation(list[+b.dataset.cite]), "Citation copied")));
}

/* ─────────────────────────────────────────────────────────────
   TOOLKIT
   ───────────────────────────────────────────────────────────── */
function usesOf(skill) {
  const terms = (SKILL_ALIASES[skill] || [skill]).map((t) => t.toLowerCase());
  const hit = (text) => terms.some((t) => new RegExp(`(^|[^a-z0-9+])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9+]|$)`, "i").test(" " + text + " "));
  return {
    projects: PROJECTS.filter((p) => [...p.techStack, ...p.tags].some(hit) || hit(p.longDescription)),
    roles: EXPERIENCE.filter((x) => x.bullets.some(hit)),
  };
}
function renderSkills() {
  $("#skill-groups").innerHTML = SKILLS.map((g) => `
    <div class="skill-group reveal">
      <h3>${esc(g.category)} <span>${g.skills.length}</span></h3>
      <div class="skill-chips">${g.skills.map((s) => `<button class="skill" type="button" aria-pressed="false" data-skill="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    </div>`).join("");
  const usage = $("#usage"), chips = $$(".skill"), empty = usage.innerHTML;
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const on = chip.getAttribute("aria-pressed") === "true";
    chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
    if (on) { usage.innerHTML = empty; return; }
    chip.setAttribute("aria-pressed", "true");
    const s = chip.dataset.skill, { projects, roles } = usesOf(s);
    let k = 0;
    usage.innerHTML = `
      <h3>${esc(s)}</h3>
      <p class="usage-sub">${projects.length + roles.length ? `Used in ${projects.length} project${projects.length === 1 ? "" : "s"}${roles.length ? ` and ${roles.length} role${roles.length === 1 ? "" : "s"}` : ""}` : "Part of my everyday toolkit, not tied to one project here."}</p>
      <ul class="usage-list">
        ${projects.map((p) => `<li><button type="button" style="--i:${k++}" data-open="${esc(p.id)}"><b>${esc(p.title)}</b><span>${esc(p.year)}</span></button></li>`).join("")}
        ${roles.map((x) => `<li><button type="button" style="--i:${k++}" data-role="${EXPERIENCE.indexOf(x)}"><b>${esc(x.role)}</b><span>${esc(x.org.split(" · ")[0].split(" — ")[0])}</span></button></li>`).join("")}
      </ul>`;
    $$("[data-open]", usage).forEach((b) => b.addEventListener("click", () => openCase(b.dataset.open)));
    $$("[data-role]", usage).forEach((b) => b.addEventListener("click", () => {
      const role = $$(".role")[+b.dataset.role];
      if (!role.classList.contains("is-open")) $(".role-card", role).click();
      role.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }));
    if (innerWidth <= 1100) usage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }));
}
function renderCerts() {
  $("#certs").innerHTML = CERTS.map((c) => `<li class="cert reveal"><p class="cert-title">${esc(c.title)}</p><p class="cert-by">${esc(c.issuer)}, ${esc(c.year)}</p></li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   MOTION HELPERS: reveal, counters, magnetic buttons, 3D tilt
   ───────────────────────────────────────────────────────────── */
function initReveal() {
  const groups = new Map();
  $$(".reveal").forEach((el) => {
    const n = groups.get(el.parentElement) || 0;
    groups.set(el.parentElement, n + 1);
    el.style.setProperty("--i", Math.min(n, 6));
  });
  if (reduceMotion || !("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$(".reveal").forEach((el) => io.observe(el));
}

function initCounters() {
  $$("[data-count]").forEach((el) => {
    const end = +el.dataset.count;
    if (reduceMotion) return;
    const start = performance.now() + 700;
    const step = (now) => {
      const t = clamp((now - start) / 1400);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = "0";
    requestAnimationFrame(step);
  });
}

function initMagnets() {
  if (!finePointer || reduceMotion) return;
  $$(".magnet").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transition = "transform .15s linear";
      el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "transform .6s cubic-bezier(.34,1.56,.64,1)";
      el.style.transform = "";
    });
  });
}

function initTilt() {
  if (!finePointer || reduceMotion) return;
  $$(".tilt").forEach((el) => {
    const max = el.classList.contains("award-feat") ? 5 : el.classList.contains("award") ? 7 : 9;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.classList.add("is-tilting");
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
      el.style.setProperty("--go", "1");
      if (el.classList.contains("card-btn")) {
        el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
        el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
      } else {
        el.style.transition = "transform .12s linear";
        el.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
      }
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-tilting");
      el.style.setProperty("--go", "0");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      if (!el.classList.contains("card-btn")) {
        el.style.transition = "transform .7s cubic-bezier(.16,1,.3,1)";
        el.style.transform = "";
        setTimeout(() => (el.style.transition = ""), 700);
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   CASE STUDY DRAWER + LIGHTBOX
   ───────────────────────────────────────────────────────────── */
const cs = { id: null, images: [], i: 0, lastFocus: null };

function initCase() {
  const root = $("#case");
  $$("[data-close]", root).forEach((b) => b.addEventListener("click", closeCase));
  $("#case-prev").addEventListener("click", () => stepCase(-1));
  $("#case-next").addEventListener("click", () => stepCase(1));
  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lb-next").addEventListener("click", () => stepLightbox(1));
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    const lb = !$("#lightbox").hidden, open = !root.hidden;
    if (e.key === "Escape") { if (lb) closeLightbox(); else if (open) closeCase(); else if ($("#rail").classList.contains("is-open")) $("#menu-btn").click(); }
    if (lb && e.key === "ArrowRight") stepLightbox(1);
    if (lb && e.key === "ArrowLeft") stepLightbox(-1);
    if (open && !lb && e.key === "Tab") trapFocus(e, $("#case-panel"));
    if (lb && e.key === "Tab") trapFocus(e, $("#lightbox"));
  });
}

function fillCase(p) {
  const f = fieldOf(p.category);
  const feat = FEATURED.find((x) => x.id === p.id);
  const imgs = p.images && p.images.length ? [...p.images] : [];
  cs.images = feat ? [feat.image, ...imgs.filter((x) => x !== feat.image)] : imgs.length ? imgs : [p.cover];
  const pos = PROJECTS.indexOf(p);
  $("#case-count").textContent = `Project ${pos + 1} of ${PROJECTS.length}`;
  const panel = $("#case-panel");
  panel.dataset.cat = p.category;
  const body = $("#case-body");
  body.innerHTML = `
    <p class="case-meta"><span class="card-field">${esc(f.name)}</span><span>${esc(p.status)}</span><span>${esc(p.year.replace("–", " to "))}</span></p>
    <h2 class="case-title" id="case-title">${esc(p.title)}</h2>
    <p class="case-summary">${esc(p.description)}</p>
    ${p.github ? `<div class="case-actions"><a class="btn btn-solid" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-github" /></svg><span>View source on GitHub</span></a></div>` : ""}
    <dl class="case-metrics">${p.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("")}</dl>
    <button class="case-cover" type="button" data-lb="0" aria-label="View image full screen"><img src="${esc(cs.images[0])}" alt="${esc(p.title)}" /></button>
    <section class="case-block"><h3>The problem</h3><p>${esc(p.problem)}</p></section>
    <section class="case-block"><h3>Approach</h3><ol class="steps">${p.approach.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></section>
    <section class="case-block"><h3>Results</h3><ul class="checks">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul><p>${esc(p.longDescription)}</p></section>
    ${cs.images.length > 1 ? `<section class="case-block"><h3>Gallery</h3><div class="gallery">${cs.images.slice(1).map((src, i) => `<button type="button" data-lb="${i + 1}" aria-label="View image ${i + 2} of ${cs.images.length}"><img src="${esc(src)}" alt="" loading="lazy" /></button>`).join("")}</div></section>` : ""}
    <section class="case-block"><h3>Built with</h3><ul class="tags">${[...new Set([...p.techStack, ...p.tags])].map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>`;
  [...body.children].forEach((el, i) => el.style.setProperty("--i", Math.min(i, 8)));
  $$("[data-lb]", body).forEach((b) => b.addEventListener("click", () => openLightbox(+b.dataset.lb)));
  body.scrollTop = 0;
}

function openCase(id) {
  const p = byId(id);
  if (!p) return;
  cs.id = id;
  if ($("#case").hidden) cs.lastFocus = document.activeElement;
  fillCase(p);
  const root = $("#case");
  root.hidden = false;
  root.classList.remove("is-closing");
  document.documentElement.style.overflow = "hidden";
  $("[data-close].icon-btn", root).focus();
}
function stepCase(step) {
  const i = PROJECTS.findIndex((p) => p.id === cs.id);
  openCase(PROJECTS[(i + step + PROJECTS.length) % PROJECTS.length].id);
}
function closeCase() {
  const root = $("#case");
  const done = () => { root.hidden = true; root.classList.remove("is-closing"); };
  document.documentElement.style.overflow = "";
  if (reduceMotion) done(); else { root.classList.add("is-closing"); setTimeout(done, 340); }
  if (cs.lastFocus) cs.lastFocus.focus({ preventScroll: true });
}
function openLightbox(i) { cs.i = i; renderLightbox(); $("#lightbox").hidden = false; $("#lb-close").focus(); }
function renderLightbox() {
  const img = $("#lb-img");
  img.src = cs.images[cs.i];
  img.alt = `Image ${cs.i + 1} of ${cs.images.length}`;
  const many = cs.images.length > 1;
  $("#lb-prev").hidden = !many; $("#lb-next").hidden = !many;
}
function stepLightbox(s) { cs.i = (cs.i + s + cs.images.length) % cs.images.length; renderLightbox(); }
function closeLightbox() { $("#lightbox").hidden = true; const b = $(`#case-body [data-lb="${cs.i}"]`); if (b) b.focus(); }
function trapFocus(e, box) {
  const f = $$("a[href], button:not([hidden]), [tabindex]:not([tabindex='-1'])", box).filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ─────────────────────────────────────────────────────────────
   SMALL THINGS
   ───────────────────────────────────────────────────────────── */
function copyText(text, msg) {
  const ok = () => toast(msg);
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, () => fallbackCopy(text, ok));
  else fallbackCopy(text, ok);
}
function fallbackCopy(text, ok) {
  const t = document.createElement("textarea");
  t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
  document.body.appendChild(t); t.select();
  try { document.execCommand("copy"); ok(); } catch (e) { toast("Copy failed. Select the text instead."); }
  t.remove();
}
function initCopy() {
  $("#copy-email").addEventListener("click", (e) => copyText(e.currentTarget.dataset.copy, "Email copied"));
}
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-on"), 2400);
}
function initClock() {
  const el = $("#clock");
  const tick = () => (el.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()));
  tick();
  setInterval(tick, 30000);
}

/* Dark / light switch. The new theme grows out of the toggle as a
   circle where the browser supports view transitions. The choice is
   remembered on this device. */
function initTheme() {
  const root = document.documentElement, btn = $("#theme-btn"), meta = $('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    meta.content = dark ? "#121416" : "#F4F5F2";
  };
  sync();
  btn.addEventListener("click", () => {
    const swap = () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* private mode */ }
      sync();
    };
    if (reduceMotion || !document.startViewTransition) return swap();
    const r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(swap).ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(.16, 1, .3, 1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(() => {});
  });
}
