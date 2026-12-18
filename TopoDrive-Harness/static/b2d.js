/* Ranked closed-loop results on Bench2Drive V0.0.4 (220 evaluation routes, CARLA 0.9.15), paper App. I.
   Other methods: official V0.0.4 release (Bench2Drive README), AgentMoT from its paper (arXiv 2611.30389).
   Ours: one run of every route; ability mean from the official ability script. */
(function () {
  var FAM = [
    { key: 'e2e', name: 'End-to-end planner', cls: 'f-e2e' },
    { key: 'vla', name: 'Driving VLA', cls: 'f-ar' }
  ];
  // [name, family, DS, SR, multi-ability mean (null = not reported)]
  var ROWS = [
    ['AD-MLP', 'e2e', 35.39, 0.00, 9.07],
    ['VAD', 'e2e', 38.65, 17.27, 19.30],
    ['UniAD', 'e2e', 38.69, 19.09, 20.87],
    ['TCP', 'e2e', 51.44, 26.36, 37.10],
    ['ThinkTwice', 'e2e', 52.84, 27.73, 40.09],
    ['DriveAdapter', 'e2e', 54.96, 30.45, 43.08],
    ['DriveTransformer', 'e2e', 60.20, 35.91, 36.05],
    ['LEAD', 'e2e', 95.59, 87.28, 81.84],
    ['Drive-π0', 'vla', 69.71, 45.91, 47.52],
    ['SimLingo', 'vla', 86.55, 70.45, 71.34],
    ['AgentMoT', 'vla', 92.33, 82.73, 84.79],
    ['TopoDrive (greedy)', 'vla', 70.35, 46.82, 49.52],
    ['TopoDrive-Harness', 'vla', 94.93, 88.64, 85.25]
  ];
  var MET = {
    ds: { col: 2, name: 'Driving Score', lo: 30, hi: 100, ticks: [40, 60, 80, 100] },
    sr: { col: 3, name: 'Success Rate (%)', lo: 0, hi: 100, ticks: [25, 50, 75, 100] },
    ab: { col: 4, name: 'Multi-ability mean (%)', lo: 0, hi: 100, ticks: [25, 50, 75, 100] }
  };
  var famOf = {}; FAM.forEach(function (f) { famOf[f.key] = f; });
  var root = document.getElementById('b2d');
  if (!root) return;
  var chart = document.getElementById('b2d-chart');
  var table = document.getElementById('b2d-table');
  var tip = document.getElementById('b2d-tip');
  var note = document.getElementById('b2d-note');
  var state = { metric: 'ds', view: 'chart' };

  document.getElementById('b2d-legend').innerHTML = FAM.map(function (f) {
    return '<span class="lg"><i class="sw ' + f.cls + '"></i>' + f.name + '</span>';
  }).join('') + '<span class="lg lg-ours"><i class="sw sw-ours"></i>ours: bold, outlined</span>';

  function m() { return MET[state.metric]; }
  function val(r) { return r[m().col]; }
  function fmt(v) { return v.toFixed(2); }
  function isOurs(r) { return r[0].indexOf('TopoDrive') === 0; }
  function rows() {
    return ROWS.filter(function (r) { return val(r) != null; }).sort(function (a, b) { return val(b) - val(a); });
  }

  function draw() {
    var rs = rows(), M = m(), lo = M.lo, hi = M.hi;
    var pos = function (t) { return (t - lo) / (hi - lo) * 100; };
    var html = '<div class="lb-axis">' + M.ticks.map(function (t) {
      return '<span style="left:' + pos(t) + '%">' + t + '</span>';
    }).join('') + '</div>';
    html += rs.map(function (r, i) {
      var v = val(r), f = famOf[r[1]];
      return '<div class="lb-row' + (isOurs(r) ? ' is-ours' : '') + '" tabindex="0" data-i="' + ROWS.indexOf(r) + '">' +
        '<span class="lb-rank">' + (i + 1) + '</span>' +
        '<span class="lb-name">' + r[0] + '</span>' +
        '<span class="lb-track">' + M.ticks.map(function (t) { return '<i class="grid" style="left:' + pos(t) + '%"></i>'; }).join('') +
        '<span class="lb-bar ' + f.cls + '" style="width:' + Math.max(1, pos(v)) + '%"></span></span>' +
        '<span class="lb-val">' + fmt(v) + '</span></div>';
    }).join('');
    chart.innerHTML = html;
    chart.setAttribute('aria-label', 'Ranked bar chart of Bench2Drive V0.0.4 ' + M.name + ', ' + rs.length + ' methods; best is ' + rs[0][0] + ' at ' + fmt(val(rs[0])));

    table.innerHTML = '<table class="tbl"><thead><tr><th>#</th><th>Method</th><th>Family</th><th>DS</th><th>SR (%)</th><th>Ability mean (%)</th></tr></thead><tbody>' +
      rs.map(function (r, i) {
        return '<tr' + (isOurs(r) ? ' class="ours"' : '') + '><td>' + (i + 1) + '</td><td>' + r[0] + '</td><td>' + famOf[r[1]].name +
          '</td><td>' + fmt(r[2]) + '</td><td>' + fmt(r[3]) + '</td><td>' + (r[4] == null ? '–' : fmt(r[4])) + '</td></tr>';
      }).join('') + '</tbody></table>';

    note.innerHTML = 'Bench2Drive V0.0.4, 220 evaluation routes, CARLA 0.9.15. Other methods as in the official V0.0.4 release; ' +
      'AgentMoT from its paper. Ours: the same frozen TopoDrive model with and without the harness, one run of every route.';
  }

  function showTip(row, x, y) {
    var r = ROWS[+row.getAttribute('data-i')];
    tip.innerHTML = '<b>' + r[0] + '</b><span>' + famOf[r[1]].name + '</span>' +
      '<span>DS ' + fmt(r[2]) + ' · SR ' + fmt(r[3]) + '%' + (r[4] != null ? ' · ability ' + fmt(r[4]) + '%' : '') + '</span>';
    tip.hidden = false;
    var box = root.getBoundingClientRect();
    var tx = Math.min(x - box.left + 14, box.width - tip.offsetWidth - 8);
    tip.style.left = Math.max(8, tx) + 'px';
    tip.style.top = (y - box.top + 14) + 'px';
  }
  chart.addEventListener('mousemove', function (e) {
    var row = e.target.closest('.lb-row');
    if (row) showTip(row, e.clientX, e.clientY); else tip.hidden = true;
  });
  chart.addEventListener('mouseleave', function () { tip.hidden = true; });
  chart.addEventListener('focusin', function (e) {
    var row = e.target.closest('.lb-row');
    if (row) { var b = row.getBoundingClientRect(); showTip(row, b.left + b.width * 0.6, b.top + b.height / 2); }
  });
  chart.addEventListener('focusout', function () { tip.hidden = true; });

  root.querySelectorAll('[data-metric],[data-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.hasAttribute('data-metric') ? 'metric' : 'view';
      state[k] = btn.getAttribute('data-' + k);
      root.querySelectorAll('[data-' + k + ']').forEach(function (b) { b.setAttribute('aria-checked', b === btn ? 'true' : 'false'); });
      chart.hidden = state.view !== 'chart';
      table.hidden = state.view !== 'table';
      draw();
    });
  });
  draw();
})();
