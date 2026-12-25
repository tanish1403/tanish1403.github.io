/* ============================================================
   Tanish Jain — portfolio: interaction layer.
   Content lives in data.js, the 3D figure in points.js.
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const byId = (id) => PROJECTS.find((p) => p.id === id);

/* The four fields, in story order. */
const FIELDS = [
  { cat: "CV & Detection", name: "Computer vision", tab: "Vision",
    desc: "Detection and recognition that hold up in hard conditions: fog-bound satellite imagery, thermal aerial footage, machined parts and faces." },
  { cat: "Medical Imaging", name: "Medical AI", tab: "Medical",
    desc: "Volumetric CT segmentation of liver and tumours, gigapixel pathology slides, and clinical risk prediction from patient records." },
  { cat: "GenAI & NLP", name: "Generative AI & LLMs", tab: "Language",
    desc: "Retrieval, agents and multimodal scoring whose answers can be checked, from a vision-language data-quality pipeline at Samsung R&D to RAG over tables." },
  { cat: "Tools & Systems", name: "Systems & edge AI", tab: "Systems",
    desc: "On-device inference, benchmarking and reviewable coding agents, built to run on the hardware people already own." },
];
/* The order of the projects grid: strongest results first, fields mixed. */
const ORDER = ["cad-inspection", "liver-segmentation", "priorscope", "ship-detection", "edgepilot", "face-attendance", "hearthforge", "query-engine", "neuralflow", "heart-disease", "android-camera-isp", "fashion-genai"];
const thumb = (id, small) => `public/projects/thumbs/${id}${small ? "-640" : ""}.webp`;
const plain = (t) => esc(t).replace(/ — /g, ", ").replace(/ · /g, ", ");
const span = (y) => esc(y.replace(/[–—]/, "to").replace(/(\d)to(\d)/, "$1 to $2"));
const fieldOf = (cat) => FIELDS.find((f) => f.cat === cat);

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
  initTitle();
  initCardLight();
  initFigure();
  initScrollEffects();
  initReveal();
  initCase();
  initCopy();
  initClock();
  $("#year").textContent = new Date().getFullYear();
});

/* ─────────────────────────────────────────────────────────────
   THE FIGURE (points.js): one shape per field
   ───────────────────────────────────────────────────────────── */
const figure = { api: null, shown: true, focus: -1 };
/* The quiet shape behind each of the other sections (numbers as in points.js) and how strongly it shows. */
const BACKDROP = { recognition: [7, 0.95], experience: [6, 0.5], research: [5, 0.85], work: [8, 1], skills: [9, 0.6], resume: [5, 0.75], contact: [5, 0.75] };
function syncFigure() {
  if (figure.api) figure.api.set({ focus: figure.focus, scroll: scrollY / innerHeight, visible: figure.shown && $("#case").hidden && $("#rb").hidden });
}
function initFigure() {
  const box = $("#fig"), btn = $("#motion-btn");
  box.hidden = false;
  try {
    figure.api = startPoints($("#fig-canvas"), { still: reduceMotion });
  } catch (e) {
    console.info("3D figure unavailable, showing the page without it.");
    box.hidden = true;
    return;
  }
  figure.api.theme(document.documentElement.dataset.theme);
  $("#fig-note").hidden = reduceMotion;
  btn.addEventListener("click", () => {
    const off = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(off));
    btn.textContent = off ? "Play" : "Pause";
    figure.api.set({ paused: off });
  });
  syncFigure();
}

/* The name arrives letter by letter; screen readers get it whole. */
const letters = (text, i = 0) => [...text].map((ch) => `<span class="ht-ch" style="--i:${i++}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
function initTitle() {
  let i = 0;
  $$(".ht-line").forEach((line) => {
    line.setAttribute("aria-hidden", "true");
    const text = line.textContent;
    line.innerHTML = letters(text, i);
    i += text.length;
  });
  $$(".sec-title").forEach((h) => { h.innerHTML = `<span class="sr">${esc(h.textContent)}</span><span aria-hidden="true">${letters(h.textContent)}</span>`; });
}

/* Cards lean toward the pointer and a light follows it across them. */
function initCardLight() {
  if (!finePointer || reduceMotion) return;
  $("#cards").addEventListener("pointermove", (e) => {
    const b = e.target.closest(".card-btn");
    if (!b) return;
    const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, k = 560 / r.width;
    b.style.setProperty("--rx", `${((0.5 - y) * 7 * k).toFixed(2)}deg`);
    b.style.setProperty("--ry", `${((x - 0.5) * 7 * k).toFixed(2)}deg`);
    b.style.setProperty("--mx", `${(x * r.width).toFixed(0)}px`);
    b.style.setProperty("--my", `${(y * r.height).toFixed(0)}px`);
  }, { passive: true });
  $("#cards").addEventListener("pointerout", (e) => {
    const b = e.target.closest(".card-btn");
    if (b && !b.contains(e.relatedTarget)) { b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); }
  });
}

function goField(k) {
  const sec = $("#fields");
  const run = sec.offsetHeight - innerHeight;
  scrollTo({ top: sec.offsetTop + run * ((k + 0.5) / FIELDS.length), behavior: reduceMotion ? "auto" : "smooth" });
}

/* ─────────────────────────────────────────────────────────────
   FIELDS STORY
   ───────────────────────────────────────────────────────────── */
function renderFields() {
  $("#fields-index").innerHTML = FIELDS.map((f, k) =>
    `<li style="display:contents"><button type="button" data-cat="${esc(f.cat)}" data-k="${k}">${esc(f.tab)}</button></li>`).join("");
  $("#fields-stage").innerHTML = FIELDS.map((f, k) => {
    const list = PROJECTS.filter((p) => p.category === f.cat);
    return `
      <article class="field" data-cat="${esc(f.cat)}" data-k="${k}" aria-hidden="true">
        <h3 class="field-title">${esc(f.name)}</h3>
        <p class="field-desc">${esc(f.desc)}</p>
        <ul class="field-list">${list.map((p) => `<li><button type="button" data-open="${esc(p.id)}" tabindex="-1"><b>${esc(p.title)}</b><span>${span(p.year)}</span></button></li>`).join("")}</ul>
      </article>`;
  }).join("");
  $$("#fields-index button").forEach((b) => b.addEventListener("click", () => goField(+b.dataset.k)));
  $$("#fields-stage [data-open]").forEach((b) => {
    b.addEventListener("click", () => openCase(b.dataset.open));
    // Pointing at a project sends a wave through the shape.
    b.addEventListener("pointerenter", () => figure.api && figure.api.pulse());
  });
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
  const head = $("#head"), fields = $("#fields"), figEl = $("#fig");
  const railLinks = $$("#rail a"), chapters = $$(".chapter");
  const idxBtns = $$("#fields-index button");
  const roles = $$(".role");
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
    const fTop = fields.offsetTop, run = fields.offsetHeight - vh;
    const p = (y - fTop) / run;
    let k = -1;
    if (p >= -0.02 && p < 1) k = clamp(Math.floor(p * FIELDS.length), 0, FIELDS.length - 1);
    figure.focus = k < 0 && p >= 1 ? FIELDS.length - 1 : k;
    idxBtns.forEach((b, i) => b.style.setProperty("--fp", clamp(p * FIELDS.length - i).toFixed(3)));
    if (k !== active) { active = k; setActiveField(k < 0 ? (p < 0 ? 0 : FIELDS.length - 1) : k); }

    // The figure steps back when the story ends. On phones it also steps aside while the text passes over it.
    const small = innerWidth < 761, [shape, strength] = BACKDROP[chapters[cur].id] || [0, 0.6], quiet = strength * (small ? 0.65 : 1);
    let o = 1 - clamp((y - (fTop + run)) / (vh * 0.5)) * (1 - quiet);
    if (small && y < fTop) o = clamp(Math.abs(y / fTop - 0.5) * 5 - 1);
    // Past the story it becomes a quiet backdrop. The eye returns at the end, where there is room for it.
    if (shape && p >= 1) {
      const end = chapters[cur].id === "contact" && !small;
      figure.focus = end ? -1 : shape;
      o = end ? 1 : quiet;
    }
    figure.shown = o > 0.02;
    figEl.style.opacity = o.toFixed(3);
    figEl.style.visibility = figure.shown ? "visible" : "hidden";
    syncFigure();
    $("#fig-note").classList.toggle("is-off", y > vh * 0.25);

    roles.forEach((el) => el.classList.toggle("is-lit", el.getBoundingClientRect().top < vh * 0.7));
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
  $("#awards").innerHTML = AWARDS.map((a) => `
    <li class="line award reveal">
      <p class="line-side">${esc(a.year)}</p>
      <div class="line-main">
        <h3 class="line-title">${esc(a.title)}</h3>
        <p class="line-sub">${esc(a.event)}${a.place ? `, ${esc(a.place)}` : ""}</p>
      </div>
      <div class="line-text">
        <p>${esc(a.desc)}</p>
        ${a.proof ? `<p class="links">${a.proof.map((x) => `<a class="link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)}</a>`).join("")}</p>` : ""}
      </div>
    </li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   EXPERIENCE TIMELINE (accordion)
   ───────────────────────────────────────────────────────────── */
function renderTimeline() {
  $("#tl-list").innerHTML = EXPERIENCE.map((x, i) => `
    <li class="role reveal${i === 0 ? " is-open" : ""}">
      <button class="role-btn" type="button" aria-expanded="${i === 0}" aria-controls="role-${i}">
        <span class="line-side">${esc(x.when.replace("—", "to"))}</span>
        <span class="line-title">${esc(x.role)}</span>
        <span class="role-org">${plain(x.org)}</span>
        <i class="role-ic" aria-hidden="true"></i>
      </button>
      <div class="role-detail" id="role-${i}"${i === 0 ? "" : " inert"}><div><p class="line-sub">${esc(x.where)}</p><ul>${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div></div>
    </li>`).join("");
  $$(".role-btn").forEach((b) => b.addEventListener("click", () => {
    const li = b.closest(".role"), open = !li.classList.contains("is-open");
    li.classList.toggle("is-open", open);
    b.setAttribute("aria-expanded", String(open));
    $(".role-detail", li).inert = !open;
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
  $("#cards").innerHTML = ORDER.map(byId).map((p) => `
    <li class="card reveal" data-cat="${esc(p.category)}">
      <button class="card-btn" type="button" data-open="${esc(p.id)}">
        <span class="card-media"><img src="${thumb(p.id)}" srcset="${thumb(p.id, true)} 640w, ${thumb(p.id)} 1200w" sizes="(max-width: 760px) 100vw, 640px" width="1200" height="750" loading="lazy" alt="" /></span>
        <span class="card-body">
          <span class="card-meta">${esc(fieldOf(p.category).name)}, ${span(p.year)}</span>
          <span class="card-title">${esc(p.title)}</span>
          <span class="card-desc">${plain(p.description)}</span>
          <span class="card-facts">${p.metrics.map((m) => `<span><b>${esc(m.value)}</b>${esc(m.label)}</span>`).join("")}</span>
        </span>
      </button>
    </li>`).join("");
  // Wide cards open and close the grid so no row is left half empty.
  const layout = () => {
    const on = $$("#cards .card").filter((x) => !x.classList.contains("is-hidden")), n = on.length;
    $$("#cards .card").forEach((x) => x.classList.toggle("is-wide", (x === on[0] && (n % 2 === 1 || n > 4)) || (x === on[n - 1] && n > 4 && n % 2 === 0)));
  };
  layout();
  $$("#work-filters .chip").forEach((c) => c.addEventListener("click", () => {
    $$("#work-filters .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    const f = c.dataset.f;
    const cards = $$("#cards .card");
    const apply = () => {
      cards.forEach((card) => card.classList.toggle("is-hidden", f !== "All" && card.dataset.cat !== f));
      layout();
    };
    // Cards that stay slide to their new places; the rest fade out.
    if (reduceMotion || !document.startViewTransition) return apply();
    cards.forEach((card, i) => { card.classList.add("is-in"); card.style.viewTransitionName = `card-${i}`; });
    const move = (renderCards.last = document.startViewTransition(apply));
    move.ready.catch(() => {});
    move.finished.catch(() => {}).then(() => { if (renderCards.last === move) cards.forEach((card) => (card.style.viewTransitionName = "")); });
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
    const short = p.title.includes(":") ? p.title.split(":")[0] : "";
    const rest = esc(short ? p.title.slice(short.length + 1).trim() : p.title);
    const title = p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${rest}</a>` : rest;
    const links = [
      p.url ? `<a class="link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${hostOf(p.url)}</a>` : "",
      p.doi && !/doi\.org/.test(p.url || "") ? `<a class="link" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener noreferrer">DOI</a>` : "",
      `<button class="link" type="button" data-cite="${i}">Copy citation</button>`,
    ].join("");
    return `
      <li class="line paper reveal" data-first="${isFirstAuthor(p)}" data-ieee="${isIEEE(p)}">
        <p class="line-side">${esc(p.year)}</p>
        <div class="line-main">
          ${short ? `<p class="paper-name">${esc(short)}</p>` : ""}
          <h3 class="paper-title">${title}</h3>
        </div>
        <div class="line-text">
          <p>${esc(p.venue)}${p.publisher ? `, ${esc(p.publisher)}` : ""}${p.where ? `. ${plain(p.where)}` : ""}</p>
          <p class="paper-authors">${authors}${isFirstAuthor(p) ? ". First author." : ""}</p>
          <p class="links">${links}</p>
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
      <h3>${esc(g.category)}</h3>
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
        ${roles.map((x) => `<li><button type="button" style="--i:${k++}" data-role="${EXPERIENCE.indexOf(x)}"><b>${esc(x.role)}</b><span>${esc(x.org.split(/ [·—] /)[0])}</span></button></li>`).join("")}
      </ul>`;
    $$("[data-open]", usage).forEach((b) => b.addEventListener("click", () => openCase(b.dataset.open)));
    $$("[data-role]", usage).forEach((b) => b.addEventListener("click", () => {
      const role = $$(".role")[+b.dataset.role];
      if (!role.classList.contains("is-open")) $(".role-btn", role).click();
      role.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }));
    if (innerWidth <= 1100) usage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }));
}
function renderCerts() {
  $("#certs").innerHTML = CERTS.map((c) => `<li class="cert reveal"><p class="cert-title">${esc(c.title)}</p><p class="line-sub">${esc(c.issuer)}, ${esc(c.year)}</p></li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   REVEAL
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
  const imgs = (p.images || []).filter((x) => !/\/cover\.png$/.test(x)); // covers are decoration, not results
  if (!imgs.length) imgs.push(thumb(p.id));
  cs.images = feat ? [feat.image, ...imgs.filter((x) => x !== feat.image)] : imgs;
  const pos = PROJECTS.indexOf(p);
  $("#case-count").textContent = `Project ${pos + 1} of ${PROJECTS.length}`;
  const panel = $("#case-panel");
  panel.dataset.cat = p.category;
  const body = $("#case-body");
  body.innerHTML = `
    <p class="case-meta"><span class="card-field">${esc(f.name)}</span><span>${esc(p.status)}</span><span>${span(p.year)}</span></p>
    <h2 class="case-title" id="case-title">${esc(p.title)}</h2>
    <p class="case-summary">${plain(p.description)}</p>
    ${p.github ? `<div class="case-actions"><a class="btn btn-solid" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-github" /></svg><span>View source on GitHub</span></a></div>` : ""}
    <dl class="case-metrics">${p.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("")}</dl>
    ${cs.images.length ? `<button class="case-cover" type="button" data-lb="0" aria-label="View image full screen"><img src="${esc(cs.images[0])}" alt="${esc(p.title)}" /></button>` : ""}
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
  syncFigure();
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
  const done = () => { root.hidden = true; root.classList.remove("is-closing"); syncFigure(); };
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
    meta.content = dark ? "#08090B" : "#F4F5F2";
    if (figure.api) figure.api.theme(root.dataset.theme);
  };
  sync();
  btn.addEventListener("click", () => {
    const swap = () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("mode", root.dataset.theme); } catch (e) { /* private mode */ }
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
