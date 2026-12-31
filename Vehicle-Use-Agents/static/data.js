// written by build_assets.py
window.VUA = {
 "bots": {
  "codex": {
   "w": 392,
   "h": 534,
   "eyes": [
    [
     173,
     148,
     34,
     55
    ],
    [
     251,
     148,
     33,
     55
    ]
   ]
  },
  "claude": {
   "w": 437,
   "h": 504,
   "eyes": [
    [
     164,
     104,
     35,
     35
    ],
    [
     242,
     104,
     34,
     35
    ]
   ]
  },
  "gemini": {
   "w": 401,
   "h": 566,
   "eyes": [
    [
     137,
     127,
     36,
     64
    ],
    [
     230,
     127,
     36,
     64
    ]
   ]
  },
  "meta": {
   "w": 408,
   "h": 540,
   "eyes": [
    [
     139,
     108,
     37,
     58
    ],
    [
     232,
     108,
     38,
     58
    ]
   ]
  },
  "qwen": {
   "w": 391,
   "h": 540,
   "eyes": [
    [
     140,
     128,
     34,
     57
    ],
    [
     219,
     128,
     35,
     57
    ]
   ]
  }
 },
 "hero": {
  "w": 1536,
  "h": 1024,
  "eyes": {
   "claude": [
    [
     572,
     252,
     20,
     22
    ],
    [
     615,
     249,
     20,
     21
    ]
   ],
   "gemini": [
    [
     736,
     243,
     13,
     23
    ],
    [
     770,
     243,
     12,
     23
    ]
   ],
   "codex": [
    [
     929,
     244,
     17,
     34
    ],
    [
     974,
     243,
     17,
     33
    ]
   ]
  }
 },
 "cases": [
  {
   "id": "edge",
   "name": "Road edge",
   "bot": "codex",
   "model": "GPT-6.3 Astra",
   "photo": "m257_perc_photo.webp",
   "after": "m257_photo.webp",
   "first": "m257_z0.webp",
   "last": "m257_z1.webp",
   "code": "The car crosses the road edge on its left side at t = 3.1 s. Margin −0.3 m; the other side has 2.1 m.",
   "agent": "The median edge is real. Eliminate the initial leftward steering and follow the road’s slight rightward alignment, retaining clearance on both sides.",
   "fixed": "Every check passes. The closest edge is now 1.3 m away.",
   "pdms": [
    0.0,
    1.0
   ]
  },
  {
   "id": "collision",
   "name": "Collision",
   "bot": "codex",
   "model": "GPT-6.3 Astra",
   "photo": "a2261_front.webp",
   "first": "a2261_0.webp",
   "last": "a2261_1.webp",
   "code": "Pushed 0.9 s ahead at its current speed, the car hits the merging vehicle (dashed boxes).",
   "agent": "The merging shuttle’s front encroaches into our lane. Brake progressively rather than relying on it straightening or shifting into faster adjacent traffic.",
   "fixed": "No contact any more.",
   "pdms": [
    0.0,
    1.0
   ]
  },
  {
   "id": "centering",
   "name": "Centering",
   "bot": "gemini",
   "model": "Gemini 4 Neon",
   "photo": "a6340_front.webp",
   "first": "a6340_0.webp",
   "last": "a6340_1.webp",
   "code": "At t = 2.8 s the car has only 0.4 m to the road edge on its right, but 2.7 m on the other side.",
   "agent": "The lane drifts slightly left; shifting gently to y=0.4 m at 36 m centers the car in its lane and gives 0.7 m right-curb margin.",
   "fixed": "0.7 m to the curb, and the oncoming car keeps its room.",
   "pdms": [
    0.0,
    1.0
   ]
  },
  {
   "id": "dynamics",
   "name": "Dynamics",
   "bot": "meta",
   "model": "Muse-Glimmer-1.5-30B",
   "photo": "a2427_front.webp",
   "first": "a2427_0.webp",
   "last": "a2427_1.webp",
   "code": "The first 0.5 s runs at 2.9 m/s, but the car moves at 0.3 m/s.",
   "agent": "First pose implied 2.9 m/s from a near-stop; ramp speed and yaw gradually from 0.25 m/s instead.",
   "fixed": "The car now pulls away smoothly.",
   "pdms": [
    0.42,
    1.0
   ]
  }
 ],
 "ratings": {
  "rows": [
   "its plan",
   "20% slower",
   "15% faster",
   "0.4 m left",
   "0.4 m right"
  ],
  "looks": [
   {
    "nc": [
     0.96,
     0.99,
     0.84,
     0.95,
     0.86
    ],
    "dac": [
     0.8,
     0.79,
     0.86,
     1.0,
     0.04
    ],
    "ttc": [
     0.79,
     0.97,
     0.42,
     0.68,
     0.75
    ],
    "ep": [
     0.81,
     0.78,
     0.73,
     0.91,
     0.07
    ],
    "pdms": [
     0.64,
     0.71,
     0.47,
     0.79,
     0.02
    ]
   },
   {
    "nc": [
     0.97,
     1.0,
     0.87,
     0.8,
     0.94
    ],
    "dac": [
     1.0,
     1.0,
     1.0,
     1.0,
     0.36
    ],
    "ttc": [
     0.77,
     0.98,
     0.35,
     0.4,
     0.79
    ],
    "ep": [
     0.94,
     0.93,
     0.87,
     0.76,
     0.48
    ],
    "pdms": [
     0.86,
     0.96,
     0.58,
     0.52,
     0.24
    ]
   },
   {
    "nc": [
     0.99,
     1.0,
     0.95,
     0.87,
     0.97
    ],
    "dac": [
     1.0,
     1.0,
     1.0,
     1.0,
     0.36
    ],
    "ttc": [
     0.92,
     0.99,
     0.66,
     0.58,
     0.89
    ],
    "ep": [
     0.94,
     0.9,
     0.91,
     0.79,
     0.48
    ],
    "pdms": [
     0.93,
     0.95,
     0.78,
     0.64,
     0.26
    ]
   }
  ],
  "why": [
   "The right barrier leaves only 0.5 m clearance. Hold a straighter line for more margin while smoothly matching the minivan’s speed.",
   "The minivan’s advances shorten slightly. Ease toward 6.4 m/s to preserve braking room while maintaining the improved barrier clearance.",
   "Smooth deceleration preserves a 9.0 m following gap despite the slowing minivan, with at least 0.8 m barrier clearance. Keep this plan."
  ]
 },
 "road": [
  {
   "where": "Singapore",
   "set": "NAVSIM",
   "title": "A parked truck blocks the lane",
   "fr": [
    {
     "img": "s_a11112.webp",
     "t": "0 s",
     "v": "5.2 m/s",
     "say": "Move smoothly into the clear right lane"
    },
    {
     "img": "s_a11118.webp",
     "t": "3 s",
     "v": "6.0 m/s",
     "say": "Settle into the right lane"
    },
    {
     "img": "s_a11121.webp",
     "t": "4.5 s",
     "v": "6.4 m/s",
     "say": "Our 3.4 m lane is clear for over 40 m"
    }
   ]
  },
  {
   "where": "USA",
   "set": "NAVSIM",
   "title": "A driver steps out of a stopped car",
   "fr": [
    {
     "img": "s_a2145.webp",
     "t": "0 s",
     "v": "2.9 m/s",
     "say": "easing toward 2.0 m/s"
    },
    {
     "img": "s_a2152.webp",
     "t": "3.5 s",
     "v": "1.6 m/s",
     "say": "brake from 1.6 m/s to rest"
    },
    {
     "img": "s_a2154.webp",
     "t": "4.5 s",
     "v": "0.8 m/s",
     "say": "wait rather than pass the open door"
    }
   ]
  },
  {
   "where": "USA",
   "set": "NAVSIM",
   "title": "A van unloads in a narrow street",
   "fr": [
    {
     "img": "s_a4457.webp",
     "t": "0 s",
     "v": "1.5 m/s",
     "say": "a roughly 3.0 m gap about 10.5 m ahead"
    },
    {
     "img": "s_a4459.webp",
     "t": "1 s",
     "v": "1.7 m/s",
     "say": "insufficient for a comfortable pass"
    },
    {
     "img": "s_a4462.webp",
     "t": "2.5 s",
     "v": "1.0 m/s",
     "say": "gentle braking from 1.0 m/s to rest"
    }
   ]
  },
  {
   "where": "Singapore",
   "set": "NAVSIM",
   "title": "Motorcycles pass at a red light",
   "fr": [
    {
     "img": "s_a11460.webp",
     "t": "0 s",
     "v": "5.6 m/s",
     "say": "A motorcycle is passing on the right"
    },
    {
     "img": "s_a11465.webp",
     "t": "2.5 s",
     "v": "2.3 m/s",
     "say": "Motorcycles are filtering on the right"
    },
    {
     "img": "s_a11468.webp",
     "t": "4 s",
     "v": "1.0 m/s",
     "say": "retaining about 2.8 m clearance"
    }
   ]
  },
  {
   "where": "Las Vegas",
   "set": "NAVSIM",
   "title": "Beside a work zone",
   "fr": [
    {
     "img": "s_a1393.webp",
     "t": "",
     "v": "8.1 m/s",
     "say": "Rightmost lane is clear for over 40 m"
    }
   ]
  },
  {
   "where": "Boston",
   "set": "NAVSIM",
   "title": "A trailer blocks the lane",
   "fr": [
    {
     "img": "s_a9065.webp",
     "t": "",
     "v": "4.4 m/s",
     "say": "Follow bus through obstruction"
    }
   ]
  },
  {
   "where": "Pittsburgh",
   "set": "NAVSIM",
   "title": "A right turn at a corner",
   "fr": [
    {
     "img": "s_a7870.webp",
     "t": "",
     "v": "3.5 m/s",
     "say": "Ease out of the turn and accelerate"
    }
   ]
  },
  {
   "where": "Singapore",
   "set": "NAVSIM",
   "title": "A work truck and cones",
   "fr": [
    {
     "img": "s_a10659.webp",
     "t": "",
     "v": "6.9 m/s",
     "say": "About 4.3 m remains clear beside them"
    }
   ]
  }
 ],
 "board": [
  {
   "group": "End-to-end planners",
   "name": "TransFuser",
   "input": "3Cam+L",
   "nc": "97.7",
   "dac": "92.8",
   "ep": "79.2",
   "ttc": "92.8",
   "c": "100",
   "pdms": "84.0",
   "epdms": "76.7*"
  },
  {
   "group": "End-to-end planners",
   "name": "DiffusionDrive",
   "input": "3Cam+L",
   "nc": "98.2",
   "dac": "96.2",
   "ep": "82.2",
   "ttc": "94.7",
   "c": "100",
   "pdms": "88.1",
   "epdms": "84.5"
  },
  {
   "group": "End-to-end planners",
   "name": "SparseDriveV2",
   "input": "3Cam",
   "nc": "98.5",
   "dac": "98.4",
   "ep": "88.6",
   "ttc": "95.0",
   "c": "99.9",
   "pdms": "92.0",
   "epdms": "90.1"
  },
  {
   "group": "End-to-end planners",
   "name": "DrivoR, train-only",
   "input": "4Cam",
   "nc": "98.9",
   "dac": "98.3",
   "ep": "89.1",
   "ttc": "96.2",
   "c": "100",
   "pdms": "93.1",
   "epdms": "--"
  },
  {
   "group": "End-to-end planners",
   "name": "DrivoR (TOAD base)",
   "input": "4Cam",
   "nc": "99.1",
   "dac": "99.2",
   "ep": "91.6",
   "ttc": "96.9",
   "c": "100",
   "pdms": "94.6",
   "epdms": "--"
  },
  {
   "group": "End-to-end planners",
   "name": "DrivoR + TOAD",
   "input": "4Cam",
   "nc": "99.0",
   "dac": "99.3",
   "ep": "91.8",
   "ttc": "96.8",
   "c": "100",
   "pdms": "94.7",
   "epdms": "--"
  },
  {
   "group": "End-to-end planners",
   "name": "DriveSuprim",
   "input": "3Cam",
   "nc": "98.6",
   "dac": "98.6",
   "ep": "91.3",
   "ttc": "95.5",
   "c": "100",
   "pdms": "93.5",
   "epdms": "87.1*"
  },
  {
   "group": "World-model planners",
   "name": "DriveLaW",
   "input": "1Cam",
   "nc": "99.0",
   "dac": "97.1",
   "ep": "81.3",
   "ttc": "96.7",
   "c": "100",
   "pdms": "89.1",
   "epdms": "88.6"
  },
  {
   "group": "World-model planners",
   "name": "DriveFuture",
   "input": "6Cam",
   "nc": "98.8",
   "dac": "99.1",
   "ep": "84.2",
   "ttc": "95.4",
   "c": "100",
   "pdms": "90.7",
   "epdms": "89.9"
  },
  {
   "group": "VLAs with a separate planning head",
   "name": "ReCogDrive",
   "input": "1Cam",
   "nc": "97.9",
   "dac": "97.3",
   "ep": "87.3",
   "ttc": "94.9",
   "c": "100",
   "pdms": "90.8",
   "epdms": "84.2†"
  },
  {
   "group": "VLAs with a separate planning head",
   "name": "CoWorld-VLA",
   "input": "1Cam",
   "nc": "99.1",
   "dac": "97.0",
   "ep": "84.0",
   "ttc": "96.5",
   "c": "100",
   "pdms": "90.0",
   "epdms": "90.0"
  },
  {
   "group": "VLAs with a separate planning head",
   "name": "DriveVLA-W0",
   "input": "1Cam",
   "nc": "98.7",
   "dac": "99.1",
   "ep": "83.3",
   "ttc": "95.3",
   "c": "99.3",
   "pdms": "90.2",
   "epdms": "86.1"
  },
  {
   "group": "VLAs with a separate planning head",
   "name": "DriveIK",
   "input": "3Cam",
   "nc": "99.1",
   "dac": "97.8",
   "ep": "85.4",
   "ttc": "99.1",
   "c": "99.9",
   "pdms": "92.2",
   "epdms": "90.6"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "AutoVLA",
   "input": "3Cam",
   "nc": "98.4",
   "dac": "95.6",
   "ep": "81.9",
   "ttc": "98.0",
   "c": "99.9",
   "pdms": "89.1",
   "epdms": "--"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "ExploreVLA",
   "input": "1Cam",
   "nc": "98.8",
   "dac": "98.4",
   "ep": "83.5",
   "ttc": "96.5",
   "c": "99.9",
   "pdms": "90.4",
   "epdms": "88.8"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "ELF-VLA",
   "input": "1Cam",
   "nc": "98.9",
   "dac": "98.1",
   "ep": "85.3",
   "ttc": "96.0",
   "c": "100",
   "pdms": "91.0",
   "epdms": "87.1*"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "LaST-VLA",
   "input": "1Cam",
   "nc": "98.7",
   "dac": "97.9",
   "ep": "86.8",
   "ttc": "95.6",
   "c": "100",
   "pdms": "91.3",
   "epdms": "87.1*"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "IRR-Drive",
   "input": "8Cam",
   "nc": "98.0",
   "dac": "98.3",
   "ep": "88.5",
   "ttc": "93.7",
   "c": "100",
   "pdms": "91.3",
   "epdms": "89.0"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "AutoVLA-D",
   "input": "1Cam",
   "nc": "98.8",
   "dac": "97.7",
   "ep": "89.8",
   "ttc": "97.7",
   "c": "99.8",
   "pdms": "92.0",
   "epdms": "86.8"
  },
  {
   "group": "Autoregressive VLAs",
   "name": "C2R",
   "input": "1Cam",
   "nc": "98.8",
   "dac": "97.9",
   "ep": "89.0",
   "ttc": "95.4",
   "c": "100",
   "pdms": "92.1",
   "epdms": "90.4"
  },
  {
   "group": "Reference",
   "name": "Human log",
   "input": "--",
   "nc": "100",
   "dac": "100",
   "ep": "87.0",
   "ttc": "100",
   "c": "99.9",
   "pdms": "94.6",
   "epdms": "94.5"
  },
  {
   "group": "Vehicle-use agents with measured feedback and ratings",
   "name": "VUA + Qwen4-35B-A3B",
   "input": "4Cam+L",
   "nc": "95.4",
   "dac": "95.6",
   "ep": "69.8",
   "ttc": "89.8",
   "c": "99.9",
   "pdms": "79.9",
   "epdms": "79.1"
  },
  {
   "group": "Vehicle-use agents with measured feedback and ratings",
   "name": "VUA + Muse-Glimmer-1.5-30B",
   "input": "4Cam+L",
   "nc": "95.3",
   "dac": "96.7",
   "ep": "72.9",
   "ttc": "89.3",
   "c": "99.9",
   "pdms": "81.5",
   "epdms": "80.4"
  },
  {
   "group": "Vehicle-use agents with measured feedback and ratings",
   "name": "VUA + Gemini 4 Neon",
   "input": "4Cam+L",
   "nc": "99.2",
   "dac": "99.3",
   "ep": "88.7",
   "ttc": "96.8",
   "c": "99.9",
   "pdms": "93.4",
   "epdms": "91.8"
  },
  {
   "group": "Vehicle-use agents with measured feedback and ratings",
   "name": "VUA + Claude Opus 5.6",
   "input": "4Cam+L",
   "nc": "99.3",
   "dac": "99.4",
   "ep": "88.6",
   "ttc": "96.8",
   "c": "99.9",
   "pdms": "93.4",
   "epdms": "92.4"
  },
  {
   "group": "Vehicle-use agents with measured feedback and ratings",
   "name": "VUA + GPT-6.3 Astra",
   "input": "4Cam+L",
   "nc": "99.4",
   "dac": "99.6",
   "ep": "89.3",
   "ttc": "97.4",
   "c": "100",
   "pdms": "94.1",
   "epdms": "92.6"
  }
 ],
 "race": [
  {
   "name": "GPT-6.3 Astra",
   "pdms": [
    74.5,
    94.1
   ],
   "epdms": [
    73.8,
    92.6
   ]
  },
  {
   "name": "Gemini 4 Neon",
   "pdms": [
    null,
    93.4
   ],
   "epdms": [
    null,
    91.8
   ]
  },
  {
   "name": "Claude Opus 5.6",
   "pdms": [
    69.3,
    93.4
   ],
   "epdms": [
    68.8,
    92.4
   ]
  },
  {
   "name": "Muse-Glimmer-1.5-30B",
   "pdms": [
    49.5,
    81.5
   ],
   "epdms": [
    50.4,
    80.4
   ]
  },
  {
   "name": "Qwen4-35B-A3B",
   "pdms": [
    49.2,
    79.9
   ],
   "epdms": [
    50.1,
    79.1
   ]
  }
 ],
 "human": {
  "pdms": 94.6,
  "epdms": 94.5
 },
 "tell": [
  {
   "label": "Look again",
   "pdms": "89.1"
  },
  {
   "label": "Something is wrong",
   "pdms": "90.4"
  },
  {
   "label": "Here is where, when and by how much",
   "pdms": "92.0"
  },
  {
   "label": "Here are the numbers, and a second opinion",
   "pdms": "94.1"
  }
 ],
 "mistakes": [
  {
   "name": "Collision",
   "a": 196,
   "b": 75
  },
  {
   "name": "Off the road",
   "a": 472,
   "b": 54
  },
  {
   "name": "Too close",
   "a": 767,
   "b": 315
  }
 ],
 "style": [
  {
   "name": "Open-road speed",
   "unit": "m/s",
   "v": {
    "codex": 9.7,
    "claude": 9.4,
    "gemini": 10.0,
    "human": 8.4
   }
  },
  {
   "name": "Launch from a stop, 4 s",
   "unit": "m",
   "v": {
    "codex": 10.7,
    "claude": 10.0,
    "gemini": 9.7,
    "human": 8.8
   }
  },
  {
   "name": "Cornering",
   "unit": "m/s²",
   "v": {
    "codex": 1.89,
    "claude": 2.06,
    "gemini": 2.12,
    "human": 1.58
   }
  },
  {
   "name": "Stopped for red within 4 s",
   "unit": "%",
   "v": {
    "codex": 29.4,
    "claude": 32.6,
    "gemini": 37.5,
    "human": 26.8
   }
  },
  {
   "name": "Parked cars passed within 0.5 m",
   "unit": "%",
   "v": {
    "codex": 5.5,
    "claude": 5.3,
    "gemini": 9.1,
    "human": 4.2
   }
  }
 ]
};
