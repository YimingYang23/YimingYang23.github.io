/* Ranked leaderboard of NAVSIM navtest results (paper Table 1). Numbers are copied from the paper; "*" marks EPDMS
   values evaluated before the official human-filter fix in NAVSIM v2 (2-5 points lower). */
(function () {
  var FAM = [
    { key: 'e2e', name: 'End-to-end planner', cls: 'f-e2e' },
    { key: 'wm', name: 'World-model planner', cls: 'f-wm' },
    { key: 'head', name: 'VLA + planning head', cls: 'f-head' },
    { key: 'ar', name: 'Autoregressive VLA', cls: 'f-ar' }
  ];
  // [name, family, input, VLM size, PDMS, EPDMS, epdms evaluated before the fix]
  var ROWS = [
    ['TransFuser', 'e2e', '3Cam+L', '–', 84.0, 76.7, 1],
    ['DiffusionDrive', 'e2e', '3Cam+L', '–', 88.1, 84.5, 1],
    ['Hydra-MDP++', 'e2e', '3Cam', '–', 91.0, 85.1, 1],
    ['iPad', 'e2e', '4Cam', '–', 91.7, 84.1, 1],
    ['DiffusionDriveV2', 'e2e', '3Cam+L', '–', 91.2, 87.5, 0],
    ['SparseDriveV2', 'e2e', '3Cam', '–', 92.0, 90.1, 0],
    ['Centaur', 'e2e', 'Cam+L', '–', 92.1, null, 0],
    ['NaviHydra', 'e2e', 'Cam+L', '–', 92.7, null, 0],
    ['DrivoR', 'e2e', '4Cam', '–', 93.1, null, 0],
    ['DriveSuprim', 'e2e', '3Cam', '–', 93.5, 87.1, 1],
    ['EponaV2', 'wm', '1Cam', '–', 90.4, 88.9, 0],
    ['DriveLaW', 'wm', '1Cam', '–', 89.1, 88.6, 0],
    ['ForeDrive', 'wm', '1Cam', '–', 90.4, 90.6, 0],
    ['DriveFuture', 'wm', '6Cam', '–', 90.7, 89.9, 0],
    ['ReCogDrive', 'head', '3/1Cam', '8B', 90.8, 83.6, 1],
    ['CoWorld-VLA', 'head', '1Cam', '2B', 90.0, 90.0, 0],
    ['DriveVLA-W0', 'head', '1Cam', '8B', 90.2, 86.1, 0],
    ['Qwen-Drive-1.0', 'head', '3Cam', '4B', 90.7, null, 0],
    ['DriveIK', 'head', '3Cam', '0.5B', 92.2, 90.6, 0],
    ['AutoVLA', 'ar', '3Cam', '3B', 89.1, null, 0],
    ['ExploreVLA', 'ar', '1Cam', '1.3B', 90.4, 88.8, 0],
    ['ELF-VLA', 'ar', '1Cam', '8B', 91.0, 87.1, 1],
    ['CAR-VLA-RL', 'ar', '3Cam', '4B', 91.1, 90.3, 0],
    ['LaST-VLA', 'ar', '1Cam', '8B', 91.3, 87.1, 1],
    ['IRR-Drive', 'ar', '8Cam', '4B', 91.3, 89.0, 0],
    ['AutoVLA-D', 'ar', '1Cam', '4B', 92.0, 86.8, 0],
    ['C2R', 'ar', '1Cam', '4B', 92.1, 90.4, 0],
    ['TopoDrive (greedy)', 'ar', '1Cam+L', '2B', 88.8, 86.9, 0],
    ['TopoDrive-Harness', 'ar', '1Cam+L', '2B', 93.8, 92.4, 0]
  ];
  var famOf = {}; FAM.forEach(function (f) { famOf[f.key] = f; });
  var root = document.getElementById('lb');
  var chart = document.getElementById('lb-chart');
  var table = document.getElementById('lb-table');
  var tip = document.getElementById('lb-tip');
  var note = document.getElementById('lb-note');
  var state = { metric: 'pdms', view: 'chart' };

  document.getElementById('lb-legend').innerHTML = FAM.map(function (f) {
    return '<span class="lg"><i class="sw ' + f.cls + '"></i>' + f.name + '</span>';
  }).join('') + '<span class="lg lg-ours"><i class="sw sw-ours"></i>ours: bold, outlined</span>';

  function val(r) { return state.metric === 'pdms' ? r[4] : r[5]; }
  function fmt(v) { return v.toFixed(1); }
  function rows() {
    return ROWS.filter(function (r) { return val(r) != null; })
      .sort(function (a, b) { return val(b) - val(a); });
  }

  function draw() {
    var rs = rows();
    var lo = state.metric === 'pdms' ? 82 : 74, hi = state.metric === 'pdms' ? 95 : 94;
    var ticks = state.metric === 'pdms' ? [84, 88, 92] : [76, 80, 84, 88, 92];
    var html = '<div class="lb-axis">' + ticks.map(function (t) {
      return '<span style="left:' + ((t - lo) / (hi - lo) * 100) + '%">' + t + '</span>';
    }).join('') + '</div>';
    html += rs.map(function (r, i) {
      var v = val(r), f = famOf[r[1]], star = state.metric === 'epdms' && r[6];
      var ours = r[0].indexOf('TopoDrive') === 0;
      return '<div class="lb-row' + (ours ? ' is-ours' : '') + '" tabindex="0" data-i="' + ROWS.indexOf(r) + '">' +
        '<span class="lb-rank">' + (i + 1) + '</span>' +
        '<span class="lb-name">' + r[0] + '</span>' +
        '<span class="lb-track">' + ticks.map(function (t) { return '<i class="grid" style="left:' + ((t - lo) / (hi - lo) * 100) + '%"></i>'; }).join('') +
        '<span class="lb-bar ' + f.cls + '" style="width:' + Math.max(1, (v - lo) / (hi - lo) * 100) + '%"></span></span>' +
        '<span class="lb-val">' + fmt(v) + (star ? '<sup>*</sup>' : '') + '</span></div>';
    }).join('');
    chart.innerHTML = html;
    chart.setAttribute('aria-label', 'Ranked bar chart of navtest ' + (state.metric === 'pdms' ? 'PDMS' : 'EPDMS') + ', ' + rs.length + ' methods; best is ' + rs[0][0] + ' at ' + fmt(val(rs[0])));

    table.innerHTML = '<table class="tbl"><thead><tr><th>#</th><th>Method</th><th>Family</th><th>Input</th><th>VLM</th><th>' +
      (state.metric === 'pdms' ? 'PDMS' : 'EPDMS') + '</th></tr></thead><tbody>' + rs.map(function (r, i) {
        var star = state.metric === 'epdms' && r[6];
        return '<tr' + (r[0].indexOf('TopoDrive') === 0 ? ' class="ours"' : '') + '><td>' + (i + 1) + '</td><td>' + r[0] + '</td><td>' +
          famOf[r[1]].name + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + fmt(val(r)) + (star ? '<sup>*</sup>' : '') + '</td></tr>';
      }).join('') + '</tbody></table>';

    note.innerHTML = state.metric === 'pdms'
      ? 'NAVSIM v1.1 PDMS on navtest (12,146 frames), single output per frame. Numbers as reported by each paper.'
      : 'NAVSIM v2 EPDMS on navtest. <sup>*</sup>Evaluated before the official human-filter fix, which raises EPDMS by 2–5 points and leaves the sub-scores unchanged. Methods without a reported EPDMS are omitted.';
  }

  function showTip(row, x, y) {
    var r = ROWS[+row.getAttribute('data-i')];
    var star = state.metric === 'epdms' && r[6];
    tip.innerHTML = '<b>' + r[0] + '</b><span>' + famOf[r[1]].name + '</span><span>Input ' + r[2] + (r[3] !== '–' ? ' · VLM ' + r[3] : '') + '</span>' +
      '<span>PDMS ' + fmt(r[4]) + (r[5] != null ? ' · EPDMS ' + fmt(r[5]) + (r[6] ? '*' : '') : '') + '</span>';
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
