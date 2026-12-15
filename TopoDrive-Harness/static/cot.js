/* Interactive scene topology CoT: pick a token type, a record or anything in the picture, and the other two follow.
   Everything is drawn from the decoded tokens in cot_data.js (BEV grid: 0.1 m, ego at u=250, v=500, facing up;
   <TE> boxes: 1/1000 of the camera image). */
(function () {
  var root = document.getElementById('cotx');
  var TOK = window.COT_TOKENS;
  if (!root || !TOK) return;
  var NS = 'http://www.w3.org/2000/svg';
  var SECS = ['TE', 'LANE', 'TOPO', 'OBJ', 'EGO', 'TRAJ'];
  var EX = { TE: 'T0', LANE: 'L11', TOPO: 'L1', OBJ: 'CAR7', EGO: 'L11', TRAJ: 'P8' };
  var STATES = { RED: 'red', GREEN: 'green', YELLOW: 'yellow', UNK: 'unk' };
  var TE_CLS = { C1: 'red', C2: 'green' };
  var isNum = function (t) { return /^-?\d+$/.test(t); };

  /* ---------- parse the token string into records ---------- */
  var recs = [], byKey = {}, cur = null;
  (function () {
    var sec = null, r = null;
    function open(id, i) { r = { sec: sec, id: id, at: [] }; r.key = sec + ':' + id; recs.push(r); byKey[r.key] = r; }
    TOK.forEach(function (t, i) {
      if (SECS.indexOf(t) >= 0) { sec = t; r = null; return; }
      var n = r ? r.at.length : 0, last = r ? TOK[r.at[n - 1]] : '';
      if (sec === 'TE') { if (/^T\d+$/.test(t)) open(t); }
      else if (sec === 'LANE') { if (/^L\d+$/.test(t) && (!r || STATES[last])) open(t); }
      else if (sec === 'TOPO') { if (!r || last === 'E') open(t); }
      else if (sec === 'OBJ') { if (/^(CAR|PED)\d+$/.test(t)) open(t); }
      else if (sec === 'EGO') open(t);
      else if (sec === 'TRAJ') {
        if (t === 'END') open('END');
        else if (!r || n === 3) open('P' + (recs.filter(function (x) { return x.sec === 'TRAJ'; }).length + 1));
      }
      r.at.push(i);
    });
  })();
  function T(r) { return r.at.map(function (i) { return TOK[i]; }); }
  function of(sec) { return recs.filter(function (r) { return r.sec === sec; }); }

  var lanes = {}, succ = {}, ego = of('EGO').map(function (r) { return r.id; });
  of('LANE').forEach(function (r) {
    var t = T(r), p = [];
    for (var i = 1; i + 1 < t.length - 0 && isNum(t[i]); i += 2) p.push([+t[i], +t[i + 1]]);
    lanes[r.id] = { p: p, state: t[t.length - 1] };
  });
  of('TOPO').forEach(function (r) { succ[r.id] = T(r).slice(1, -1); });
  var plan = of('TRAJ').filter(function (r) { return r.id !== 'END'; }).map(function (r) { var t = T(r); return [+t[0], +t[1], +t[2].slice(1)]; });

  /* ---------- words for one record ---------- */
  function m(x) { return Math.abs(x).toFixed(1) + ' m'; }
  function where(u, v) {
    var f = (500 - v) / 10, s = (u - 250) / 10;
    return m(f) + (f >= 0 ? ' ahead' : ' behind') + (Math.abs(s) < 0.05 ? '' : ', ' + m(s) + (s > 0 ? ' right' : ' left'));
  }
  function faces(a) { var b = Math.abs(a); return b <= 30 ? 'facing our way' : b >= 150 ? 'facing towards us' : 'facing ' + (a > 0 ? 'left' : 'right'); }
  function len(p) { for (var d = 0, i = 1; i < p.length; i++) d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return d / 10; }
  function say(r) {
    var t = T(r), L;
    if (r.sec === 'TE') return (TE_CLS[t[1]] === 'green' ? 'Green' : 'Red') + ' light, boxed on the front camera.';
    if (r.sec === 'LANE') {
      L = lanes[r.id];
      return 'Centre line, ' + L.p.length + ' points, ' + Math.round(len(L.p)) + ' m' +
        (L.state === 'UNK' ? '.' : '. The light at its end is ' + STATES[L.state] + '.');
    }
    if (r.sec === 'TOPO') return 'From ' + r.id + ' you can drive on to ' + succ[r.id].join(succ[r.id].length > 2 ? ', ' : ' or ') + '.';
    if (r.sec === 'OBJ') {
      var rel = t.slice(6).filter(function (x) { return lanes[x]; });
      return (r.id.indexOf('PED') === 0 ? 'Pedestrian' : 'Car') + ', ' + where(+t[1], +t[2]) + ', ' + faces(+t[3].slice(1)) +
        (rel.length ? ', on ' + rel.join(' and ') : '') + '.';
    }
    if (r.sec === 'EGO') return r.id === ego[0] ? 'The lane the ego car is on.' : 'Also an ego lane.';
    if (r.id === 'END') return '';
    var k = +r.id.slice(1) - 1, q = plan[k];
    return 'In ' + ((k + 1) / 2).toFixed(1) + ' s: ' + where(q[0], q[1]) + ', turned ' + Math.abs(q[2]) + '° ' + (q[2] > 0 ? 'left' : 'right') + '.';
  }
  /* token groups of one record: [label, first, last, point index] (positions inside the record) */
  function groups(r) {
    var t = T(r), n = t.length, g = [], i;
    if (r.sec === 'TE') return [['ID', 0, 0], [TE_CLS[t[1]] || 'class', 1, 1], ['box centre', 2, 3], ['box size', 4, 5]];
    if (r.sec === 'LANE') {
      g.push(['ID', 0, 0]);
      for (i = 1; i < n - 1; i += 2) g.push(['point ' + (i + 1) / 2, i, i + 1, (i - 1) / 2]);
      g.push(['light', n - 1, n - 1]); return g;
    }
    if (r.sec === 'TOPO') {
      g.push(['from', 0, 0]);
      for (i = 1; i < n - 1; i++) g.push(['to', i, i]);
      g.push(['end', n - 1, n - 1]); return g;
    }
    if (r.sec === 'OBJ') {
      g = [['ID', 0, 0], ['centre', 1, 2], ['heading', 3, 3], ['length · width', 4, 5]];
      for (i = 6; i < n; i++) g.push([lanes[t[i]] ? 'on lane' : 'no lane', i, i]);
      return g;
    }
    if (r.sec === 'EGO') return [['my lane', 0, 0]];
    return [['position', 0, 1], ['heading', 2, 2]];
  }
  function kind(r, j) {
    var t = TOK[r.at[j]];
    if (r.sec === 'EGO') return 'k-ego';
    if (j === 0 && r.sec !== 'TRAJ') return 'k-id' + (r.sec === 'OBJ' ? (t.indexOf('PED') === 0 ? ' k-ped' : ' k-car') : '');
    if (TE_CLS[t] || STATES[t]) return 'k-cls s-' + (TE_CLS[t] || STATES[t]);
    if (t === 'E' || t === 'END') return 'k-cls';
    if (isNum(t)) return 'k-num';
    if (/^A-?\d+$/.test(t)) return 'k-ang';
    if (/^Q\d+$/.test(t)) return 'k-size';
    return 'k-rel';
  }

  /* ---------- draw ---------- */
  function S(tag, at, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function H(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  var bev = root.querySelector('.cx-bev svg'), cam = root.querySelector('.cx-cam svg');
  var els = {};   // drawn element key -> <g>
  function el(key, cls, parent) { var g = S('g', { 'class': 'el ' + cls, 'data-k': key }, parent); els[key] = g; return g; }
  function label(g, x, y, s, anchor) { var t = S('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'class': 'lb' }, g); t.textContent = s; return t; }
  function along(p, f) {
    var d = [0], i;
    for (i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    var s = f * d[d.length - 1];
    for (i = 0; i < p.length - 2 && d[i + 1] <= s; i++);
    var L = Math.max(d[i + 1] - d[i], 1e-6), a = (s - d[i]) / L, tx = (p[i + 1][0] - p[i][0]) / L, ty = (p[i + 1][1] - p[i][1]) / L;
    return { x: p[i][0] + a * (p[i + 1][0] - p[i][0]), y: p[i][1] + a * (p[i + 1][1] - p[i][1]), tx: tx, ty: ty };
  }
  // label places from the paper figure
  var FRAC = { L4: 0.86, L14: 0.78, L11: 0.10 };
  var NUDGE = { L14: [0, 9], L17: [0, 9], L12: [-12, 0], L15: [0, -9], L8: [0, 9], L2: [0, -9], L5: [0, 9], L4: [0, 9], L6: [0, 9],
    L16: [-6, -8], L13: [10, 0], L18: [-16, -6], L0: [-11, 0], L1: [10, 0], L3: [11, 0], L7: [10, 0], L19: [14, 0], L11: [17, 0],
    L9: [12, 0], L10: [12, 0], L20: [-6, 8] };
  var ONUDGE = { CAR4: [-4, -14], CAR1: [-60, -12], CAR8: [-12, -12], CAR2: [-6, -10], CAR3: [-4, -10] };
  function pts(p) { return p.map(function (q) { return q[0] + ',' + q[1]; }).join(' '); }
  function box(u, v, a, l, w) {
    var c = Math.cos(a), s = Math.sin(a);
    return [[l, w], [l, -w], [-l, -w], [-l, w]].map(function (q) {
      var x = q[0] * 5, y = q[1] * 5;
      return [(u - (x * s + y * c)).toFixed(1), (v - (x * c - y * s)).toFixed(1)];
    });
  }

  var gl = S('g', {}, bev), go = S('g', {}, bev), gt = S('g', {}, bev);
  Object.keys(lanes).sort(function (a, b) { return ego.indexOf(a) - ego.indexOf(b); }).forEach(function (id) {
    var L = lanes[id], g = el('LANE:' + id, 'lane' + (ego.indexOf(id) >= 0 ? ' ego' : ''), gl), q = along(L.p, 0.97), n = NUDGE[id] || [0, 0], c, e;
    S('polyline', { points: pts(L.p), 'class': 'hit' }, g);
    S('polyline', { points: pts(L.p), 'class': 'ln' }, g);
    S('polyline', { points: pts(L.p), 'class': 'flow' }, g);
    S('path', { d: 'M' + (q.x + q.tx * 4) + ' ' + (q.y + q.ty * 4) + 'L' + (q.x - q.tx * 5 - q.ty * 4) + ' ' + (q.y - q.ty * 5 + q.tx * 4) +
      'L' + (q.x - q.tx * 5 + q.ty * 4) + ' ' + (q.y - q.ty * 5 - q.tx * 4) + 'Z', 'class': 'ar' }, g);
    e = L.p[L.p.length - 1];
    if (L.state !== 'UNK') S('circle', { cx: e[0], cy: e[1], r: 4.5, 'class': 'light s-' + STATES[L.state] }, g);
    if (succ[id]) S('circle', { cx: e[0], cy: e[1], r: 5, 'class': 'join' }, g);
    c = S('g', { 'class': 'pts' }, g);
    L.p.forEach(function (w) { S('circle', { cx: w[0], cy: w[1], r: 3.6 }, c); });
    c = along(L.p, FRAC[id] || 0.5);
    label(g, c.x + n[0], Math.max(106, Math.min(798, c.y + n[1])) + 4, id);
  });
  of('OBJ').forEach(function (r) {
    var t = T(r), u = +t[1], v = +t[2], ped = r.id.indexOf('PED') === 0, g = el(r.key, ped ? 'obj ped' : 'obj', go), n = ONUDGE[r.id] || [0, 0];
    var a = +t[3].slice(1) * Math.PI / 180, l = Math.max(+t[4].slice(1) / 10, 0.8), w = Math.max(+t[5].slice(1) / 10, 0.8), right = u < 440;
    S('polygon', { points: pts(box(u, v, a, l + 1, w + 1)), 'class': 'hit' }, g);
    S('polygon', { points: pts(box(u, v, a, l, w)), 'class': 'bx' }, g);
    S('path', { d: 'M' + u + ' ' + v + 'l' + (-Math.sin(a) * l * 5) + ' ' + (-Math.cos(a) * l * 5), 'class': 'hd' }, g);
    label(g, u + (right ? 14 : -14) + n[0], Math.max(108, v - 9 + n[1]) + 4, r.id, right ? 'start' : 'end');
  });
  var gp = el('PLAN', 'planline', gt);
  S('polyline', { points: '250,500 ' + pts(plan), 'class': 'under' }, gp);
  S('polyline', { points: '250,500 ' + pts(plan), 'class': 'ln' }, gp);
  plan.forEach(function (q, k) {
    var g = el('TRAJ:P' + (k + 1), 'pose', gt);
    S('circle', { cx: q[0], cy: q[1], r: 8, 'class': 'hit' }, g);
    S('polygon', { points: pts(box(q[0], q[1], q[2] * Math.PI / 180, 4.9, 2.1)), 'class': 'ghost' }, g);
    S('circle', { cx: q[0], cy: q[1], r: 3.4, 'class': 'dot' }, g);
    label(g, q[0] - 12, q[1] + 16, ((k + 1) / 2).toFixed(1) + ' s', 'end');
  });
  S('polygon', { points: pts(box(250, 486, 0, 4.9, 2.1)), 'class': 'egocar' }, bev);
  of('TE').forEach(function (r) {
    var t = T(r), c = [+t[2] * 1.92, +t[3] * 1.08, +t[4] * 1.92, +t[5] * 1.08], g = el(r.key, 'te s-' + (TE_CLS[t[1]] || 'unk'), cam);
    var x = c[0] - c[2] / 2 - 6, y = c[1] - c[3] / 2 - 6, b = { x: x, y: y, width: c[2] + 12, height: c[3] + 12 };
    S('rect', { x: x - 14, y: y - 14, width: c[2] + 40, height: c[3] + 40, 'class': 'hit' }, g);
    S('rect', Object.assign({ 'class': 'under' }, b), g); S('rect', Object.assign({ 'class': 'bx' }, b), g);
    label(g, c[0], y - 14, r.id);
  });

  /* ---------- token stream ---------- */
  var stream = root.querySelector('.cx-stream'), info = root.querySelector('.cx-info'), spans = [], secEls = {}, recEls = {};
  function chip(i, r, j, parent) { var s = H('span', 'tk ' + kind(r, j), parent, TOK[i]); return s; }
  SECS.forEach(function (s) {
    var d = H('div', 'cx-sec', stream), tag = H('span', 'tok t-' + s.toLowerCase(), d, s), b = H('div', 'cx-recs', d);
    secEls[s] = d; spans[TOK.indexOf(s)] = tag;
    of(s).forEach(function (r) {
      var e = H(r.id === 'END' ? 'span' : 'button', 'rec', b);
      if (r.id !== 'END') { e.type = 'button'; e.tabIndex = -1; e.setAttribute('data-k', r.key); }
      r.at.forEach(function (i, j) { spans[i] = chip(i, r, j, e); });
      recEls[r.key] = e;
    });
  });

  /* ---------- state -> picture ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cot .tokcard'));
  var allBtn = root.querySelector('.cx-all'), play = root.querySelector('.cx-play'), count = root.querySelector('.cx-count');
  var sec = null, pin = null, hover = null, shown = null, playing = 0;

  function level(key, r) {   // '', 'on', 'rel', 'hot', 'src', 'dst'
    var s = key.split(':')[0], id = key.split(':')[1];
    if (playing) return shown[key] ? 'on' : 'off';
    if (r) {
      if (r.sec === 'TOPO' && s === 'LANE') { if (id === r.id) return 'src'; if (succ[r.id].indexOf(id) >= 0) return 'dst'; }
      if (r.sec === 'EGO' && s === 'LANE' && id === r.id) return 'hot';
      if (key === r.key) return 'hot';
      if (r.sec === 'OBJ' && s === 'LANE' && T(r).slice(6).indexOf(id) >= 0) return 'rel';
    }
    if (!sec) return r ? 'dim' : 'on';
    if (sec === 'TRAJ' && s !== 'TRAJ') return s === 'PLAN' ? 'on' : s === 'OBJ' ? 'ctx' : 'dim';
    if (sec === 'TOPO') return s === 'LANE' ? 'net' : 'dim';
    if (sec === 'EGO') return s === 'LANE' && ego.indexOf(id) >= 0 ? 'on' : 'dim';
    return s === sec ? 'on' : 'dim';
  }
  function render(scroll) {
    var key = hover || pin, r = key ? byKey[key] : null, k;
    root.setAttribute('data-sec', playing ? 'ALL' : (sec || 'ALL'));
    root.setAttribute('data-view', playing || (!sec && !r) ? 'both' : ((r ? r.sec : sec) === 'TE' ? 'cam' : 'bev'));
    for (k in els) {
      var lv = level(k, r);
      els[k].setAttribute('data-lv', lv);
    }
    cards.forEach(function (c) {
      c.setAttribute('aria-pressed', String(!playing && c.getAttribute('data-s') === sec));
      c.classList.toggle('writing', !!playing && c.getAttribute('data-s') === cur);
    });
    allBtn.hidden = !sec && !pin || !!playing;
    SECS.forEach(function (s) { secEls[s].hidden = !playing && !!sec && s !== sec; });
    for (k in recEls) { recEls[k].classList.toggle('hot', !!r && k === r.key); if (recEls[k].tabIndex !== undefined && recEls[k].type) recEls[k].tabIndex = -1; }
    var t = r && recEls[r.key] && !secEls[r.sec].hidden ? recEls[r.key] : stream.querySelector('.cx-sec:not([hidden]) button.rec');
    if (t) t.tabIndex = 0;
    anatomy(r);
    if (r && scroll) into(recEls[r.key]);
  }
  function into(e) {   // scroll inside the token list only, never the page
    var a = e.getBoundingClientRect(), b = stream.getBoundingClientRect();
    if (a.top < b.top + 4) stream.scrollTop -= b.top - a.top + 12;
    else if (a.bottom > b.bottom - 4) stream.scrollTop += a.bottom - b.bottom + 12;
  }
  var infoKey;
  function anatomy(r) {
    var k = playing ? 'play' : (r ? r.key : 'none');
    if (k === infoKey) return;
    infoKey = k; info.textContent = '';
    if (!r || playing) { H('p', 'cx-say', info, playing ? 'The VLA writes the scene first, then the plan.' : 'Pick a token type above, or point at anything in the picture.');
      var lg = H('div', 'cx-legend', info);
      [['k-id', 'ID'], ['k-cls', 'class'], ['k-num', 'coordinate'], ['k-ang', 'heading'], ['k-size', 'size'], ['k-rel', 'relation']].forEach(function (x) { H('span', 'tk ' + x[0], lg, x[1]); });
      return;
    }
    var row = H('div', 'cx-ana', info);
    groups(r).forEach(function (g) {
      var b = H('span', 'ag', row), c = H('span', 'agt', b);
      for (var j = g[1]; j <= g[2]; j++) chip(r.at[j], r, j, c);
      H('small', '', b, g[0]);
      if (g[3] !== undefined) {
        b.classList.add('pt');
        b.addEventListener('pointerenter', function () { mark(r, g[3], true); });
        b.addEventListener('pointerleave', function () { mark(r, g[3], false); });
      }
    });
    H('p', 'cx-say', info, say(r));
    if (r.sec === 'TRAJ') H('p', 'cx-note', info, 'This first plan turns left although the route goes straight. DriveHarness catches it and drives straight on.');
  }
  function mark(r, i, on) { els['LANE:' + r.id].querySelectorAll('.pts circle')[i].classList.toggle('big', on); }

  function pick(s, key) {
    stop(); sec = s; pin = key || (s ? s + ':' + EX[s] : null); hover = null;
    if (s) stream.scrollTop = 0;
    render(true);
  }
  // an element of the picture -> the record it stands for in the current view
  function recOf(k) {
    var id = k.split(':')[1];
    if (k === 'PLAN') return 'TRAJ:P8';
    if (k.indexOf('LANE:') === 0) {
      if (sec === 'TOPO' && succ[id]) return 'TOPO:' + id;
      if (sec === 'EGO' && ego.indexOf(id) >= 0) return 'EGO:' + id;
    }
    return k;
  }

  cards.forEach(function (c) {
    c.addEventListener('click', function () { var s = c.getAttribute('data-s'); if (sec === s && !playing) pick(null); else pick(s); });
  });
  allBtn.addEventListener('click', function () { pick(null); cards[0].focus({ preventScroll: true }); });
  [bev, cam, stream].forEach(function (box) {
    var inList = box === stream;
    function find(e) { var g = e.target.closest('[data-k]'); return g ? (inList ? g.getAttribute('data-k') : recOf(g.getAttribute('data-k'))) : null; }
    box.addEventListener('pointerover', function (e) {
      if (playing || e.pointerType === 'touch') return;
      var k = find(e);
      if (k !== hover) { hover = k; render(!inList && !!k); }
    });
    box.addEventListener('pointerleave', function () { if (hover) { hover = null; render(!inList); } });
    box.addEventListener('click', function (e) {
      var k = find(e);
      if (!k) return;
      var s = k.split(':')[0];
      if (inList && !sec) { stop(); pin = pin === k ? null : k; hover = null; render(false); }
      else if (s === sec) { pin = k; hover = null; render(!inList); }
      else pick(s, k);
    });
  });
  stream.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    var b = Array.prototype.filter.call(stream.querySelectorAll('button.rec'), function (x) { return !x.closest('[hidden]'); });
    var n = b[b.indexOf(document.activeElement) + d];
    e.preventDefault();
    if (n) { pin = n.getAttribute('data-k'); hover = null; render(true); n.focus({ preventScroll: true }); }
  });

  /* ---------- replay: tokens appear in decoding order, the picture fills in as each record completes ---------- */
  var RATE = 40;   // tokens per second on screen
  function stop() {
    if (!playing) return;
    cancelAnimationFrame(playing); playing = 0; shown = null; cur = null;
    spans.forEach(function (s) { s.classList.remove('wait', 'now'); });
    root.classList.remove('playing'); play.setAttribute('aria-pressed', 'false');
    play.querySelector('span').textContent = 'Watch it being written';
    count.textContent = TOK.length + ' tokens';
  }
  function start() {
    sec = null; pin = hover = null; shown = {}; cur = null; stream.scrollTop = 0;
    var t0 = performance.now(), at = 0, ends = {};
    recs.forEach(function (r) { ends[r.at[r.at.length - 1]] = r; });
    spans.forEach(function (s) { s.classList.add('wait'); });
    root.classList.add('playing'); play.setAttribute('aria-pressed', 'true'); play.querySelector('span').textContent = 'Stop';
    function step(now) {
      var n = Math.min(TOK.length, Math.floor((now - t0) / 1000 * RATE)), dirty = false;
      if (at && n > at) spans[at - 1].classList.remove('now');
      for (; at < n; at++) {
        spans[at].classList.remove('wait');
        if (SECS.indexOf(TOK[at]) >= 0) { cur = TOK[at]; dirty = true; }
        var r = ends[at];
        if (r) { shown[r.key] = 1; if (r.sec === 'TRAJ') shown.PLAN = 1; dirty = true; }
      }
      if (at) { spans[at - 1].classList.add('now'); into(spans[at - 1]); }
      count.textContent = at + ' / ' + TOK.length;
      if (dirty) render(false);
      if (at < TOK.length) playing = requestAnimationFrame(step);
      else { stop(); render(false); }
    }
    playing = requestAnimationFrame(step); render(false);
    if (window.innerWidth <= 860) root.querySelector('.cx-bev').scrollIntoView({ block: 'start' });
  }
  play.addEventListener('click', function () { if (playing) { stop(); render(false); } else start(); });

  count.textContent = TOK.length + ' tokens';
  root.hidden = false;
  render(false);
})();
