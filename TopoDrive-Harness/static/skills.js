/* Skill dialogs: what each DriveHarness skill does, with a real navtest frame from the narrated film. */
(function () {
  var S = {
    resample: { g: 'Draft', t: 'Re-sample the plan',
      what: 'Ask the frozen VLA for more plans, keeping its scene topology CoT fixed.',
      how: ['1 greedy plan + 64 re-samples (32 at each of two temperatures) + 2 consensus plans',
            'Only the trajectory tokens are re-decoded, so every sample builds on the same scene',
            'Best of the 64 re-samples alone would score 97.4 PDMS (oracle)'],
      img: 'resample', cap: 'Blue: the model\'s own re-sampled plans for one navtest frame.' },
    retime: { g: 'Draft', t: 'Re-time',
      what: 'Same path, new speed: every waypoint slides forward or back along the greedy path.',
      how: ['Arc-length scales ×0 (stop), ×0.5, ×0.7, ×0.85, ×1.1, ×1.2',
            'Guards against following too close (slow down) or crawling (speed up)'],
      img: 'retime', cap: 'Six re-timed copies of the greedy plan on the same path.' },
    progress: { g: 'Draft', t: 'Go further',
      what: 'Keep the path shape, drive a bolder speed profile that still respects the scene the CoT wrote.',
      how: ['Accelerate at 0.5–2 m/s² up to the limit; curves capped at 2 m/s² lateral acceleration',
            'Lead car on the route (from <OBJ>) → stop 6 m behind it',
            'Ego lane ends in <RED> → stop at the line'],
      img: 'progress', cap: 'Speed profiles of the go-further candidates; dashed: stop 6 m behind the lead car.' },
    lane_follow: { g: 'Draft', t: 'Follow lane',
      what: 'Drive along the lanes the CoT wrote, in case the greedy plan drifts or picks the wrong lane.',
      how: ['<LANE> + <TOPO> are chained into lane sequences',
            'Each chain is driven at the greedy plan\'s speed, and at 0.7×'],
      img: 'lane_follow', cap: 'Lane chains from the CoT turned into candidate plans.' },
    drivable: { g: 'Check', t: 'Drivable area',
      what: 'Will any corner of the car leave the road? No map is used at drive time.',
      how: ['A U-Net predicts "drivable" for every 0.4 m cell of the LiDAR BEV (IoU 0.93 to map labels)',
            'The 4 car corners are checked every 0.1 s along the plan'],
      img: 'drivable', cap: 'Greedy plan: a corner leaves the road at 4.0 s. Cyan candidate: on road throughout.' },
    collision: { g: 'Check', t: 'Collision',
      what: 'Roll time forward and look for overlap between the ego car and every agent the CoT wrote.',
      how: ['Agents move at their estimated speed; the ego car follows the candidate',
            'Overlap is checked every 0.1 s over 4 s'],
      img: 'collision', cap: 'Greedy plan collides after 3.7 s; the cyan candidate slows down and follows.' },
    agent_motion: { g: 'Check', t: 'Agent speed',
      what: 'How fast is each car? Measured from the LiDAR sweep 0.5 s ago, not guessed.',
      how: ['Take the <OBJ> box; move the old sweep into the current frame with the ego pose',
            'Slide the box back along its heading, count old points every 0.25 m',
            'Peak = where the car was: 2.5 m in 0.5 s → 5.0 m/s → 5.16 m/s after calibration'],
      img: 'agent_motion', cap: 'Old points in the sliding box peak where the car was 0.5 s ago.' },
    ttc: { g: 'Check', t: 'Time to collision',
      what: 'Even without a crash, a plan is too close if, at this pace, a crash is less than 1 s away.',
      how: ['Rollout 1: the lead car keeps its speed', 'Rollout 2: the lead car brakes at 1.5 m/s²',
            'The plan must be far enough in both'],
      img: 'ttc', cap: 'Rollout 1: the greedy plan keeps enough distance while the lead car holds its speed.' },
    braking: { g: 'Check', t: 'Lead car brakes',
      what: 'A slowing lead car is a common cause of TTC failures, so the check assumes it may brake.',
      how: ['Lead car decelerates at 1.5 m/s² in the second rollout',
            'Greedy plan: too close at 3.3 s → fail; cyan candidate eases off early → pass'],
      img: 'braking', cap: 'Both rollouts side by side: only the cyan candidate stays far enough in both.' },
    wrong_way: { g: 'Check', t: 'Wrong way (DDC)',
      what: 'Driving on an opposite-direction lane outside an intersection, as NAVSIM v2 scores it.',
      how: ['A second U-Net on the LiDAR BEV predicts route-direction lanes and intersections',
            'More than 2 m wrong-way within any 1 s halves the score; more than 6 m sets it to 0',
            'Without this check, the DDC sub-score falls from 99.6 to 99.3'],
      img: 'route_lanes', cap: 'Green: lanes in the route direction; amber: the intersection.' },
    traffic_light: { g: 'Check', t: 'Red light',
      what: 'Read straight from the tokens: light → lane light state → stop line → crossed or not.',
      how: ['<TE> boxes the lights in the camera; each <LANE> ends with its light state',
            'The route lane marked <RED> ends at the stop line',
            'Crossing it within 4 s fails'],
      img: 'traffic_light', cap: 'Route lane <L12> ends with <RED>: the original and all 135 candidates stop before the line.' },
    lane_keeping: { g: 'Check', t: 'Lane keeping',
      what: 'Stay near the lane centre; the centreline comes from the CoT, not from a map.',
      how: ['Pick the <LANE><TOPO><EGO> chain that matches the route',
            'More than 0.5 m off for over 2 s in a row fails (NAVSIM v2 rule)'],
      img: 'lane_keeping', cap: 'Distance to the CoT centreline, measured every 0.1 s.' },
    far_enough: { g: 'Check', t: 'Far enough',
      what: 'Too cautious also costs points: how far could the car safely get in 4 s?',
      how: ['Follow the ego lane and its successors from the CoT, stopping for the lead car',
            'Compare each candidate with this reachable distance'],
      img: 'far_enough', cap: 'The go-further candidate raises progress from 0.46 to 0.96; safety terms still pass.' },
    executable: { g: 'Check', t: 'Executable',
      what: 'A real car does not follow waypoints exactly; check the motion it would actually drive.',
      how: ['Same tracker and vehicle model as NAVSIM, from the current speed and steering',
            'Off-road and collision checks are redone on the executed path'],
      img: 'executable', cap: 'White dashes: the executed path, up to 0.69 m from the planned waypoints.' },
    consistency: { g: 'Context', t: 'Consistency',
      what: 'Does this plan continue the one driven a moment ago? NAVSIM v2 scores it (EC).',
      how: ['The last executed plan is kept as memory and compared after 0.5 s',
            'Without memory, EC falls from 87.9 to 46.4 and EPDMS drops by 3.8'],
      img: 'consistency', cap: 'A continues the last plan; B changes its mind and is penalised.' },
    comfort: { g: 'Context', t: 'Comfort',
      what: 'Acceleration and jerk limits, computed in code with the official formula.',
      how: ['Code replica of the official history-comfort check',
            '99.98% agreement with the official scorer on validation frames'],
      img: 'comfort', cap: 'A plan whose acceleration exceeds the limit fails.' },
    memory: { g: 'Context', t: 'Last plan',
      what: 'The context the harness carries from frame to frame: the plan it drove last.',
      how: ['Stored as the rollout of the plan selected at the previous frame',
            'Read by the consistency and comfort checks of every new candidate'],
      img: 'consistency', cap: 'Purple: the plan selected a moment ago, carried into the next frame.' }
  };
  var order = Array.prototype.map.call(document.querySelectorAll('.skill'), function (b) { return b.getAttribute('data-skill'); });
  var dlg = document.getElementById('skill-dlg');
  var cur = 0;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function show(i) {
    cur = (i + order.length) % order.length;
    var k = order[cur], s = S[k], btn = document.querySelector('.skill[data-skill="' + k + '"]');
    document.getElementById('sd-icon').src = btn.querySelector('img').src;
    document.getElementById('sd-group').textContent = s.g;
    document.getElementById('sd-title').textContent = s.t;
    document.getElementById('sd-what').textContent = s.what;
    document.getElementById('sd-how').innerHTML = s.how.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('');
    var im = document.getElementById('sd-img');
    im.src = 'static/skill_frames/' + s.img + '.webp';
    im.alt = s.t + ' example: ' + s.cap;
    document.getElementById('sd-cap').textContent = s.cap;
  }
  document.querySelectorAll('.skill').forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); if (!dlg.open) dlg.showModal(); });
  });
  document.getElementById('sd-prev').addEventListener('click', function () { show(cur - 1); });
  document.getElementById('sd-next').addEventListener('click', function () { show(cur + 1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
})();
