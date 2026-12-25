/* ============================================================
   Résumé builder.
   One content model per profile (from data.js), four writers:
   PDF (hand-written, standard Times fonts, real text), Word .docx
   (hand-zipped OOXML), plain text and JSON Resume. Every writer
   keeps a single column, standard headings and no images or
   tables, so applicant tracking systems can parse the result.
   ============================================================ */

const RESUME_ORDER = ["Summary", "Education", "Work Experience", "Publications", "Projects", "Technical Skills", "Certifications", "Achievements"];
const ME = "T. Jain";

/* ── Content model ───────────────────────────────────────── */
function abbrevAuthors(str) {
  const names = str.split(/,\s*/).map((n) => {
    const parts = n.trim().split(/\s+/);
    const last = parts.pop();
    const ini = parts.map((p) => (p.endsWith(".") ? p : p[0] + ".")).join(" ");
    return (ini ? ini + " " : "") + last;
  });
  return names.length > 1 ? names.slice(0, -1).join(", ") + ", and " + names[names.length - 1] : names[0];
}
const plainDash = (s) => String(s).replace(/\s*[—–]\s*/g, " - ");
const shortUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function buildResume(profileId) {
  const P = RESUME_PROFILES.find((p) => p.id === profileId) || RESUME_PROFILES[0];
  const S = {};

  S["Summary"] = [{ k: "para", runs: [{ t: P.summary }] }];

  S["Education"] = EDUCATION.map((e) => ({
    k: "entry",
    left: [{ t: e.school, b: 1 }], right: e.when,
    sub: [{ t: e.degree, i: 1 }, { t: `  (${e.gpa})` }], subRight: e.where,
  }));

  S["Work Experience"] = P.experience.map((id) => {
    const x = EXPERIENCE.find((e) => e.id === id);
    return {
      k: "entry",
      left: [{ t: x.company, b: 1 }, { t: "  |  " }, { t: x.title || x.role, b: 1, i: 1 }],
      right: plainDash(x.when),
      bullets: x.bullets.map((b) => [{ t: b }]),
    };
  });

  let pubs = [...PUBLICATIONS];
  if (P.pubFirst) pubs.sort((a, b) => P.pubFirst.test(b.title) - P.pubFirst.test(a.title));
  S["Publications"] = pubs.map((p) => {
    const authors = abbrevAuthors(p.authors).split(ME);
    const runs = [];
    authors.forEach((part, i) => { if (part) runs.push({ t: part }); if (i < authors.length - 1) runs.push({ t: ME, b: 1 }); });
    const city = p.where ? p.where.split(" · ")[0] : "";
    const tail = [city, p.publisher].filter(Boolean).join(", ");
    runs.push({ t: ", \u201C" }, { t: p.title, url: p.url }, { t: ",\u201D " }, { t: p.venue, i: 1 });
    runs.push({ t: (tail ? ", " + tail : "") + "." + (p.doi ? ` DOI: ${p.doi}.` : "") });
    return { k: "bullet", runs, right: p.year };
  });

  S["Projects"] = P.projects.map((id) => {
    const p = PROJECTS.find((x) => x.id === id), r = RESUME_PROJECTS[id];
    const left = [{ t: p.title, b: 1 }, { t: "  |  " + r.stack, b: 1 }];
    if (p.github) left.push({ t: "  |  " }, { t: "GitHub", url: p.github, u: 1 });
    return { k: "entry", left, right: plainDash(p.year), bullets: r.bullets.map((b) => [{ t: b }]) };
  });

  S["Technical Skills"] = P.skills.map(([label, list]) => ({ k: "bullet", runs: [{ t: label, b: 1 }, { t: ": " + list }] }));
  S["Certifications"] = CERTS.map((c) => ({ k: "bullet", runs: [{ t: `${c.title}: ${c.issuer}` }], right: c.year }));
  S["Achievements"] = ACHIEVEMENTS.map((a) => ({ k: "bullet", runs: [{ t: a }] }));

  const links = PROFILE.links.map((l) => ({ t: shortUrl(l.url), url: l.url }));
  return {
    profile: P,
    name: PROFILE.name,
    title: P.title || P.label,
    contact: [
      [{ t: PROFILE.location }, { t: PROFILE.phone }, { t: PROFILE.email, url: "mailto:" + PROFILE.email }],
      links,
    ],
    sections: (P.order || RESUME_ORDER).map((title) => ({ title, blocks: S[title] })).filter((s) => s.blocks && s.blocks.length),
  };
}

const runsText = (runs) => runs.map((r) => r.t).join("");
const fileBase = (doc) => `${doc.name.replace(/\s+/g, "_")}_${doc.title.replace(/[^A-Za-z0-9]+/g, "_").replace(/_+$/, "")}_Resume`;

/* ── HTML (preview) ──────────────────────────────────────── */
function resumeHTML(doc) {
  const run = (r) => {
    let h = esc(r.t);
    if (r.b) h = `<b>${h}</b>`;
    if (r.i) h = `<i>${h}</i>`;
    if (r.u) h = `<u>${h}</u>`;
    if (r.url) h = `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${h}</a>`;
    return h;
  };
  const runs = (rs) => rs.map(run).join("");
  const join = (rs) => rs.map(run).join(" | ");
  const block = (b) => {
    if (b.k === "para") return `<p class="rv-para">${runs(b.runs)}</p>`;
    if (b.k === "bullet") return `<p class="rv-bullet${b.right ? " has-right" : ""}"><span>${runs(b.runs)}</span>${b.right ? `<b class="rv-right">${esc(b.right)}</b>` : ""}</p>`;
    return `<div class="rv-entry">
      <p class="rv-line"><span>${runs(b.left)}</span><b class="rv-right">${esc(b.right || "")}</b></p>
      ${b.sub ? `<p class="rv-line rv-sub"><span>${runs(b.sub)}</span><i class="rv-right">${esc(b.subRight || "")}</i></p>` : ""}
      ${(b.bullets || []).map((x) => `<p class="rv-bullet"><span>${runs(x)}</span></p>`).join("")}
    </div>`;
  };
  return `
    <header class="rv-head">
      <h3 class="rv-name">${esc(doc.name.toUpperCase())}</h3>
      <p class="rv-title">${esc(doc.title)}</p>
      ${doc.contact.map((line) => `<p class="rv-contact">${join(line)}</p>`).join("")}
    </header>
    ${doc.sections.map((s) => `<section class="rv-sec"><h4>${esc(s.title)}</h4>${s.blocks.map(block).join("")}</section>`).join("")}`;
}

/* ── Plain text ──────────────────────────────────────────── */
function resumeTXT(doc) {
  const out = [doc.name.toUpperCase(), doc.title, ...doc.contact.map((l) => l.map((r) => r.t).join(" | ")), ""];
  doc.sections.forEach((s) => {
    out.push(s.title.toUpperCase());
    s.blocks.forEach((b) => {
      if (b.k === "para") out.push(runsText(b.runs));
      else if (b.k === "bullet") out.push(`- ${runsText(b.runs)}${b.right ? ` (${b.right})` : ""}`);
      else {
        out.push(`${runsText(b.left)} | ${b.right}`);
        if (b.sub) out.push(`${runsText(b.sub)} | ${b.subRight}`);
        (b.bullets || []).forEach((x) => out.push(`- ${runsText(x)}`));
      }
    });
    out.push("");
  });
  return out.join("\r\n");
}

/* ── JSON Resume (jsonresume.org schema) ─────────────────── */
function resumeJSON(doc) {
  const P = doc.profile;
  const iso = (s) => {
    const m = String(s).match(/([A-Z][a-z]{2})\w*\s+(\d{4})/);
    if (!m) return (String(s).match(/\d{4}/) || [""])[0];
    const mm = "JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(m[1]) / 3 + 1;
    return `${m[2]}-${String(mm).padStart(2, "0")}`;
  };
  const range = (s) => { const [a, b] = plainDash(s).split(" - "); return { startDate: iso(a), endDate: b ? iso(b) : undefined }; };
  return JSON.stringify({
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: PROFILE.name, label: doc.title, email: PROFILE.email, phone: PROFILE.phone,
      url: PROFILE.links.find((l) => l.label === "Portfolio").url, summary: P.summary,
      location: { city: PROFILE.location.split(",")[0], region: PROFILE.location.split(", ")[1], countryCode: "IN" },
      profiles: PROFILE.links.filter((l) => l.label !== "Portfolio").map((l) => ({ network: l.label, url: l.url, username: shortUrl(l.url).split("/").pop() })),
    },
    work: P.experience.map((id) => { const x = EXPERIENCE.find((e) => e.id === id); return { name: x.company, position: x.title || x.role, location: x.where, ...range(x.when), highlights: x.bullets }; }),
    education: EDUCATION.map((e) => ({ institution: e.school, studyType: e.degree.split(",")[0], area: e.degree.split(", ")[1], score: e.gpa.replace("GPA: ", ""), ...range(e.when) })),
    publications: PUBLICATIONS.map((p) => ({ name: p.title, publisher: p.venue, releaseDate: p.year, url: p.url, summary: `${p.authors}. ${p.publisher || ""}${p.doi ? `. DOI: ${p.doi}` : ""}` })),
    projects: P.projects.map((id) => { const p = PROJECTS.find((x) => x.id === id); return { name: p.title, description: p.description, highlights: RESUME_PROJECTS[id].bullets, keywords: [...new Set([...p.techStack, ...p.tags])], url: p.github, ...range(p.year.replace("–", " - ")) }; }),
    skills: P.skills.map(([name, list]) => ({ name, keywords: list.split(/,\s*(?![^()]*\))/) })),
    certificates: CERTS.map((c) => ({ name: c.title, issuer: c.issuer, date: (c.year.match(/\d{4}/) || [""])[0] })),
    awards: ACHIEVEMENTS.map((a) => ({ title: a.replace(/\s*\(\d{4}\)\.?$/, ""), date: (a.match(/\d{4}/) || [""])[0] })),
  }, null, 2);
}

/* ── PDF ─────────────────────────────────────────────────── */
const PDF = { W: 595.28, H: 841.89, ML: 40, MR: 40, MT: 34, MB: 36, body: 9.8 };
const measureCtx = document.createElement("canvas").getContext("2d");
function textW(t, b, i, size) {
  measureCtx.font = `${i ? "italic " : ""}${b ? "bold " : ""}${size}px "Times New Roman", Times, "Liberation Serif", serif`;
  return measureCtx.measureText(t).width;
}
const WIN = { "\u20AC": 128, "\u201A": 130, "\u201E": 132, "\u2026": 133, "\u2018": 145, "\u2019": 146, "\u201C": 147, "\u201D": 148, "\u2022": 149, "\u2013": 150, "\u2014": 151, "\u2122": 153 };
function pdfStr(s) {
  let o = "(";
  for (const ch of String(s).replace(/\u2212/g, "-").replace(/\u2192/g, "->").replace(/\u2248/g, "~")) {
    let c = ch.codePointAt(0);
    if (WIN[ch]) c = WIN[ch];
    else if (c > 255) c = 63;
    if (c === 40 || c === 41 || c === 92) o += "\\" + ch;
    else if (c < 32 || c > 126) o += "\\" + c.toString(8).padStart(3, "0");
    else o += ch;
  }
  return o + ")";
}
const fontKey = (r) => (r.b && r.i ? "F4" : r.b ? "F2" : r.i ? "F3" : "F1");

/* Greedy line breaking over styled runs. Returns lines of measured pieces. */
function wrapRuns(runs, size, firstW, restW) {
  const tokens = [];
  runs.forEach((r) => String(r.t).split(/(\s+)/).forEach((t) => t && tokens.push({ ...r, t })));
  const lines = [[]];
  let w = 0, max = firstW;
  tokens.forEach((tok) => {
    const tw = textW(tok.t, tok.b, tok.i, size);
    const space = /^\s+$/.test(tok.t);
    if (!space && w + tw > max && w > 0) {
      const line = lines[lines.length - 1];
      while (line.length && /^\s+$/.test(line[line.length - 1].t)) line.pop();
      lines.push([]); w = 0; max = restW;
    }
    if (space && w === 0) return;
    lines[lines.length - 1].push({ ...tok, w: tw });
    w += tw;
  });
  return lines.map((line) => {
    const merged = [];
    line.forEach((p) => {
      const last = merged[merged.length - 1];
      if (last && last.b === p.b && last.i === p.i && last.url === p.url && last.u === p.u) { last.t += p.t; last.w += p.w; }
      else merged.push({ ...p });
    });
    return merged;
  });
}

function resumePDF(doc) {
  const { W, H, ML, MR, MT, MB, body } = PDF;
  const CW = W - ML - MR, LH = body * 1.24;
  const pages = [];
  let ops, annots, y;
  const newPage = () => { ops = []; annots = []; pages.push({ ops, annots }); y = H - MT; };
  const ensure = (h) => { if (y - h < MB) newPage(); };
  const put = (x, base, pieces, size) => {
    let cx = x;
    pieces.forEach((p) => {
      ops.push(`BT /${fontKey(p)} ${size} Tf ${cx.toFixed(2)} ${base.toFixed(2)} Td ${pdfStr(p.t)} Tj ET`);
      if (p.u) ops.push(`0.6 w ${cx.toFixed(2)} ${(base - 1.4).toFixed(2)} m ${(cx + p.w).toFixed(2)} ${(base - 1.4).toFixed(2)} l S`);
      if (p.url) annots.push(`<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${cx.toFixed(2)} ${(base - 2).toFixed(2)} ${(cx + p.w).toFixed(2)} ${(base + size * 0.8).toFixed(2)}] /A << /S /URI /URI ${pdfStr(p.url)} >> >>`);
      cx += p.w;
    });
  };
  const right = (text, base, size, b, i) => {
    const w = textW(text, b, i, size);
    put(W - MR - w, base, [{ t: text, b, i, w }], size);
    return w;
  };
  const centered = (runs, size, sep) => {
    const pieces = [];
    runs.forEach((r, k) => { if (k) pieces.push({ t: sep }); pieces.push(r); });
    const lines = wrapRuns(pieces, size, CW, CW);
    lines.forEach((line) => {
      const w = line.reduce((a, p) => a + p.w, 0);
      y -= size * 1.3;
      put(ML + (CW - w) / 2, y, line, size);
    });
  };
  const flow = (runs, x, size, firstW, restW, rightText) => {
    const lines = wrapRuns(runs, size, firstW, restW);
    lines.forEach((line, n) => {
      ensure(LH);
      y -= LH;
      put(x, y, line, size);
      if (n === 0 && rightText) right(rightText, y, size, true, false);
    });
  };

  newPage();
  // Header
  const nameSize = 23;
  y -= nameSize;
  const nw = textW(doc.name.toUpperCase(), false, false, nameSize);
  put(ML + (CW - nw) / 2, y, [{ t: doc.name.toUpperCase(), w: nw }], nameSize);
  y -= 3;
  const tw = textW(doc.title, false, true, 11);
  y -= 13;
  put(ML + (CW - tw) / 2, y, [{ t: doc.title, i: 1, w: tw }], 11);
  y -= 1;
  doc.contact.forEach((line) => centered(line, 9.3, "  |  "));
  y -= 2;

  doc.sections.forEach((sec) => {
    ensure(46);
    y -= 18;
    put(ML, y, [{ t: sec.title, b: 1, w: 0 }], 10.8);
    ops.push(`0.55 G 0.6 w ${ML} ${(y - 3.2).toFixed(2)} m ${W - MR} ${(y - 3.2).toFixed(2)} l S 0 G`);
    y -= 4;
    sec.blocks.forEach((b) => {
      if (b.k === "para") { flow(b.runs, ML, body, CW, CW); return; }
      if (b.k === "bullet") {
        const rw = b.right ? textW(b.right, true, false, body) + 12 : 0;
        ensure(LH);
        const before = y;
        flow(b.runs, ML + 11, body, CW - 11 - rw, CW - 11, b.right);
        put(ML + 2, before - LH, [{ t: "\u2022", w: 0 }], body);
        return;
      }
      // entry
      ensure(LH * 3);
      y -= 3;
      const rw = textW(b.right || "", true, false, body) + 14;
      flow(b.left, ML, body + 0.4, CW - rw, CW, b.right);
      if (b.sub) flow(b.sub, ML, body, CW - textW(b.subRight || "", false, true, body) - 14, CW, null), right(b.subRight || "", y, body, false, true);
      (b.bullets || []).forEach((x) => {
        ensure(LH);
        const before = y;
        flow(x, ML + 11, body, CW - 11, CW - 11);
        put(ML + 2, before - LH, [{ t: "\u2022", w: 0 }], body);
      });
    });
  });

  // Serialise
  const objs = [];
  const add = (s) => { objs.push(s); return objs.length; };
  const catalog = add(null), pagesId = add(null);
  const fonts = ["Times-Roman", "Times-Bold", "Times-Italic", "Times-BoldItalic"].map((f) => add(`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`));
  const kids = pages.map((pg) => {
    const stream = pg.ops.join("\n");
    const content = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    return add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${fonts[0]} 0 R /F2 ${fonts[1]} 0 R /F3 ${fonts[2]} 0 R /F4 ${fonts[3]} 0 R >> >> /Contents ${content} 0 R${pg.annots.length ? ` /Annots [${pg.annots.join(" ")}]` : ""} >>`);
  });
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(" ")}] /Count ${kids.length} >>`;
  const info = add(`<< /Title ${pdfStr(`${doc.name} - ${doc.title} - Resume`)} /Author ${pdfStr(doc.name)} /Subject ${pdfStr(doc.title)} /Creator (tanish1403.github.io) >>`);
  let out = "%PDF-1.4\n";
  const offsets = [];
  objs.forEach((o, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return { blob: new Blob([out], { type: "application/pdf" }), pages: pages.length };
}

/* ── Word .docx ──────────────────────────────────────────── */
const xmlEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function resumeDOCX(doc) {
  const rels = [];
  const relId = (url) => { let i = rels.indexOf(url); if (i < 0) { rels.push(url); i = rels.length - 1; } return `rL${i + 1}`; };
  const TAB = 10466; // A4 width minus 0.5in margins, in twips
  const rPr = (r, size) => `<w:rPr>${r.b ? "<w:b/>" : ""}${r.i ? "<w:i/>" : ""}${r.u ? '<w:u w:val="single"/>' : ""}${size ? `<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>` : ""}</w:rPr>`;
  const run = (r, size) => {
    const x = `<w:r>${rPr(r, size)}<w:t xml:space="preserve">${xmlEsc(r.t)}</w:t></w:r>`;
    return r.url ? `<w:hyperlink r:id="${relId(r.url)}">${x}</w:hyperlink>` : x;
  };
  const runs = (rs, size) => rs.map((r) => run(r, size)).join("");
  const tabRun = "<w:r><w:tab/></w:r>";
  const para = (inner, { center, tabs, ind, before = 0, after = 0, style } = {}) =>
    `<w:p><w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ""}${tabs ? `<w:tabs>${tabs}</w:tabs>` : ""}<w:spacing w:before="${before}" w:after="${after}"/>${ind || ""}${center ? '<w:jc w:val="center"/>' : ""}</w:pPr>${inner}</w:p>`;
  const rightTab = `<w:tab w:val="right" w:pos="${TAB}"/>`;
  const bulletInd = '<w:ind w:left="300" w:hanging="200"/>';
  const bullet = (rs, rightText) => para(`<w:r><w:t xml:space="preserve">\u2022</w:t></w:r>${tabRun}${runs(rs)}${rightText ? tabRun + run({ t: rightText, b: 1 }) : ""}`,
    { tabs: `<w:tab w:val="left" w:pos="300"/>${rightText ? rightTab : ""}`, ind: bulletInd });

  const body = [];
  body.push(para(run({ t: doc.name.toUpperCase() }, 46), { center: true }));
  body.push(para(run({ t: doc.title, i: 1 }, 22), { center: true, after: 20 }));
  doc.contact.forEach((line) => body.push(para(line.map((r) => run(r, 19)).join(run({ t: "  |  " }, 19)), { center: true })));
  doc.sections.forEach((s) => {
    body.push(para(run({ t: s.title }), { style: "Heading1" }));
    s.blocks.forEach((b) => {
      if (b.k === "para") body.push(para(runs(b.runs)));
      else if (b.k === "bullet") body.push(bullet(b.runs, b.right));
      else {
        body.push(para(runs(b.left) + tabRun + run({ t: b.right || "", b: 1 }), { tabs: rightTab, before: 60 }));
        if (b.sub) body.push(para(runs(b.sub) + tabRun + run({ t: b.subRight || "", i: 1 }), { tabs: rightTab }));
        (b.bullets || []).forEach((x) => body.push(bullet(x)));
      }
    });
  });

  const W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const document = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document ${W_NS}><w:body>${body.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="680" w:right="720" w:bottom="680" w:left="720" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles ${W_NS}>
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="en-IN"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="245" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="8C8C8C"/></w:pBdr><w:spacing w:before="200" w:after="60"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:rPr><w:u w:val="single"/></w:rPr></w:style>
</w:styles>`;
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${rels.map((u, i) => `<Relationship Id="rL${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${xmlEsc(u)}" TargetMode="External"/>`).join("")}</Relationships>`;
  const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`,
    "docProps/core.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xmlEsc(`${doc.name} - ${doc.title} - Resume`)}</dc:title><dc:creator>${xmlEsc(doc.name)}</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created></cp:coreProperties>`,
    "word/document.xml": document,
    "word/styles.xml": styles,
    "word/_rels/document.xml.rels": docRels,
  };
  return new Blob([zipStore(files)], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

/* Minimal ZIP writer (stored, no compression). */
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (u8) => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files) {
  const enc = new TextEncoder(), parts = [], central = [];
  let offset = 0;
  const d = new Date();
  const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  Object.entries(files).forEach(([name, text]) => {
    const data = enc.encode(text), nm = enc.encode(name), crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, dosTime, 2], [12, dosDate, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, nm.length, 2], [28, 0, 2]]
      .forEach(([o, v, n]) => (n === 4 ? local.setUint32(o, v, true) : local.setUint16(o, v, true)));
    const cen = new DataView(new ArrayBuffer(46));
    [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, dosTime, 2], [14, dosDate, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, nm.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, offset, 4]]
      .forEach(([o, v, n]) => (n === 4 ? cen.setUint32(o, v, true) : cen.setUint16(o, v, true)));
    parts.push(new Uint8Array(local.buffer), nm, data);
    central.push(new Uint8Array(cen.buffer), nm);
    offset += 30 + nm.length + data.length;
  });
  const cenSize = central.reduce((a, p) => a + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  const n = Object.keys(files).length;
  [[0, 0x06054b50, 4], [4, 0, 2], [6, 0, 2], [8, n, 2], [10, n, 2], [12, cenSize, 4], [16, offset, 4], [20, 0, 2]]
    .forEach(([o, v, k]) => (k === 4 ? end.setUint32(o, v, true) : end.setUint16(o, v, true)));
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((a, p) => a + p.length, 0));
  let p = 0; all.forEach((a) => { out.set(a, p); p += a.length; });
  return out;
}

/* ── Download ────────────────────────────────────────────── */
const FORMATS = [
  { id: "pdf", label: "PDF", ext: "pdf", note: "Best for most job portals and email." },
  { id: "docx", label: "Word", ext: "docx", note: "For portals and recruiters that ask for .docx." },
  { id: "txt", label: "Plain text", ext: "txt", note: "Paste straight into application forms." },
  { id: "json", label: "JSON Resume", ext: "json", note: "Structured data in the open JSON Resume format." },
];
function downloadResume(profileId, format) {
  const doc = buildResume(profileId);
  let blob;
  if (format === "pdf") blob = resumePDF(doc).blob;
  else if (format === "docx") blob = resumeDOCX(doc);
  else if (format === "json") blob = new Blob([resumeJSON(doc)], { type: "application/json" });
  else blob = new Blob(["\uFEFF" + resumeTXT(doc)], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${fileBase(doc)}.${FORMATS.find((f) => f.id === format).ext}`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  if (typeof toast === "function") toast(`${doc.title} résumé downloaded`);
}

/* ── UI: résumé section cards + builder dialog ───────────── */
const rb = { profile: RESUME_PROFILES[0].id, format: "pdf", lastFocus: null };

function initResume() {
  // Section cards
  const grid = $("#resume-cards");
  if (grid) {
    grid.innerHTML = RESUME_PROFILES.map((p) => `
      <li class="rcard reveal${p.complete ? " rcard-all" : ""}">
        <p class="rcard-label">${esc(p.label)}</p>
        <p class="rcard-fit">${esc(p.fit)}</p>
        <div class="rcard-actions">
          <button class="btn btn-solid" type="button" data-rq="${esc(p.id)}"><svg class="icon"><use href="#i-download" /></svg><span>PDF</span></button>
          <button class="btn btn-line" type="button" data-rp="${esc(p.id)}"><span>Preview &amp; formats</span></button>
        </div>
      </li>`).join("");
    $$("[data-rq]", grid).forEach((b) => b.addEventListener("click", () => downloadResume(b.dataset.rq, "pdf")));
    $$("[data-rp]", grid).forEach((b) => b.addEventListener("click", () => openResume(b.dataset.rp)));
  }
  $$("[data-rb-open]").forEach((b) => b.addEventListener("click", () => openResume()));

  // Dialog
  $("#rb-profiles").innerHTML = RESUME_PROFILES.map((p) => `
    <button class="rb-opt" type="button" role="radio" aria-checked="false" data-p="${esc(p.id)}"><b>${esc(p.label)}</b><span>${esc(p.fit)}</span></button>`).join("");
  $("#rb-formats").innerHTML = FORMATS.map((f) => `<button class="rb-fmt" type="button" role="radio" aria-checked="false" data-f="${esc(f.id)}">${esc(f.label)}</button>`).join("");
  $$("#rb-profiles .rb-opt").forEach((b) => b.addEventListener("click", () => { rb.profile = b.dataset.p; syncResume(); }));
  $$("#rb-formats .rb-fmt").forEach((b) => b.addEventListener("click", () => { rb.format = b.dataset.f; syncResume(); }));
  radioKeys($("#rb-profiles"), ".rb-opt");
  radioKeys($("#rb-formats"), ".rb-fmt");
  $("#rb-download").addEventListener("click", () => downloadResume(rb.profile, rb.format));
  $$("[data-rb-close]").forEach((b) => b.addEventListener("click", closeResume));
  document.addEventListener("keydown", (e) => {
    if ($("#rb").hidden) return;
    if (e.key === "Escape") closeResume();
    if (e.key === "Tab") trapFocus(e, $("#rb-panel"));
  });
  addEventListener("resize", fitPaper);
}

function radioKeys(group, sel) {
  group.addEventListener("keydown", (e) => {
    const opts = $$(sel, group), i = opts.indexOf(document.activeElement);
    if (i < 0) return;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = opts[(i + step + opts.length) % opts.length];
    next.focus(); next.click();
  });
}

function syncResume() {
  $$("#rb-profiles .rb-opt").forEach((b) => { const on = b.dataset.p === rb.profile; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
  $$("#rb-formats .rb-fmt").forEach((b) => { const on = b.dataset.f === rb.format; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
  const doc = buildResume(rb.profile), f = FORMATS.find((x) => x.id === rb.format);
  $("#rb-paper").innerHTML = resumeHTML(doc);
  $("#rb-dl-label").textContent = `Download ${f.label}`;
  $("#rb-note").textContent = `${f.note} File: ${fileBase(doc)}.${f.ext}`;
  $("#rb-preview-label").textContent = `Preview: ${doc.title}`;
  fitPaper();
}

function fitPaper() {
  const box = $("#rb-preview"), paper = $("#rb-paper");
  if (!box || $("#rb").hidden) return;
  const s = Math.min(1, (box.clientWidth - 32) / 794);
  paper.style.transform = `scale(${s})`;
  $("#rb-paper-wrap").style.height = `${paper.offsetHeight * s}px`;
  $("#rb-paper-wrap").style.width = `${794 * s}px`;
}

function openResume(profileId) {
  if (profileId) rb.profile = profileId;
  rb.lastFocus = document.activeElement;
  const root = $("#rb");
  root.hidden = false;
  syncFigure();
  root.classList.remove("is-closing");
  document.documentElement.style.overflow = "hidden";
  syncResume();
  $(`#rb-profiles [data-p="${rb.profile}"]`).focus();
}
function closeResume() {
  const root = $("#rb");
  const done = () => { root.hidden = true; root.classList.remove("is-closing"); syncFigure(); };
  document.documentElement.style.overflow = "";
  if (reduceMotion) done(); else { root.classList.add("is-closing"); setTimeout(done, 300); }
  if (rb.lastFocus) rb.lastFocus.focus({ preventScroll: true });
}
