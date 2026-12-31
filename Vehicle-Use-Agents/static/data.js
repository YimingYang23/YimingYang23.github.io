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
   "title": "A parked truck after the turn",
   "a": 11096,
   "v": [
    4.6,
    4.2,
    4.0,
    3.8,
    3.7,
    3.6,
    3.6,
    3.5,
    3.6,
    3.9,
    4.2,
    4.4,
    4.6,
    4.8,
    4.9,
    5.1,
    5.2,
    5.3,
    5.4,
    5.6,
    5.7,
    5.9,
    6.0,
    6.1,
    6.2,
    6.4,
    6.5,
    6.6,
    6.7,
    6.8,
    7.0,
    7.1,
    7.1,
    7.3
   ],
   "cover": 22,
   "side": 15,
   "say": [
    [
     0,
     "The zebra crossing about 14.0 m ahead is clear"
    ],
    [
     6,
     "No approaching traffic in the receiving lanes"
    ],
    [
     12,
     "Continue the arc into the left lane"
    ],
    [
     16,
     "Move smoothly into the clear right lane before the truck"
    ],
    [
     21,
     "The right lane is clear, about 3.5 m wide"
    ],
    [
     24,
     "Settle into the 3.2 m right lane, pass the truck"
    ],
    [
     30,
     "Clear right lane on a gently left-curving divided road"
    ]
   ]
  },
  {
   "where": "Las Vegas",
   "title": "A driver steps out of a stopped car",
   "a": 2135,
   "v": [
    4.8,
    4.6,
    4.3,
    4.1,
    3.9,
    3.7,
    3.6,
    3.4,
    3.2,
    3.1,
    2.9,
    2.8,
    2.7,
    2.5,
    2.4,
    2.2,
    2.0,
    1.6,
    1.2,
    0.8
   ],
   "cover": 15,
   "side": 10,
   "say": [
    [
     0,
     "Splitting around a landscaped island"
    ],
    [
     4,
     "A pedestrian is crossing behind the stopped black SUV"
    ],
    [
     8,
     "Easing toward 2.5 m/s before reaching the pedestrian"
    ],
    [
     12,
     "Keeping clearance from the pedestrian and the inside curb"
    ],
    [
     16,
     "The door restricts passing clearance"
    ],
    [
     19,
     "Wait rather than pass the open door"
    ]
   ]
  },
  {
   "where": "Singapore",
   "title": "Away from a wide junction",
   "a": 10483,
   "v": [
    0.1,
    0.6,
    1.2,
    1.9,
    2.6,
    3.1,
    3.7,
    4.1,
    4.6,
    5.1,
    5.5,
    5.9,
    6.3,
    6.7,
    7.1,
    7.4,
    7.8,
    8.2,
    8.5,
    8.8,
    9.1,
    9.3,
    9.6,
    9.8,
    10.0,
    10.1,
    10.2,
    10.3,
    10.4,
    10.4,
    10.5
   ],
   "cover": 7,
   "side": 0,
   "say": [
    [
     0,
     "Start smoothly from rest"
    ],
    [
     6,
     "Motorcycle 6.7 m ahead left accelerating to about 6.5 m/s"
    ],
    [
     12,
     "Van 10.3 m ahead right and sedan 5.1 m ahead left are pulling away"
    ],
    [
     18,
     "No limiting lead within 40 m"
    ],
    [
     24,
     "Follow the gentle right curve"
    ]
   ]
  },
  {
   "where": "Singapore",
   "title": "A speed hump, then roadworks",
   "a": 10534,
   "v": [
    8.0,
    7.9,
    7.8,
    7.7,
    7.6,
    7.5,
    7.4,
    7.3,
    7.2,
    7.1,
    6.9,
    6.5,
    6.0,
    5.3,
    4.8,
    4.5,
    4.2,
    4.1,
    4.2,
    4.5,
    4.8,
    5.1,
    5.3,
    5.5,
    5.6,
    5.8
   ],
   "cover": 24,
   "side": 20,
   "say": [
    [
     0,
     "Road bends left past the right-turn pocket"
    ],
    [
     6,
     "No pedestrian occupies the crossing near 30 m"
    ],
    [
     12,
     "Ease from 6.0 to 4.8 m/s over the hump"
    ],
    [
     18,
     "Cones narrow its lane from about 20 m"
    ],
    [
     21,
     "With braking room before the works"
    ],
    [
     24,
     "Ease down approaching the construction diversion"
    ]
   ]
  },
  {
   "where": "Boston",
   "title": "People cross at a red light",
   "a": 9483,
   "v": [
    9.6,
    9.3,
    8.8,
    8.2,
    7.5,
    6.7,
    5.9,
    5.1,
    4.4,
    3.6,
    3.1,
    2.7,
    2.3
   ],
   "cover": 11,
   "side": 45,
   "say": [
    [
     0,
     "Reserving room to stop before crossing"
    ],
    [
     4,
     "Red signal, stop bar about 25 m ahead"
    ],
    [
     6,
     "A pedestrian is crossing beyond it"
    ],
    [
     10,
     "Defer the right turn"
    ]
   ]
  },
  {
   "where": "Pittsburgh",
   "title": "The car ahead stops on green",
   "a": 6839,
   "v": [
    8.9,
    8.7,
    8.5,
    8.3,
    8.2,
    8.1,
    7.7,
    6.9,
    6.0,
    5.0,
    4.0,
    3.1,
    2.3,
    1.6,
    1.0
   ],
   "cover": 12,
   "side": 50,
   "say": [
    [
     0,
     "Ease from 8.9 toward 7.4 m/s behind the Jeep"
    ],
    [
     3,
     "Easing from 8.3 toward 4.5 m/s to preserve braking room"
    ],
    [
     6,
     "Reserving room if the Jeep stops"
    ],
    [
     9,
     "Brake smoothly to rest"
    ],
    [
     12,
     "It has slowed almost to rest despite the green signal"
    ]
   ]
  },
  {
   "where": "Boston",
   "title": "Roadworks in the rain",
   "a": 5959,
   "v": [
    9.3,
    9.2,
    9.0,
    8.6,
    8.0,
    7.2,
    6.6,
    5.9,
    5.1,
    4.3,
    3.4,
    2.8
   ],
   "cover": 8,
   "side": 50,
   "say": [
    [
     0,
     "Its speed has fallen from 7.0 to 5.5 m/s"
    ],
    [
     2,
     "Slowing toward 4.1 m/s with brake lights on"
    ],
    [
     4,
     "Construction along the right"
    ],
    [
     6,
     "Green signal but slowing traffic"
    ],
    [
     10,
     "The pickup ahead is braking to a stop"
    ]
   ]
  },
  {
   "where": "Singapore",
   "title": "Motorcycles pass at a red light",
   "a": 11457,
   "v": [
    6.9,
    6.7,
    6.2,
    5.6,
    4.9,
    4.3,
    3.6,
    2.9,
    2.3,
    1.9,
    1.4,
    1.0
   ],
   "cover": 8,
   "side": 100,
   "say": [
    [
     0,
     "With room to stop behind the hatchback"
    ],
    [
     2,
     "Motorcycle approaching from behind on right"
    ],
    [
     6,
     "A motorcycle is passing on the right"
    ],
    [
     8,
     "Motorcycles are filtering on the right"
    ]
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
   "name": "DrivoR",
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
