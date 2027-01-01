(() => {
"use strict"; // also keeps functions declared inside { } blocks from replacing outer ones of the same name
/* Fill in an address to switch an entry button on; an empty one shows "soon". */
const LINKS = { paper: "", arxiv: "", code: "", video: "" };
const V = window.VUA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg", IMG = "static/img/";
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.append(e); return e; };
const h = (t, c, x, p) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (p) p.append(e); return e; };
const wait = ms => new Promise(r => setTimeout(r, still ? Math.min(ms, 60) : ms));

/* ---------------------------------------------------------------- robots with live eyes */
const faces = [];                                       // {root, g, kind, k}
function eyes(g, boxes, square) {
  for (const [x, y, w, hh] of boxes) {
    el("rect", { class: "eye", x, y, width: w, height: hh, rx: square ? w * .1 : w / 2 }, g);
    const c = x + w / 2, m = y + hh / 2, r = w * .8;
    el("path", { class: "smile", d: `M${c - r} ${m + r * .45}Q${c} ${m - r * 1.05} ${c + r} ${m + r * .45}`, "stroke-width": w * .42 }, g);
  }
}
function bot(host) {
  const k = host.dataset.bot, b = V.bots[k], s = el("svg", { viewBox: `0 0 ${b.w} ${b.h}`, "aria-hidden": "true" });
  el("image", { href: `${IMG}${k}_drive.webp`, width: b.w, height: b.h }, s);
  const g = el("g", {}, s);
  eyes(g, b.eyes, k === "claude");
  host.replaceChildren(s);
  faces.push({ root: s, g, reach: b.w * .035, host });
  return g;
}
$$(".bot").forEach(bot);
const heroG = {};
for (const k of ["gemini", "claude", "codex"]) {
  const g = heroG[k] = el("g", {}, $("#hero-eyes"));
  eyes(g, V.hero.eyes[k], k === "claude");
  faces.push({ root: g, g, reach: k === "gemini" ? 7 : 11 });
}
let px = innerWidth * .4, py = innerHeight * .7, tick = 0;
function look() {
  tick = 0;
  for (const f of faces) {
    const r = f.root.getBoundingClientRect();
    if (!r.width || r.bottom < -50 || r.top > innerHeight + 50) continue;
    const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .35), d = Math.hypot(dx, dy) || 1, m = f.reach * Math.min(1, d / 160);
    f.g.setAttribute("transform", `translate(${(dx / d * m).toFixed(1)} ${(dy / d * m * .7).toFixed(1)})`);
  }
}
addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; if (!tick) tick = requestAnimationFrame(look); }, { passive: true });
if (!still) (function blink() {
  const f = faces[Math.random() * faces.length | 0];
  f.g.classList.add("blink"); setTimeout(() => f.g.classList.remove("blink"), 130);
  setTimeout(blink, 500 + Math.random() * 900);
})();
const mood = (g, m) => { g.classList.remove("happy", "oops"); if (m) g.classList.add(m); };

$$("[data-link]").forEach(a => { const u = LINKS[a.dataset.link]; if (u) a.href = u; else { a.setAttribute("aria-disabled", "true"); a.setAttribute("role", "link"); h("small", "", "soon", a); } });

/* tap a robot in the car */
const fin = k => V.race.find(r => r.name === k).pdms[1].toFixed(1);
const LINES = {
  codex: ["I'm at the wheel. GPT-6.3 Astra, " + fin("GPT-6.3 Astra") + " PDMS.", "First away when the light turns green."],
  claude: ["Claude Opus 5.6, " + fin("Claude Opus 5.6") + " PDMS. Seat belt on.", "No rush. I like an easy pace."],
  gemini: ["Gemini 4 Neon, " + fin("Gemini 4 Neon") + " PDMS. Yes, in the back.", "Open road? Let me drive."] };
const SPOT = { codex: [928, 238, 104, 88], claude: [590, 255, 108, 74], gemini: [757, 255, 60, 66] }, turn = {};
for (const k in SPOT) {
  const [cx, cy, rx, ry] = SPOT[k];
  const e = el("ellipse", { class: "hot", cx, cy, rx, ry, tabindex: 0, role: "button", "aria-label": { codex: "GPT-6.3 Astra", claude: "Claude Opus 5.6", gemini: "Gemini 4 Neon" }[k] }, $("#hero-hot"));
  const talk = () => {
    const i = turn[k] = ((turn[k] ?? -1) + 1) % 2, s = $("#say");
    s.textContent = LINES[k][i]; s.style.setProperty("--sx", cx / 15.36 + "%"); s.style.setProperty("--sy", (k === "codex" ? 13 : k === "claude" ? 17 : 17) + "%");
    mood(heroG[k], "happy"); setTimeout(() => mood(heroG[k]), 1600);
  };
  e.addEventListener("click", talk);
  e.addEventListener("keydown", q => { if (q.key === "Enter" || q.key === " ") { q.preventDefault(); talk(); } });
}

/* ---------------------------------------------------------------- the plan runs down the page, a small car follows the scroll */
const trail = $("#trail"), rib = $("#ribbon"), mini = $("#minicar"), probe = el("path");
let table = [], first = 0;
function route() {
  const W = document.documentElement.clientWidth, top = scrollY, car = $("#car").getBoundingClientRect(), s = car.width / 1536;
  const P = (x, y) => [car.left + x * s, car.top + top + y * s];
  const box = q => { const r = $(q).getBoundingClientRect(); return [r.top + top, r.bottom + top]; };
  const wide = W >= 1180, g = parseFloat(getComputedStyle($(".how .wrap")).marginLeft), R = W - g / 2, L = g / 2, hero = box(".hero")[1];
  const a = P(868, 772), b = P(905, 838), c = P(1080, 915);
  let d = `M${a}C${P(872, 805)} ${P(880, 822)} ${b}C${P(945, 880)} ${P(1010, 895)} ${c}`;
  if (wide) {
    const cross = (x0, x1, y0, y1) => `L${x0} ${y0}C${x0} ${(y0 + y1) / 2 + 30} ${x1} ${(y0 + y1) / 2 - 30} ${x1} ${y1}`;
    const gap = (u, v) => { const p = $(u + ">.wrap").getBoundingClientRect().bottom + top, q = $(v + ">.wrap").getBoundingClientRect().top + top; return [p + 18, q - 18]; };
    d += `C${P(1240, 965)} ${R} ${hero - 30} ${R} ${hero + 90}`;
    d += cross(R, L, ...gap(".how", ".second")) + cross(L, R, ...gap(".game", ".race")) + cross(R, L, ...gap(".drivers", ".road"));
    const e = $("#parked").getBoundingClientRect(), y0 = box(".road>.wrap")[1] + 20, y1 = $(".end .wrap").getBoundingClientRect().top + top;
    d += `L${L} ${y0}C${L} ${y1} ${L} ${e.top + top - 40} ${L} ${e.bottom + top + 30}`;
  } else d += `C${P(1200, 950)} ${P(1330, 985)} ${P(1560, 1090)}`;
  trail.setAttribute("width", W); trail.setAttribute("height", wide ? document.body.scrollHeight : hero);
  trail.style.height = (wide ? document.body.scrollHeight : hero) + "px"; trail.style.overflow = "hidden";
  probe.setAttribute("d", d);
  const len = probe.getTotalLength(), n = Math.ceil(len / 9), w0 = 66 * s, w1 = wide ? 46 : 150 * s, up = [], dn = [];
  table = [];
  const bl = probe.getTotalLength && (() => { let i = 0; while (i < len && probe.getPointAtLength(i).y < c[1] - 1) i += 6; return i; })();
  for (let i = 0; i <= n; i++) {
    const l = len * i / n, p = probe.getPointAtLength(l), q = probe.getPointAtLength(Math.min(len, l + 1)), o = probe.getPointAtLength(Math.max(0, l - 1));
    const t = Math.atan2(q.y - o.y, q.x - o.x), k = Math.min(1, l / bl), w = (w0 + (w1 - w0) * k * k * (3 - 2 * k)) / 2;
    up.push(`${(p.x - Math.sin(t) * w).toFixed(1)} ${(p.y + Math.cos(t) * w).toFixed(1)}`);
    dn.push(`${(p.x + Math.sin(t) * w).toFixed(1)} ${(p.y - Math.cos(t) * w).toFixed(1)}`);
    table.push([p.x, p.y, t]);
  }
  const all = `M${up.join("L")}L${dn.reverse().join("L")}Z`, r2 = $("#ribbon2");
  rib.setAttribute("d", all); r2.setAttribute("d", all); r2.setAttribute("transform", `scale(${1 / s}) translate(${-car.left} ${-car.top - top})`);
  first = Math.max(0, table.findIndex(p => p[1] > car.top + top + 990 * s));
  mini.style.display = wide ? "" : "none";
  follow();
}
let at = 0, going = 0;
function follow() {
  if (!table.length) return;
  const max = document.body.scrollHeight - innerHeight, y = scrollY + innerHeight * (.42 + .5 * scrollY / Math.max(1, max));
  let i = 0; while (i < table.length - 1 && table[i][1] < y) i++;
  const goal = Math.max(i, first);
  if (still) at = goal; else if (!going) { going = 1; requestAnimationFrame(function run() {
    at += (goal2() - at) * .14; place();
    if (Math.abs(goal2() - at) > .4) requestAnimationFrame(run); else going = 0; }); }
  follow.goal = goal; place();
}
const goal2 = () => follow.goal;
function place() { const p = table[Math.max(0, Math.min(table.length - 1, Math.round(at)))]; if (p) mini.setAttribute("transform", `translate(${p[0]} ${p[1]}) rotate(${p[2] * 180 / Math.PI})`); }
addEventListener("scroll", follow, { passive: true });
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(route, 80); }).observe(document.body);
addEventListener("load", route); document.fonts?.ready.then(route);

/* ---------------------------------------------------------------- replay of the four checks */
const TOOL = `<svg class="tool" viewBox="0 0 36 36" fill="none" stroke="#151A2E" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="12" width="30" height="13" rx="2.5" fill="#fff"/><path d="M9 12v5M15 12v7M21 12v5M27 12v7"/></svg>`;
const tabs = $(".tabs"), stage = $("#stage"), chat = $(".chat");
let run = 0, cur = 0, seen = false;
V.cases.forEach((c, i) => {
  const b = h("button", "", c.name, tabs); b.type = "button"; b.role = "tab"; b.id = "tab-" + c.id; b.setAttribute("aria-controls", "stage");
  b.onclick = () => show(i);
  b.onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { show((i + k + 4) % 4); tabs.children[(i + k + 4) % 4].focus(); } };
});
function say(who, c, text, quote) {
  const m = h("div", "msg" + (who === "bot" ? " me" : "")), a = h("div", "ava", null, m);
  if (who !== "bot") a.innerHTML = TOOL;
  else if (V.bots[c.bot]) { const s = h("span", "bot", null, a); s.dataset.bot = c.bot; bot(s); }
  else { const i = h("img", "mark", null, a); i.src = IMG + "v_" + c.bot + ".webp"; i.alt = ""; }
  const b = h("div", "bubble " + (who === "bot" ? "agent" : who), null, m);
  h("b", "", who === "bot" ? c.model : "The harness", b);
  h(quote ? "q" : "span", "", text, b);
  chat.append(m); return m;
}
async function show(i) {
  const id = ++run, c = V.cases[i], ok = () => id === run; cur = i;
  [...tabs.children].forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
  stage.setAttribute("aria-labelledby", "tab-" + c.id);
  stage.classList.remove("fixed"); chat.replaceChildren();
  $(".b0").src = IMG + c.first; $(".b1").src = IMG + c.last; $(".talk .photo").src = IMG + c.photo;
  $(".b0").alt = "First plan of the car seen from above, in red"; $(".b1").alt = "Revised plan seen from above"; $(".talk .photo").alt = "Front camera image of this case";
  $(".score").textContent = "PDMS " + Math.round(c.pdms[0] * 100);
  for (let j = faces.length - 1; j >= 0; j--) if (faces[j].host && !faces[j].host.isConnected) faces.splice(j, 1);
  await wait(500); if (!ok()) return; say("code", c, c.code);
  await wait(1900); if (!ok()) return; say("bot", c, c.agent, true);
  await wait(1700); if (!ok()) return; stage.classList.add("fixed"); if (c.after) $(".talk .photo").src = IMG + c.after;
  await wait(1150); if (!ok()) return; $(".score").textContent = "PDMS " + Math.round(c.pdms[1] * 100);
  say("good", c, c.fixed);
}
$(".again").onclick = () => show(cur);
show(0);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !seen) { seen = true; o.disconnect(); show(cur); } }, { threshold: .3 }).observe(stage);
V.cases.forEach(c => ["first", "last", "photo", "after"].forEach(k => { if (c[k]) new Image().src = IMG + c[k]; }));
V.tell.forEach(t => { const l = h("li", "", null, $("#tell")); h("span", "num", t.pdms, l); h("span", "txt", "“" + t.label + ".”", l); });

/* ---------------------------------------------------------------- ratings */
const COL = [["nc", "No crash"], ["dac", "On road"], ["ttc", "Distance"], ["ep", "Progress"], ["pdms", "Total"]];
$("#rate thead").innerHTML = "<tr><td></td>" + COL.map(c => `<th scope="col">${c[1]}</th>`).join("") + "</tr>";
$("#rate tbody").innerHTML = V.ratings.rows.map(r => `<tr><th scope="row">${r[0].toUpperCase() + r.slice(1)}</th>${COL.map(c => `<td${c[0] === "pdms" ? ' class="total"' : ""}></td>`).join("")}</tr>`).join("");
const tone = v => v < .5 ? ["#C2303B", "#fff"] : v < .75 ? ["#FBD7C0", "#4A1D05"] : v < .9 ? ["#E4EFE9", "#0D3A23"] : ["#A9DDBF", "#0A3320"];
function rate(i) {
  $$(".looks button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  const L = V.ratings.looks[i];
  $$("#rate tbody tr").forEach((tr, r) => $$("td", tr).forEach((td, k) => { const v = L[COL[k][0]][r], [bg, fg] = tone(v); td.textContent = v.toFixed(2); td.style.background = bg; td.style.color = fg; }));
  const b = $("#rate-say"); b.replaceChildren(); h("b", "", "GPT-6.3 Astra", b); h("q", "", V.ratings.why[i], b);
}
["First look", "Second", "Third"].forEach((t, i) => { const b = h("button", "", t, $(".looks")); b.type = "button"; b.onclick = () => rate(i); });
rate(0);

/* ---------------------------------------------------------------- toy street: metres, x forward, y to the left */
const K = 27, X0 = 112, Y0 = 165, sx = x => X0 + x * K, sy = y => Y0 - y * K, toy = $("#toy");
const V_0 = 6, EGO = -1.8, HALF = 3.9, START = [[8, EGO], [16, EGO], [24, EGO]], GOOD = [[7.6, -.8], [14.4, -.05], [21, .12]];
let H = START.map(p => [...p]), driving = 0, gliding = 0;
const TRUCK = { x0: 14.4, x1: 20.4, y0: -3.85, y1: -1.65 }, WALK = 33.2;
const left = x => { const a = 24, b = 28.4, m = 1.9; return x < a - 1.2 || x > b + 1.2 ? HALF : x < a ? HALF - (HALF - m) * (x - a + 1.2) / 1.2 : x > b ? HALF - (HALF - m) * (b + 1.2 - x) / 1.2 : m; };
(function scene() {
  const D = el("g", {}, toy);
  const edge = []; for (let x = -5; x <= 38; x += .1) edge.push(`${sx(x).toFixed(1)} ${sy(left(x)).toFixed(1)}`);
  const road = `M${edge.join("L")}L${sx(38)} ${sy(-HALF)}L${sx(-5)} ${sy(-HALF)}Z`;
  el("path", { d: road, fill: "#EEF1F8", stroke: "#EEF1F8", "stroke-width": 26, "stroke-linejoin": "round" }, D);
  el("path", { d: road, fill: "#4A5270", stroke: "#151A2E", "stroke-width": 4, "stroke-linejoin": "round" }, D);
  el("line", { x1: 0, x2: sx(30.9), y1: sy(0), y2: sy(0), stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "34 26" }, D);
  for (let y = -3.4; y < 3.6; y += 1.15) el("rect", { x: sx(32), y: sy(y) - 16, width: 68, height: 16, fill: "#fff" }, D);
  for (const [x, y, r] of [[1.2, 5.35, 15], [6.6, 5.4, 19], [13.4, 5.3, 16], [18.2, 5.4, 20], [36.4, 5.3, 16], [4, -5.35, 17], [24, -5.35, 19], [28, -5.4, 14]]) el("circle", { cx: sx(x), cy: sy(y), r, fill: "#3F9A5C", stroke: "#151A2E", "stroke-width": 3.5 }, D);
  for (const x of [24.7, 26.2, 27.7]) { el("circle", { cx: sx(x), cy: sy(2.75), r: 9, fill: "#FF7A1A", stroke: "#151A2E", "stroke-width": 3 }, D); el("circle", { cx: sx(x), cy: sy(2.75), r: 3.5, fill: "#fff" }, D); }
  const t = TRUCK; el("rect", { x: sx(t.x0), y: sy(t.y1), width: (t.x1 - t.x0) * K, height: (t.y1 - t.y0) * K, rx: 9, fill: "#fff", stroke: "#151A2E", "stroke-width": 4 }, D);
  el("rect", { x: sx(t.x1) - 46, y: sy(t.y1), width: 46, height: (t.y1 - t.y0) * K, rx: 9, fill: "#3FBCE8", stroke: "#151A2E", "stroke-width": 4 }, D);
  el("rect", { x: sx(t.x1) - 17, y: sy(t.y1) + 9, width: 9, height: (t.y1 - t.y0) * K - 18, rx: 4, fill: "#151A2E" }, D);
})();
const fit = () => toy.setAttribute("viewBox", innerWidth < 760 ? "62 14 1024 302" : "0 0 1120 330"); fit(); addEventListener("resize", fit);
const swept = el("g", {}, toy), line = el("path", { fill: "none", stroke: "#FF7A1A", "stroke-width": 9, "stroke-linecap": "round" }, toy), ghost = el("polygon", { "stroke-width": 4, "stroke-linejoin": "round" }, toy);
const walker = el("g", {}, toy);
el("rect", { x: -15, y: -13, width: 30, height: 26, rx: 8, fill: "#CBE5FF", stroke: "#151A2E", "stroke-width": 3.5 }, walker);
el("rect", { x: -9, y: -9, width: 18, height: 9, rx: 4, fill: "#151A2E" }, walker); el("circle", { cx: -4, cy: -4.5, r: 2, fill: "#fff" }, walker); el("circle", { cx: 4, cy: -4.5, r: 2, fill: "#fff" }, walker);
const auto = el("g", {}, toy);
el("rect", { x: -1.1 * K, y: -1.15 * K, width: 5.18 * K, height: 2.3 * K, rx: 17, fill: "#fff", stroke: "#151A2E", "stroke-width": 4 }, auto);
el("path", { d: `M${2.15 * K} ${-.85 * K}q16 ${.85 * K} 0 ${1.7 * K}l-22 -5v${-1.7 * K + 10}z`, fill: "#BFE0FF", stroke: "#151A2E", "stroke-width": 3 }, auto);
el("rect", { x: -.55 * K, y: -.8 * K, width: 13, height: 1.6 * K, rx: 5, fill: "#BFE0FF", stroke: "#151A2E", "stroke-width": 3 }, auto);
el("circle", { cx: 1.05 * K, cy: 0, r: 10, fill: "#2743D2", stroke: "#151A2E", "stroke-width": 3 }, auto);
const TS = ["1.3", "2.7", "4.0"], hs = START.map((_, i) => {
  const g = el("g", { class: "h", tabindex: 0, role: "button", "aria-label": `Position after ${TS[i]} seconds. Use the arrow keys to move it.` }, toy);
  el("circle", { class: "hit", r: 34 }, g); el("circle", { class: "dot", r: 13 }, g);
  const t = el("text", { y: -23, "text-anchor": "middle", fill: "#fff", stroke: "#151A2E", "stroke-width": 6, "paint-order": "stroke", "font-size": 21, "font-weight": 800 }, g); t.textContent = TS[i] + " s";
  const mv = (x, y) => { stop(); H[i] = [Math.max(i ? H[i - 1][0] : 0, Math.min(i < 2 ? H[i + 1][0] : 33, x)), Math.max(-4.6, Math.min(4.6, y))]; draw(); };
  g.addEventListener("pointerdown", e => { e.preventDefault(); g.focus(); g.setPointerCapture(e.pointerId); g.dataset.on = 1; });
  g.addEventListener("pointermove", e => { if (!g.dataset.on) return; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(toy.getScreenCTM().inverse()); mv((q.x - X0) / K, (Y0 - q.y) / K); });
  for (const n of ["pointerup", "pointercancel"]) g.addEventListener(n, () => { delete g.dataset.on; });
  g.addEventListener("keydown", e => { const d = { ArrowRight: [.4, 0], ArrowLeft: [-.4, 0], ArrowUp: [0, .2], ArrowDown: [0, -.2] }[e.key]; if (d) { e.preventDefault(); mv(H[i][0] + d[0], H[i][1] + d[1]); } });
  return g;
});
const DT = 4 / 3;
function pose(pts, t) {                                  // smooth curve through the dots, starting at the car's own speed
  const P = [[0, EGO], ...pts], T = P.map((p, i) => i === 0 ? [V_0, 0] : i === 3 ? [(P[3][0] - P[2][0]) / DT, (P[3][1] - P[2][1]) / DT] : [(P[i + 1][0] - P[i - 1][0]) / 2 / DT, (P[i + 1][1] - P[i - 1][1]) / 2 / DT]);
  const i = Math.min(2, Math.floor(t / DT)), u = t / DT - i, o = [];
  for (const k of [0, 1]) {
    const a = P[i][k], b = P[i + 1][k], m = T[i][k] * DT, n = T[i + 1][k] * DT, c2 = 3 * (b - a) - 2 * m - n, c3 = 2 * (a - b) + m + n;
    o.push(a + u * (m + u * (c2 + u * c3)), (m + u * (2 * c2 + 3 * u * c3)) / DT, (2 * c2 + 6 * u * c3) / DT / DT);
  }
  const [x, vx, ax, y, vy, ay] = o, v = Math.hypot(vx, vy);
  return { t, x, y, vx, vy, v, th: v > .3 ? Math.atan2(vy, vx) : 0, a: v > .3 ? (vx * ax + vy * ay) / v : ax, lat: v > .3 ? (vx * ay - vy * ax) / v : 0 };
}
const body = (p, px = 0, py = 0) => [[4.05, 1.15], [4.05, -1.15], [-1.13, -1.15], [-1.13, 1.15]].map(([a, b]) => [p.x + px + a * Math.cos(p.th) - b * Math.sin(p.th), p.y + py + a * Math.sin(p.th) + b * Math.cos(p.th)]);
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
function touch(A, B) {
  for (const Q of [A, B]) for (let i = 0; i < 4; i++) {
    const a = Q[i], b = Q[(i + 1) % 4], n = [b[1] - a[1], a[0] - b[0]], f = R => R.map(p => p[0] * n[0] + p[1] * n[1]), s = f(A), t = f(B);
    if (Math.max(...s) <= Math.min(...t) || Math.max(...t) <= Math.min(...s)) return false;
  }
  return true;
}
const walkY = t => -5.1 + .95 * t;
function check(pts) {
  const F = {}; let mL = 9, mR = 9, tm = 0, lo = 9;
  for (let i = 0; i <= 40; i++) {
    const p = pose(pts, i / 10), B = body(p); let l = 9, r = 9;
    for (let j = 0; j <= 11; j++) for (const [a, b] of [[B[0], B[3]], [B[1], B[2]]]) { const x = a[0] + (b[0] - a[0]) * j / 11, y = a[1] + (b[1] - a[1]) * j / 11; l = Math.min(l, left(x) - y); r = Math.min(r, y + HALF); }
    mL = Math.min(mL, l); mR = Math.min(mR, r);
    if (Math.min(l, r) < lo) { lo = Math.min(l, r); tm = p.t; F.side = l < r ? "left" : "right"; F.other = Math.max(l, r); }
    if (!F.hit && p.v > .05) for (const d of [0, .3, .6, .9]) {
      const C = body(p, p.vx * d, p.vy * d), y = walkY(p.t + d);
      if (touch(C, rect(TRUCK.x0 - .3, TRUCK.x1 + .3, TRUCK.y0 - .3, TRUCK.y1 + .3))) F.hit = ["parked truck", p.t, d];
      else if (touch(C, rect(WALK - .8, WALK + .8, y - .75, y + .75))) F.hit = ["delivery robot", p.t, d];
      if (F.hit) break;
    }
    if (!F.dyn && p.a > 3) F.dyn = `The plan speeds up by ${p.a.toFixed(1)} m/s² at t = ${p.t.toFixed(1)} s. That is harder than the car can do.`;
    if (!F.dyn && p.a < -4.6) F.dyn = `The plan brakes by ${(-p.a).toFixed(1)} m/s² at t = ${p.t.toFixed(1)} s. Your passengers noticed.`;
    if (!F.dyn && Math.abs(p.lat) > 4.6) F.dyn = `The turn at t = ${p.t.toFixed(1)} s pulls ${Math.abs(p.lat).toFixed(1)} m/s² sideways. Smooth it out.`;
    if (!F.dyn && p.vx < -.1) F.dyn = "The plan rolls backwards. Spread the dots out.";
  }
  const m = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(1), at = tm.toFixed(1);
  if (lo < 0) F.edge = `The car crosses the road edge on its ${F.side} side at t = ${at} s. Margin ${m(lo)} m; the other side has ${m(F.other)} m.`;
  else if (lo < .3) F.edge = `At t = ${at} s the car has only ${m(lo)} m to the road edge on its ${F.side}. The other side has ${m(F.other)} m.`;
  else if (lo < .5 && F.other > lo + 1) F.mid = `At t = ${at} s the car has ${m(lo)} m on its ${F.side} but ${m(F.other)} m on the other side. Move towards the middle.`;
  if (F.hit) F.col = F.hit[2] ? `Pushed ${F.hit[2]} s ahead at its speed, the car hits the ${F.hit[0]} at t = ${F.hit[1].toFixed(1)} s.` : `The car hits the ${F.hit[0]} at t = ${F.hit[1].toFixed(1)} s.`;
  F.text = F.col || F.edge || F.mid || F.dyn;
  return F;
}
const face = faces.find(f => f.host === $("#coach")).g, NAMES = [["edge", "Road edge"], ["col", "Collision"], ["mid", "Centering"], ["dyn", "Dynamics"]];
$("#checks").innerHTML = NAMES.map(n => `<li><i></i><span>${n[1]}</span><span class="st" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span></li>`).join("");
const poly = B => B.map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ");
let was = null, res;
function put(t) { const p = pose(H, t); auto.setAttribute("transform", `translate(${sx(p.x)} ${sy(p.y)}) rotate(${-p.th * 180 / Math.PI})`); walker.setAttribute("transform", `translate(${sx(WALK)} ${sy(walkY(t))})`); }
function draw() {
  res = check(H); const bad = !!res.text;
  let d = ""; for (let i = 0; i <= 80; i++) { const p = pose(H, i / 20); d += (i ? "L" : "M") + sx(p.x).toFixed(1) + " " + sy(p.y).toFixed(1); }
  line.setAttribute("d", d);
  swept.replaceChildren(); for (let i = 2; i <= 40; i += 2) el("polygon", { points: poly(body(pose(H, i / 10))), fill: bad ? "#E5484D" : "#2FB573", opacity: .1 }, swept);
  ghost.setAttribute("points", poly(body(pose(H, 4)))); ghost.setAttribute("fill", bad ? "rgba(229,72,77,.35)" : "rgba(47,181,115,.35)"); ghost.setAttribute("stroke", bad ? "#FF8A8D" : "#7FE3AE");
  hs.forEach((g, i) => g.setAttribute("transform", `translate(${sx(H[i][0])} ${sy(H[i][1])})`));
  [...$("#checks").children].forEach((li, i) => { const f = !!res[NAMES[i][0]]; li.className = f ? "bad" : ""; $("i", li).innerHTML = f ? '<svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>' : '<svg viewBox="0 0 16 16"><path d="M2.5 8.5l3.7 3.8L13.5 4"/></svg>'; $(".st", li).textContent = f ? "failed" : "passed"; });
  const v = $("#verdict"), txt = res.text || "Every check passes. Press drive.";
  if (v.dataset.t !== txt) { v.dataset.t = txt; v.className = "bubble " + (bad ? "code" : "good"); v.replaceChildren(); h("b", "", "The harness", v); h("span", "", txt, v); }
  if (was !== bad) { mood(face, bad ? "" : "happy"); was = bad; }
  if (!driving) put(0);
}
function stop() { cancelAnimationFrame(gliding); if (driving) { cancelAnimationFrame(driving); driving = 0; put(0); } }
$("#go").onclick = () => {
  stop(); const t0 = performance.now(), hits = i => { const p = pose(H, i), B = body(p); return touch(B, rect(TRUCK.x0, TRUCK.x1, TRUCK.y0, TRUCK.y1)) || touch(B, rect(WALK - .5, WALK + .5, walkY(i) - .45, walkY(i) + .45)) || B.some(q => q[1] > left(q[0]) || q[1] < -HALF); };
  driving = requestAnimationFrame(function f(n) {
    const t = Math.min(4, Math.max(0, (n - t0) / 1000));
    put(t); if (hits(t)) { mood(face, "oops"); driving = 0; setTimeout(() => { mood(face, res.text ? "" : "happy"); if (!driving) put(0); }, 1500); return; }
    if (t < 4) driving = requestAnimationFrame(f); else { driving = 0; setTimeout(() => { if (!driving) put(0); }, 1600); }
  });
};
function glide(to) { stop(); const from = H.map(p => [...p]), t0 = performance.now(); (function f(n) { const u = still ? 1 : Math.min(1, Math.max(0, (n - t0) / 900)), e = 1 - (1 - u) ** 4; H = from.map((p, i) => p.map((v, k) => v + (to[i][k] - v) * e)); draw(); if (u < 1) gliding = requestAnimationFrame(f); })(t0); }
$("#hint").onclick = () => glide(GOOD); $("#reset").onclick = () => glide(START);
draw();
window.__toy = { check, GOOD, START, pose };

/* ---------------------------------------------------------------- results: the full agent only */
const WHO = { "GPT-6.3 Astra": "codex", "Claude Opus 5.6": "claude", "Gemini 4 Neon": "gemini", "Muse-Glimmer-1.5-30B": "meta", "Qwen4-35B-A3B": "qwen" };
const logo = n => IMG + "v_" + (WHO[n] === "codex" ? "openai" : WHO[n]) + ".webp";
const num = v => v === "--" || v === "" ? null : parseFloat(v), dash = v => v === "--" ? "–" : v;
const TOP = 12;
let metric = "pdms", all = false, gone = false;
const cards = [...V.race].sort((a, b) => b.pdms[1] - a.pdms[1] || b.epdms[1] - a.epdms[1]).map(r => {
  const l = h("li", "", null, $("#cards")), k = WHO[r.name], a = h("span", "face", null, l);
  const s = h("span", "bot", null, a); s.dataset.bot = k; bot(s);
  h("p", "nm", r.name, l); return { r, big: h("b", "", "", l), up: h("p", "up", null, l) };
});
const P = V.board.map(b => { const us = b.name.startsWith("VUA"), hu = b.group === "Reference"; return { ...b, us, hu, label: us ? b.name.replace("VUA + ", "") : hu ? "Human driver" : b.name, kind: us ? "us" : hu ? "hu" : "tr", tag: us ? "vehicle-use agent" : hu ? "" : b.group.includes("VLA") ? "VLA" : b.group.includes("World") ? "world model" : "planner" }; });
const other = { pdms: "epdms", epdms: "pdms" };
function results() {
  for (const { r, big, up } of cards) { const [a, z] = r[metric]; big.textContent = z.toFixed(1); up.replaceChildren(); if (a != null) { h("span", "", "+" + (z - a).toFixed(1), up); up.append(` on ${a.toFixed(1)} alone`); } }
  const R = P.filter(b => num(b[metric]) != null).sort((a, b) => num(b[metric]) - num(a[metric]) || (num(b[other[metric]]) ?? 0) - (num(a[other[metric]]) ?? 0)), box = $("#rank"), none = P.length - R.length;
  const S = all ? R : R.slice(0, TOP), low = num(S[S.length - 1][metric]), step = all ? 5 : 1, LO = all ? 75 : Math.floor(low - .6), HI = all ? 96 : 95.2, xOf = v => (v - LO) / (HI - LO) * 100;
  box.replaceChildren(); const ax = h("div", "axis", null, box); ax.setAttribute("aria-hidden", "true"); const g = h("div", "grid", null, ax); for (let v = LO + (all ? 5 : 0); v <= 95; v += step) { const t = h("i", "", null, g); t.style.left = xOf(v) + "%"; h("span", "", v, t); }
  const ol = h("ol", "", null, box);
  S.forEach(b => {
    const l = h("li", "r-" + b.kind, null, ol), n = h("p", "nm", b.label + " ", l); if (b.tag && !b.us) h("small", "", b.tag, n);
    const p = h("div", "plot", null, l), d = h("i", "", null, p); d.style.left = (gone ? xOf(num(b[metric])) : 0) + "%"; d.dataset.x = xOf(num(b[metric]));
    if (b.us) { const m = h("img", "", null, d); m.src = logo(b.label); m.alt = ""; } h("b", "", b[metric], l);
  });
  if (R.length > TOP) { const b = h("button", "btn small", all ? "Show the top " + TOP : "Show all " + R.length, box); b.type = "button"; b.onclick = () => { all = !all; results(); $("button", box).focus({ preventScroll: true }); }; }
  $("#rank-note").textContent = "Published scores, as listed in the paper." + (metric === "epdms" ? ` ${none} methods report no EPDMS. * Likely an earlier evaluator. † Checkpoint and evaluator unspecified.` : "");
}
$$(".met button").forEach(b => b.onclick = () => { metric = b.dataset.m; $$(".met button").forEach(x => x.setAttribute("aria-pressed", x === b)); results(); });
results(); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { gone = true; $$("#rank .plot i").forEach(d => d.style.left = d.dataset.x + "%"); o.disconnect(); } }, { threshold: .15 }).observe($("#rank"));
{ const most = Math.max(...V.mistakes.map(m => m.a)); for (const m of V.mistakes) { const f = h("figure", "", null, $("#mist")); h("figcaption", "", m.name, f); for (const [k, c] of [["a", "m-a"], ["b", "m-b"]]) { const r = h("p", c, null, f), i = h("i", "", null, r); i.style.width = `calc((100% - 3.4rem) * ${m[k] / most})`; h("b", "", m[k], r); } } }

const SUB = [["nc", "NC", "No at-fault collision"], ["dac", "DAC", "Stays on the drivable area"], ["ep", "EP", "Progress"], ["ttc", "TTC", "Time to collision"], ["c", "C", "Comfort"], ["pdms", "PDMS", "Overall, NAVSIM v1"], ["epdms", "EPDMS", "Overall, NAVSIM v2"]];
let by = "pdms";
function board() {
  const R = [...P].sort((a, b) => (num(b[by]) ?? -1) - (num(a[by]) ?? -1)), top = {};
  for (const [k] of SUB) top[k] = Math.max(...P.filter(b => !b.hu).map(b => num(b[k]) ?? -1));
  $("#board").innerHTML = "<thead><tr><th scope='col'>Method</th><th scope='col'>Sensors</th>" + SUB.map(([k, t, d]) => `<th scope="col" aria-sort="${k === by ? "descending" : "none"}"><button type="button" data-k="${k}" title="${d}">${t}</button></th>`).join("") + "</tr></thead><tbody>" + R.map(b => `<tr class="${b.us ? "us" : b.hu ? "hu" : ""}"><td>${b.label} <small>${b.tag}</small></td><td>${b.input === "--" ? "" : b.input}</td>${SUB.map(([k]) => `<td${!b.hu && num(b[k]) === top[k] ? ' class="top"' : ""}>${dash(b[k])}</td>`).join("")}</tr>`).join("") + "</tbody>";
  $$("#board button").forEach(q => q.onclick = () => { by = q.dataset.k; board(); $(`#board [data-k=${by}]`).focus(); });
}
board();

/* the instrument cluster */
{ const a = V.race.find(r => r.name === "GPT-6.3 Astra").pdms, g = $(".gauge .g1"); $("#c-pdms").textContent = a[1].toFixed(1); $("#c-alone").textContent = a[0].toFixed(1); g.style.strokeDashoffset = 100 - a[0];
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { setTimeout(() => g.style.strokeDashoffset = 100 - a[1], 500); o.disconnect(); } }).observe(g);
  for (const r of V.race) { const i = h("img", "", null, $("#c-marks")); i.src = logo(r.name); i.alt = r.name; i.title = r.name; } }

/* driving styles: the robots stand on their numbers */
for (const q of V.style) {
  const f = h("figure", "", null, $("#styles")), c = h("div", "cols", null, f), top = Math.max(...Object.values(q.v)); h("figcaption", "", q.name, f); h("small", "", q.unit, $("figcaption", f));
  for (const k of ["codex", "claude", "gemini", "human"]) {
    const o = h("div", "col c-" + k, null, c); o.title = { codex: "GPT-6.3 Astra", claude: "Claude Opus 5.6", gemini: "Gemini 4 Neon", human: "Human driver" }[k];
    if (k === "human") o.insertAdjacentHTML("beforeend", '<svg class="per" viewBox="0 0 40 44"><circle cx="20" cy="13" r="9"/><path d="M4 43c0-12 7-18 16-18s16 6 16 18z"/></svg>'); else { const s = h("span", "bot", null, o); s.dataset.bot = k; bot(s); }
    h("b", "", q.v[k] < 3 ? q.v[k].toFixed(2) : q.v[k].toFixed(1), o).style.height = q.v[k] / top * 122 + "px";
  }
}

/* ---------------------------------------------------------------- on the road: logged stretches, one answer every half second */
{
  const scr = $(".screen"), im = $("img", scr), bar = $("#rbar"), btn = $("#rplay"), STEP = 400;
  const src = (s, j) => `static/road/a${s.a + j}.webp`, kept = {};
  let sc = 0, j = 0, on = !still, vis = false, timer = 0;
  const load = i => kept[i] ??= V.road[i].v.map((_, k) => { const m = new Image(); m.src = src(V.road[i], k); return m; });
  V.road.forEach((s, i) => { const b = h("button", "", null, $("#thumbs")); b.type = "button"; const m = h("img", "", null, b); m.loading = "lazy"; m.src = src(s, s.cover); m.alt = ""; h("span", "", s.title, b); b.onclick = () => { on = !still; open(i); }; });
  function draw() {
    const s = V.road[sc], q = s.say.filter(x => x[0] <= j).pop()[1];
    im.src = src(s, j); $(".chip").textContent = `${(j / 2).toFixed(1)} s, ${s.v[j].toFixed(1)} m/s`;
    if ($(".quote").dataset.q !== q) { $(".quote").dataset.q = q; $(".quote").textContent = "“" + q + "”"; }
    bar.value = j; bar.style.setProperty("--p", j / (s.v.length - 1) * 100 + "%"); bar.setAttribute("aria-valuetext", (j / 2).toFixed(1) + " seconds");
  }
  function icon() { btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"}"/></svg>`; btn.setAttribute("aria-label", on ? "Pause" : "Play"); }
  function run() {
    clearTimeout(timer); if (!vis || !on) return;
    const n = V.road[sc].v.length;
    timer = setTimeout(() => {
      if (j + 1 >= n) return open((sc + 1) % V.road.length);
      const m = load(sc)[j + 1]; if (!m.complete) return run();                    // wait for a slow connection
      j++; draw(); run();
    }, j + 1 >= n ? 1500 : STEP);
  }
  function open(i) {
    sc = i; j = 0; const s = V.road[i]; if (vis) load(i);
    im.alt = `${s.title}, ${s.where}. The agent's boxes and plan on the front camera image.`;
    $(".ttl").replaceChildren(); h("span", "", s.where, $(".ttl")); $(".ttl").append(s.title);
    im.style.objectPosition = s.side + "% 50%"; bar.max = s.v.length - 1; [...$("#thumbs").children].forEach((b, k) => b.setAttribute("aria-pressed", k === i)); draw(); icon(); run();
  }
  btn.onclick = () => { on = !on; if (on && j + 1 >= V.road[sc].v.length) j = 0; draw(); icon(); run(); };
  bar.oninput = () => { on = false; j = +bar.value; load(sc); draw(); icon(); run(); };
  open(0);
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) load(sc); run(); }, { threshold: .4 }).observe(scr);
  window.__road = { open, state: () => ({ sc, j, on, vis }), seek: k => { bar.value = k; bar.oninput(); } };
}

$("#copy").onclick = async e => { try { await navigator.clipboard.writeText($("#bib").textContent); e.target.textContent = "Copied"; } catch { getSelection().selectAllChildren($("#bib")); e.target.textContent = "Selected"; } setTimeout(() => e.target.textContent = "Copy BibTeX", 1600); };
})();
