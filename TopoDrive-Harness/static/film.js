// Video section: highlight cut or the full narrated film. The full film is served as several parts (each file stays
// small for GitHub Pages); the chapter list and clock use the film's global time and switch parts as needed.
(function () {
  var film = document.getElementById('film');
  if (!film) return;
  var V = 'static/video/';
  var SHORT = { src: V + 'topodrive_harness_highlight.mp4', poster: V + 'poster.jpg' };
  // [file, duration in s] from the encoder's frame counts
  var PARTS = [
    ['topodrive_harness_full_0.mp4', 473.042],
    ['topodrive_harness_full_1.mp4', 446.083],
    ['topodrive_harness_full_2.mp4', 447.625],
    ['topodrive_harness_full_3.mp4', 237.583]
  ];
  var FULL_POSTER = V + 'poster_full.jpg';
  var GROUPS = { 0: '', 1: 'Part 1 · The model', 2: 'Part 2 · The harness', 3: 'Part 3 · Real-scene demos' };
  // [title, start in s, part of the story] from the film's chapters.json ("Part N" title cards folded into groups)
  var CH = [
    ['Opening', 0, 0], ['The driving problem', 14, 0],
    ['Input: one photo + one LiDAR bird’s-eye view', 74.08, 1],
    ['Static and dynamic points in the BEV', 109.08, 1],
    ['Topology CoT: drawing the scene with tokens', 158.17, 1],
    ['Seven kinds of topology CoT tokens', 202.71, 1],
    ['A real topology CoT', 284.46, 1],
    ['Soft CE: closer is better', 331.67, 1],
    ['The trajectory is tokens too', 372.08, 1],
    ['Training: learn to write, then practise driving', 404.17, 1],
    ['The good answer is often among the candidates', 446.08, 1],
    ['A trajectory that doesn’t work', 485.75, 2],
    ['What DriveHarness does', 510.12, 2],
    ['Where the checks come from', 563.21, 2],
    ['Step 1: think of more paths', 614.75, 2],
    ['Versus k-means multi-modal methods', 684.5, 2],
    ['How fast is that car? LiDAR from 0.5 s ago', 744.29, 2],
    ['Check: collision', 793.08, 2],
    ['Check: gap to the car ahead', 823.29, 2],
    ['Check: leaving the road', 874.46, 2],
    ['Check: wrong-way driving', 919.12, 2],
    ['Check: can the car follow it', 970.5, 2],
    ['Check: does it go far enough', 997.12, 2],
    ['Check: red light', 1029.58, 2],
    ['Check: lane centre', 1074.79, 2],
    ['Check: smooth and consistent', 1114.42, 2],
    ['Step 3: how the scorer is learned', 1157.33, 2],
    ['Versus a black-box scorer', 1215.12, 2],
    ['Step 3: score and pick one', 1245.58, 2],
    ['Core idea: factors become skills', 1267.79, 2],
    ['It can also pick wrong', 1322.04, 2],
    ['How much each part contributes', 1336.58, 2],
    ['Results: PDMS', 1366.75, 2],
    ['Head to head: autoregressive VLAs', 1386.75, 2],
    ['Results: EPDMS (NAVSIM v2)', 1405.5, 2],
    ['The topology CoT while driving', 1450.5, 3],
    ['Off-road rescue', 1482.62, 3],
    ['Collision rescue', 1507.17, 3],
    ['Safe distance', 1535.92, 3],
    ['Going further', 1559, 3],
    ['Ending', 1585, 3]
  ];
  var OFF = [], acc = 0;
  PARTS.forEach(function (p) { OFF.push(acc); acc += p[1]; });
  var TOTAL = acc;

  var sw = document.getElementById('film-switch');
  var list = document.getElementById('chapters');
  var wrap = document.getElementById('video-wrap');
  var clock = document.getElementById('film-clock');
  var mode = 'short', part = 0, pendingSeek = null, btns = [];

  function mmss(t) { t = Math.max(0, Math.floor(t)); var m = Math.floor(t / 60), s = t % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function partOf(t) { var k = 0; for (var i = 0; i < OFF.length; i++) if (t >= OFF[i] - 0.05) k = i; return k; }
  function globalTime() { return OFF[part] + (film.currentTime || 0); }

  // chapter list
  var lastGroup = -1;
  CH.forEach(function (c, i) {
    if (c[2] !== lastGroup && GROUPS[c[2]]) {
      var h = document.createElement('p'); h.className = 'ch-group'; h.textContent = GROUPS[c[2]]; list.appendChild(h);
    }
    lastGroup = c[2];
    var b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<span class="ch-t">' + mmss(c[1]) + '</span><span class="ch-n"></span>';
    b.querySelector('.ch-n').textContent = c[0];
    b.addEventListener('click', function () { seekGlobal(c[1], true); });
    list.appendChild(b); btns.push(b);
  });

  function load(src, poster, autoplay) {
    film.pause();
    film.setAttribute('poster', poster);
    film.src = src;
    film.load();
    if (autoplay) film.play().catch(function () {});
  }
  function seekGlobal(t, play) {
    if (mode !== 'full') setMode('full');
    var k = partOf(t), local = t - OFF[k];
    if (k !== part || !film.currentSrc || film.currentSrc.indexOf(PARTS[k][0]) < 0) {
      part = k; pendingSeek = local;
      load(V + PARTS[k][0], FULL_POSTER, play);
    } else {
      film.currentTime = local;
      if (play) film.play().catch(function () {});
    }
  }
  function setMode(m) {
    mode = m;
    Array.prototype.forEach.call(sw.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-v') === m));
    });
    list.hidden = clock.hidden = m !== 'full';
    wrap.classList.toggle('with-chapters', m === 'full');
    fitList();
    if (m === 'short') { part = 0; load(SHORT.src, SHORT.poster, false); }
    else { part = 0; pendingSeek = null; load(V + PARTS[0][0], FULL_POSTER, false); }
    tick();
  }
  function tick() {
    if (mode !== 'full') return;
    var g = globalTime();
    clock.textContent = mmss(g) + ' / ' + mmss(TOTAL);
    var cur = 0;
    for (var i = 0; i < CH.length; i++) if (g >= CH[i][1] - 0.05) cur = i;
    btns.forEach(function (b, i) {
      var on = i === cur;
      if (on !== b.classList.contains('on')) {
        b.classList.toggle('on', on);
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
        if (on && !list.hidden) {
          var top = b.offsetTop - list.offsetTop, h = list.clientHeight;
          if (top < list.scrollTop || top > list.scrollTop + h - b.offsetHeight) list.scrollTop = top - h / 3;
        }
      }
    });
  }

  // chapter list as tall as the player beside it (below it on narrow screens, where CSS caps it)
  function fitList() {
    list.style.maxHeight = (mode === 'full' && innerWidth > 860) ? film.parentNode.offsetHeight + 'px' : '';
  }
  if (window.ResizeObserver) new ResizeObserver(fitList).observe(film.parentNode);
  window.addEventListener('resize', fitList);

  film.addEventListener('loadedmetadata', function () {
    if (pendingSeek !== null) { film.currentTime = pendingSeek; pendingSeek = null; }
  });
  film.addEventListener('timeupdate', tick);
  film.addEventListener('seeked', tick);
  film.addEventListener('ended', function () {
    if (mode === 'full' && part < PARTS.length - 1) {
      part += 1; pendingSeek = 0;
      load(V + PARTS[part][0], FULL_POSTER, true);
    }
  });
  film.addEventListener('error', function () {
    if (mode !== 'short') return;
    var box = film.parentNode;
    box.classList.add('pending');
    box.innerHTML = '<img src="' + SHORT.poster + '" alt="Video still"><span class="pending-tag">Video coming soon</span>';
  });
  sw.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b && b.getAttribute('data-v') !== mode) setMode(b.getAttribute('data-v'));
  });
  sw.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var m = mode === 'short' ? 'full' : 'short';
    setMode(m);
    sw.querySelector('[data-v="' + m + '"]').focus();
    e.preventDefault();
  });
})();
