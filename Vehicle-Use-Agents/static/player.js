/* Closed-loop player: the recorded front image and LiDAR map of every look, the car's recorded motion, and the agent's own boxes, lanes, plan and words. */
(() => {
const LIST = window.VUA_DRIVES, root = document.querySelector("#live"); if (!LIST || !root) return;
const $ = (s, r = root) => r.querySelector(s), still = matchMedia("(prefers-reduced-motion: reduce)").matches, DIR = "static/drive/";
const h = (t, c, x, p) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (p) p.append(e); return e; };
const SK = { follow: "#7DB2FF", obey: "#FF6B70", yield: "#FFC94A", cross: "#C3A1FF", borrow: "#FF9A4D", recover: "#66DBB0" };
const KD = ["#3FBCE8", "#FF4D9A", "#8E93FF", "#FFD02E"];                    // vehicle, person or animal, rider, obstacle
const front = $("#cam"), bev = $("#bev"), F = front.getContext("2d"), B = bev.getContext("2d"), range = $("#seek");
const FW = front.width = 1296, FH = front.height = 729, FL = FW / 2 / Math.tan(35 * Math.PI / 180);
let D = null, I = -1, pics = {}, t = 0, playing = !still, rate = 2, vis = false, last = 0, ink = true, hold = 0, look = -1, since = 0, touched = false, job = 0;

/* ---- controls */
const skills = {}; for (const k in SK) { const e = h("li", "", k, $("#skills")); e.style.setProperty("--c", SK[k]); skills[k] = e; }
LIST.forEach((q, i) => {
  const b = h("button", "", null, $("#picks")); b.type = "button"; const m = h("img", "", null, b); m.src = `${DIR}${q.id}_${String(q.thumb).padStart(2, "0")}f.webp`; m.loading = "lazy"; m.alt = "";
  h("b", "", q.title, b); h("span", "", q.bench, b); b.onclick = () => { touched = true; playing = true; open(i); };
});
const btn = $("#play"), icon = () => { btn.innerHTML = playing ? '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>'; btn.setAttribute("aria-label", playing ? "Pause" : "Play"); };
btn.onclick = () => { playing = !playing; touched = true; if (playing && D && t >= D.end) t = 0; hold = 0; icon(); wake(); };
$("#spd").onclick = e => { rate = rate === 2 ? 1 : rate === 1 ? 4 : 2; e.target.textContent = rate + "×"; };
$("#ink").onclick = e => { ink = !ink; e.target.setAttribute("aria-pressed", ink); paint(); };
range.oninput = () => { t = +range.value; touched = true; hold = 0; paint(); };

/* ---- loading, one drive at a time */
function open(i) {
  const id = ++job, q = LIST[i]; I = i;
  [...$("#picks").children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  root.classList.add("loading"); $("#tl").textContent = q.title; $("#bench").textContent = q.bench;
  const go = () => {
    if (id !== job) return;
    const d = window.VUA_D[q.id], P = { f: [], b: [] }; let left = d.looks.length + d.maps.length; const all = left;
    const done = () => { left--; $("#load").style.setProperty("--p", 1 - left / all); if (left === 0 || first()) start(); };
    const first = () => [0, 1, 2].every(n => P.f[n]?.complete && P.b[n]?.complete);
    let on = false; const start = () => { if (on || id !== job) return; on = true; D = d; pics = P; t = 0; look = -1; hold = 0; range.max = d.end; root.classList.remove("loading"); bar(q); icon(); wake(); paint(); };
    const get = (k, n, f) => { const m = P[k][n] = new Image(); m.onload = m.onerror = done; m.src = `${DIR}${f}.webp`; };
    d.looks.forEach((_, n) => get("f", n, `${q.id}_${String(n).padStart(2, "0")}f`)); d.maps.forEach((m, n) => get("b", n, m[4]));
  };
  if (window.VUA_D?.[q.id]) return go();
  const s = document.createElement("script"); s.src = `${DIR}${q.id}.js?v=15`; s.onload = go; document.head.append(s);
}
function bar(q) {
  const T = $("#tape"); T.replaceChildren();
  q.segs.forEach((s, n) => { const e = h("i", s[2] ? "fx" : "", null, T), w = (n + 1 < q.segs.length ? q.segs[n + 1][0] : q.end) - s[0]; e.style.flexGrow = Math.max(w, .01); e.style.background = SK[s[1]]; });
}

/* ---- geometry: a look's frame is x forward, y left; the recorded world is x, y with headings growing to the right */
const pose = u => { const T = D.track; let a = Math.min(T.length - 2, Math.max(0, Math.floor(u * 10))); while (a > 0 && T[a][0] > u) a--; while (a < T.length - 2 && T[a + 1][0] <= u) a++; const p = T[a], q = T[a + 1], k = Math.max(0, Math.min(1, (u - p[0]) / (q[0] - p[0] || 1))); return p.map((v, i) => v + (q[i] - v) * k); };
const wld = (p, x, y) => [p[0] + Math.cos(p[2]) * x + Math.sin(p[2]) * y, p[1] + Math.sin(p[2]) * x - Math.cos(p[2]) * y];
const box = (o, dt = 0) => { const a = o[3] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = o[1] + c * o[6] * dt, y = o[2] + s * o[6] * dt; return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([u, v]) => [x + c * u * o[4] / 2 - s * v * o[5] / 2, y + s * u * o[4] / 2 + c * v * o[5] / 2]); };
const cam = (x, y, z) => { const X = Math.max(x - .8, .05); return [FW / 2 - FL * y / X, FH / 2 + FL * (1.6 - z) / X, x - .8]; };
function seg(a, b) {                                                          // a 3-D edge, cut at the image plane
  if (a[0] < 1.3 && b[0] < 1.3) return null; const cut = (p, q) => p[0] >= 1.3 ? p : p.map((v, i) => v + (q[i] - v) * (1.3 - p[0]) / (q[0] - p[0])); return [cam(...cut(a, b)), cam(...cut(b, a))];
}
const strip = (pl, w, k = 0) => {                                             // both sides of the plan, densified
  const P = [[0, 0, 0], ...pl], o = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 8; j++) o.push(P[i].map((v, n) => v + (P[i + 1][n] - v) * j / 8)); o.push(P[P.length - 1]);
  return [1, -1].map(s => o.map(([x, y, a]) => [x + k * Math.cos(a) - s * w * Math.sin(a), y + k * Math.sin(a) + s * w * Math.cos(a)]));
};

function drawFront(n, age) {
  const L = D.looks[n], m = pics.f[n]; F.globalAlpha = 1;
  if (m?.complete && m.naturalWidth) { if (age < .16 && n && !still) { F.drawImage(pics.f[n - 1], 0, 0, FW, FH); F.globalAlpha = age / .16; } F.drawImage(m, 0, 0, FW, FH); F.globalAlpha = 1; }
  if (!ink) return;
  const hull = L.ob.map(o => { const c = box(o); return c.every(p => p[0] > 1.3) ? c : null; });
  const far = Math.hypot(...L.plan[7].slice(0, 2)), grow = still ? 1 : Math.min(1, age / .35);
  F.save();
  F.beginPath(); F.rect(0, 0, FW, FH); L.ob.forEach((o, i) => { if (!hull[i] || o[0] === 3) return; const pts = [0, o[7]].flatMap(z => hull[i].map(p => cam(p[0], p[1], z))), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); F.rect(Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); }); F.clip("evenodd");
  F.lineCap = F.lineJoin = "round";
  for (const q of L.lanes) for (const [c, w] of [["rgba(255,255,255,.85)", 7], ["#2FD08C", 4]]) { F.strokeStyle = c; F.lineWidth = w; for (let i = 0; i + 3 < q.length; i += 2) { const s = seg([q[i], q[i + 1], 0], [q[i + 2], q[i + 3], 0]); if (s && s.every(p => Math.abs(p[0]) < 9000)) { F.beginPath(); F.moveTo(s[0][0], s[0][1]); F.lineTo(s[1][0], s[1][1]); F.stroke(); } } }
  if (far > 1.2) {
    const S = strip(L.plan, .95, 2.45).map(q => q.filter(p => p[0] > 1.4)), k = Math.max(2, Math.ceil(S[0].length * grow));
    F.beginPath(); S[0].slice(0, k).forEach((p, i) => { const c = cam(p[0], p[1], 0); i ? F.lineTo(c[0], c[1]) : F.moveTo(c[0], c[1]); }); S[1].slice(0, k).reverse().forEach(p => { const c = cam(p[0], p[1], 0); F.lineTo(c[0], c[1]); }); F.closePath(); F.fillStyle = "rgba(255,130,32,.68)"; F.fill();
  }
  F.restore();
  [...L.ob].sort((a, b) => b[1] - a[1]).forEach(o => {
    const c = box(o), E = []; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; E.push([[...c[i], 0], [...c[j], 0]], [[...c[i], o[7]], [...c[j], o[7]]], [[...c[i], 0], [...c[i], o[7]]]); }
    const S = E.map(e => seg(...e)).filter(Boolean); for (const [col, w] of [["rgba(255,255,255,.9)", 6], [KD[o[0]], 3.4]]) { F.strokeStyle = col; F.lineWidth = w; F.beginPath(); for (const s of S) { F.moveTo(s[0][0], s[0][1]); F.lineTo(s[1][0], s[1][1]); } F.stroke(); }
  });
}
function fitBev() { const r = bev.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); const w = Math.round(r.width * k), g = Math.round(r.height * k); if (w && (bev.width !== w || bev.height !== g)) { bev.width = w; bev.height = g; } return k; }
/* the world around the car seen from above, drawn into context g with the car at (cx, cy), s pixels per metre */
function ground(g, W, H, cx, cy, s, k, n, p, age) {
  const L = D.looks[n], c = Math.cos(p[3]), q = Math.sin(p[3]), M = D.maps; let j = 0; while (j < M.length - 1 && M[j + 1][0] <= t + 1e-6) j++;
  const scr = (x, y) => { const dx = x - p[1], dy = y - p[2]; return [cx + (-q * dx + c * dy) * s, cy - (c * dx + q * dy) * s]; };
  const at = (x, y) => scr(...wld(L.p, x, y)), path = (P, close) => { g.beginPath(); P.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); if (close) g.closePath(); };
  g.globalAlpha = 1; g.fillStyle = "#10142A"; g.fillRect(0, 0, W, H);
  const map = (m, al) => { const im = pics.b[m]; if (!im?.complete || !im.naturalWidth) return; const Q = M[m], [u, v] = scr(Q[1], Q[2]); g.save(); g.globalAlpha = al; g.globalCompositeOperation = "lighten"; g.translate(u, v); g.rotate(Q[3] - p[3]); g.scale(s / 6, s / 6); g.drawImage(im, -150, -300); g.restore(); };
  const f = still || !j ? 1 : Math.min(1, (t - M[j][0]) / .2); if (f < 1) map(j - 1, 1 - f); map(j, f);
  g.lineCap = g.lineJoin = "round";
  if (ink) { g.strokeStyle = "rgba(47,208,140,.9)"; g.lineWidth = 2 * k; for (const l of L.lanes) { const P = []; for (let i = 0; i + 1 < l.length; i += 2) P.push(at(l[i], l[i + 1])); path(P); g.stroke(); } }
  g.setLineDash([5 * k, 6 * k]); g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.6 * k; path(L.route.map(v => at(...v))); g.stroke(); g.setLineDash([]);
  if (ink) {
    const S = strip(L.plan, .95), a = still ? 1 : Math.min(1, age / .35), m = Math.max(2, Math.ceil(S[0].length * a)); path([...S[0].slice(0, m), ...S[1].slice(0, m).reverse()].map(v => at(...v)), 1); g.fillStyle = "rgba(255,130,32,.72)"; g.fill();
    const dt = t - L.t, al = Math.max(0, Math.min(1, (1.7 - dt) / .7));      // boxes are the agent's guess: they fade when no new look confirms them
    if (al > 0) { g.globalAlpha = al; for (const o of L.ob) { const P = box(o, dt).map(v => at(...v)); path(P, 1); g.fillStyle = KD[o[0]] + "55"; g.fill(); g.strokeStyle = KD[o[0]]; g.lineWidth = 2.2 * k; g.stroke(); } g.globalAlpha = 1; }
  }
}
function drawBev(n, p, age) {
  const k = fitBev(), W = bev.width, H = bev.height, s = H / 46, cx = W / 2, cy = H * .73;
  ground(B, W, H, cx, cy, s, k, n, p, age);
  B.strokeStyle = "rgba(255,255,255,.07)"; B.lineWidth = k; for (const r of [10, 20, 30]) { B.beginPath(); B.arc(cx, cy, r * s, 0, 7); B.stroke(); }
  if (age < .7 && !still) { B.strokeStyle = `rgba(255,255,255,${.55 * (1 - age / .7)})`; B.lineWidth = 3 * k; B.beginPath(); B.arc(cx, cy, (2 + age * 40) * s, 0, 7); B.stroke(); }
  const rr = (x, y, w, g, r) => { B.beginPath(); B.roundRect(x * s, y * s, w * s, g * s, r * s); };
  B.save(); B.translate(cx, cy); B.strokeStyle = "#151A2E"; B.lineWidth = 2.4 * k; B.fillStyle = "#fff"; rr(-1.05, -2.5, 2.1, 5, .7); B.fill(); B.stroke(); B.fillStyle = "#BFE0FF"; rr(-.8, -1.3, 1.6, .95, .25); B.fill(); rr(-.7, 1.35, 1.4, .5, .2); B.fill(); B.fillStyle = "#2743D2"; B.beginPath(); B.arc(0, .35, .42 * s, 0, 7); B.fill(); B.restore();
}

/* Between two far-apart looks there is no camera image. The car then drives on its plan, and the page follows it from behind over the recorded LiDAR maps. */
const off = document.createElement("canvas"), O = off.getContext("2d"), OS = 14; off.width = 50 * OS; off.height = 58 * OS;
const CB = 10, CH = 6.2, CP = 20 * Math.PI / 180, CF = FW * .82, cp = Math.cos(CP), sp = Math.sin(CP);
const eye3 = (x, y, z) => { const X = x + CB, Z = z - CH, d = X * cp - Z * sp; return [FW / 2 - CF * y / d, FH * .47 - CF * (X * sp + Z * cp) / d]; };
function chase(n, p, age, al) {
  ground(O, off.width, off.height, off.width / 2, 48 * OS, OS, 2, n, p, age);
  F.save(); F.globalAlpha = al; F.fillStyle = "#10142A"; F.fillRect(0, 0, FW, FH);
  for (let y = 0; y < FH; y += 2) {
    const a = CP + Math.atan((y - FH * .47) / CF); if (a < .02) continue;
    const X = CH / Math.tan(a) - CB; if (X > 47 || X < -9) continue;
    const w = FW * ((X + CB) * cp + CH * sp) / CF * OS;
    F.globalAlpha = al * Math.min(1, (47 - X) / 14); F.drawImage(off, off.width / 2 - w / 2, (48 - X) * OS, w, 1.5, 0, y, FW, 2.6);
  }
  F.globalAlpha = al; F.lineJoin = "round"; F.strokeStyle = "#151A2E"; F.lineWidth = 4;
  const face = (P, col) => { F.beginPath(); P.forEach((q, i) => { const v = eye3(...q); i ? F.lineTo(...v) : F.moveTo(...v); }); F.closePath(); F.fillStyle = col; F.fill(); F.stroke(); };
  const slab = (x0, x1, w, z0, z1, top, back, u = 0) => { face([[x0, w, z0], [x0, -w, z0], [x0 + u, -w + u * .3, z1], [x0 + u, w - u * .3, z1]], back); face([[x0 + u, w - u * .3, z1], [x0 + u, -w + u * .3, z1], [x1 - u, -w + u * .3, z1], [x1 - u, w - u * .3, z1]], top); };
  slab(-2.4, 2.4, .98, .3, .95, "#FFFFFF", "#D9DEEC"); slab(-1.9, 1.1, .84, .95, 1.5, "#EEF1F8", "#9CCBF5", .45);
  for (const y of [.72, -.72]) face([[-2.41, y + .17, .72], [-2.41, y - .17, .72], [-2.41, y - .17, .86], [-2.41, y + .17, .86]], "#FF4B4F");
  F.restore();
}
function gap(n) {                                                             // 0 = camera image, 1 = follow the car
  const L = D.looks[n], N = D.looks[n + 1], T1 = N ? N.t : D.end; if (T1 - L.t < 1.1) return 0;
  const a = pose(L.t), b = pose(T1); if (Math.hypot(a[1] - b[1], a[2] - b[2]) < 2) return 0;
  return Math.max(0, Math.min(1, (t - L.t - .55) / .35, N ? (T1 - t) / .12 : 1));
}

/* ---- dashboard */
const dial = $("#needle"), coach = $("#live-bot");
function hud(n, p) {
  $("#mph").textContent = Math.abs(p[4]).toFixed(1); dial.style.strokeDashoffset = 100 - Math.min(1, Math.abs(p[4]) / 14) * 100; range.value = t; $("#head").style.left = t / D.end * 100 + "%";
  if (n === look) return; look = n; since = performance.now();
  const L = D.looks[n]; for (const k in skills) skills[k].classList.toggle("on", k === L.skill);
  $("#lamp").dataset.c = L.light; $("#looks").textContent = n + 1; $("#looks").nextSibling.textContent = n ? " looks" : " look"; $("#fixes").textContent = D.looks.slice(0, n + 1).filter(q => q.fix).length;
  const R = $("#rep"); R.textContent = L.rep || "Plan passes"; R.className = L.rep ? "bad" : "ok"; $("#words").textContent = "“" + L.say + "”";
  const eye = coach.querySelector("g"); if (eye) { eye.classList.toggle("oops", !!L.rep); eye.classList.toggle("happy", !L.rep && L.skill === "follow" && p[4] > 6); }
}
function paint() {
  if (!D) return; const p = pose(t); let n = 0; while (n < D.looks.length - 1 && D.looks[n + 1].t <= t + 1e-6) n++;
  hud(n, p); const age = playing || performance.now() - since < 900 ? (performance.now() - since) / 1000 : 9; drawFront(n, age); const w = gap(n); if (w > 0) chase(n, p, age, w); $("#between").style.opacity = w; drawBev(n, p, age);
}
let on = false; const wake = () => { if (!on && vis && playing) { on = true; last = performance.now(); requestAnimationFrame(frame); } };
function frame(now) {
  if (!vis || !playing) { on = false; paint(); return; }
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (D && !root.classList.contains("loading")) {
    if (t < D.end) t = Math.min(D.end, t + dt * rate); else if ((hold += dt) > 1.3) { if (touched) { t = 0; hold = 0; } else { open((I + 1) % LIST.length); } }
    paint();
  }
  requestAnimationFrame(frame);
}
new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis && I < 0) open(0); wake(); }, { rootMargin: "120px" }).observe($(".cockpit"));
addEventListener("resize", () => paint()); icon();
window.__live = { seek: v => { playing = false; icon(); t = v; paint(); }, open, state: () => ({ id: LIST[I]?.id, t, look, n: D?.looks.length, on, playing }) };
})();
