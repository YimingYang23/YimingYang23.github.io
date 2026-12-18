/* Bench2Drive closed-loop skills: what each action skill does, when it fires, what it changed on the 220 routes, and a
   real route from the reported run (animation of the episode + key frames). Numbers: paper App. I, Table "what each
   part of the harness changes". */
(function () {
  var S = {
    obey: { t: 'Obey: lights and stop signs', icon: 'traffic_light',
      what: 'Stop at red and yellow lights and at stop signs exactly at the stop line, then go when it is clear.',
      how: ['Light state from a small classifier on the front image, cross-checked with the CoT',
            'Stop line = the end of the CoT route lane at the junction entry',
            'Memory: a sure red stays red until green is seen, even if the light is hidden for a moment',
            'Roll slowly up to the line; at a stop sign: stop, look, then go'],
      stats: { routes: 115, share: 25.3, sr0: 40.0, sr1: 83.5, fixed: 51 },
      cap: 'Red light ahead: the model plans to drive through (red), the harness holds at the line (green) and goes on green. Greedy model on this route: ran the red light (DS 70); with the harness: DS 100.' },
    cross: { t: 'Cross: junctions and merges', icon: 'agents',
      what: 'At a junction or a merge, wait for a gap in the predicted traffic, then cross in one go.',
      how: ['Agents of the CoT tracked over frames; a per-lane memory of the traffic flow and its speed',
            'Ego start delay and acceleration measured from the logs, so the gap check matches how the car really moves',
            'Once committed, never stop inside the conflict area'],
      stats: { routes: 160, share: 19.1, sr0: 41.9, sr1: 87.5, fixed: 75 },
      cap: 'Unprotected left turn: the harness waits for the oncoming stream, then turns through a gap. Greedy model: collision (DS 60); with the harness: DS 100.' },
    borrow: { t: 'Borrow: pass a blocked lane', icon: 'road',
      what: 'Pass an accident, a parked car or road works through the neighbouring or oncoming lane, then return.',
      how: ['Blocked lane from static CoT objects and the LiDAR BEV',
            'Oncoming lane checked with far LiDAR returns beyond the BEV',
            'Same motion model as the checks, so a pass that starts can finish; back up first if too close'],
      stats: { routes: 67, share: 18.4, sr0: 35.8, sr1: 91.0, fixed: 38 },
      cap: 'Accident on a two-way road: wait until the oncoming lane is clear, pass, return to the own lane. Greedy model: collisions (DS 21.6); with the harness: DS 100.' },
    yield_: { t: 'Yield: pedestrians, ambulances, fast traffic', icon: 'crosswalk',
      what: 'Give way to pedestrians and cyclists, to emergency vehicles and to fast traffic from behind.',
      how: ['A pedestrian seen near the path stops the car before it; a walker seen once is remembered for 3 s',
            'An ambulance behind: move aside to the lane edge and let it pass'],
      stats: { routes: 34, share: 0.9, sr0: 52.9, sr1: 88.2, fixed: 12 },
      cap: 'Turning across a crossing: the harness stops for the walker, then the model\'s plan continues. Greedy model: collisions (DS 36); with the harness: DS 100.' },
    recover: { t: 'Recover: leave a stand-still', icon: 'execution',
      what: 'Leave a stand-still that no rule explains: the car stopped, nothing blocks its lane any more, and it still does not move.',
      how: ['Triggers only when no light, stop line, gap or pedestrian explains the wait',
            'Re-plan around the blocker, reverse if wedged, and hand control back after a time limit'],
      stats: { routes: 21, share: 0.6, sr0: 14.3, sr1: 66.7, fixed: 12 },
      cap: 'Stop sign before a blocked intersection: the car keeps standing although nothing explains the wait; the harness restarts it and the model drives on. Greedy model: collision (DS 55.7); with the harness: DS 100.' }
  };
  var order = Array.prototype.map.call(document.querySelectorAll('.b2d-skill'), function (b) { return b.getAttribute('data-k'); });
  var dlg = document.getElementById('b2d-dlg');
  if (!dlg) return;
  var cur = 0;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function show(i) {
    cur = (i + order.length) % order.length;
    var k = order[cur], s = S[k], f = k.replace('_', '');
    document.getElementById('bd-icon').src = 'static/icons/' + s.icon + '.webp';
    document.getElementById('bd-title').textContent = s.t;
    document.getElementById('bd-what').textContent = s.what;
    document.getElementById('bd-how').innerHTML = s.how.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('');
    var st = s.stats;
    document.getElementById('bd-stats').innerHTML =
      '<div><b>' + st.routes + '</b><span>routes where it took control</span></div>' +
      '<div><b>' + st.share.toFixed(1) + '%</b><span>of all plan requests</span></div>' +
      '<div><b>' + st.sr0.toFixed(1) + '→' + st.sr1.toFixed(1) + '%</b><span>success on those routes, greedy → harness</span></div>' +
      '<div><b>' + st.fixed + '</b><span>routes fixed (failed greedy, succeed with the harness)</span></div>';
    var play = document.getElementById('bd-play'), strip = document.getElementById('bd-strip');
    play.src = 'static/b2d/' + f + '_play.webp?v=20261219a'; play.alt = s.t + ': animation of a real route';
    strip.src = 'static/b2d/' + f + '_strip.webp?v=20261219a'; strip.alt = s.t + ': four key frames and the timeline of who drove';
    document.getElementById('bd-cap').textContent = s.cap;
  }
  document.querySelectorAll('.b2d-skill').forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); if (!dlg.open) dlg.showModal(); });
  });
  document.getElementById('bd-prev').addEventListener('click', function () { show(cur - 1); });
  document.getElementById('bd-next').addEventListener('click', function () { show(cur + 1); });
  document.getElementById('bd-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
})();
