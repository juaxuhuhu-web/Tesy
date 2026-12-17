// UnrealCombat RPG - soulslike weapon combat: katana, daggers, longsword.
// Controls: Attack = M1 combo (first press while sheathed = draw strike)
//           Right-click = weapon art | Crouch + right-click = execution (target below 40% health)
//           Double-tap crouch = draw / sheathe (auto-sheathes after 12 s idle)
//           Crouch (weapon out) = parry | Double jump = dash (Immersive Combat)
// All timings are generated from the animation lengths (ticks = seconds * 20).
import "./mk/main.js";                                   // Medieval Knights! (mk_import.py)
import "./tfl/main.js";                                  // The Forgotten Legends: its dungeon, ruins and their mobs (tfl_import.py)
import "./whc/main.js";
import "./dat/main.js";                                  // Dark Age Tactics: factions, legions, fortresses, taxes (dat_import.py)                                  // WHC's Knights: samurai armour, soldiers, animals (whc_import.py)
import { world, system, EquipmentSlot, InputPermissionCategory, ItemStack, ItemTypes, MolangVariableMap, BlockVolume, BlockPermutation } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

const WEAPONS = {
  "uc:katana": {
    "icon": "textures/items/uc_katana",
    "id": "uc:katana",
    "sid": "uc:katana_sheathed",
    "drid": "uc:katana_drawing",
    "shid": "uc:katana_sheathing",
    "spid": "uc:katana_special",
    "xid": "uc:katana_exec",
    "stid": "uc:katana_stun",
    "sp2id": "uc:katana_spec2",
    "iaid": "uc:katana_iai",
    "atkid": "uc:katana_atk",
    "paid": "uc:katana_parry",
    "pdid": "uc:katana_parried",
    "dash": {
      "f": "uc:katana_dash_f",
      "b": "uc:katana_dash_b",
      "l": "uc:katana_dash_l",
      "r": "uc:katana_dash_r"
    },
    "key": "katana",
    "reach": 3.6,
    "m1": [
      {
        "anim": "animation.uc.katana.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_3",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_4",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_5",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 10,
        "kb": 0.9
      }
    ],
    "special": {
      "len": 32,
      "cd": 100,
      "name": "Flash Cut",
      "hits": [
        [
          4,
          "push",
          0,
          12,
          0
        ],
        [
          5,
          "ring",
          6,
          0.2,
          0.05
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          21,
          "push",
          0,
          12,
          0
        ],
        [
          21,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          19,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": {
      "len": 20,
      "cd": 160,
      "name": "Intersection",
      "hold": true,
      "hits": [
        [
          2,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          2,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          3,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          3,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          4,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          4,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          5,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          6,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          6,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          7,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          7,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          8,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          8,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          9,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          9,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          10,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          10,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          11,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          11,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          12,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          12,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          13,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          13,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          14,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          14,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          15,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          15,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          16,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          16,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          17,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          18,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          18,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          12,
          0.6,
          0.15
        ]
      ]
    },
    "draw": {
      "anim": "animation.uc.katana.draw",
      "len": 12,
      "sw": 3,
      "hit": 5
    },
    "sheathe": {
      "anim": "animation.uc.katana.sheathe",
      "len": 13,
      "sw": 6
    },
    "finisher": {
      "len": 144,
      "name": "Iai Requiem",
      "sw": -1,
      "hits": [
        [
          25,
          6
        ],
        [
          57,
          6
        ],
        [
          87,
          -1
        ]
      ],
      "shot2": 73
    },
    "nv": {
      "1": {
        "id": "uc:katana_n1",
        "drid": "uc:katana_n1_drawing",
        "shid": "uc:katana_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:katana_n2",
        "drid": "uc:katana_n2_drawing",
        "shid": "uc:katana_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:katana_n3",
        "drid": "uc:katana_n3_drawing",
        "shid": "uc:katana_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:katana_golden": {
    "icon": "textures/items/uc_katana_golden",
    "id": "uc:katana_golden",
    "sid": "uc:katana_golden_sheathed",
    "drid": "uc:katana_golden_drawing",
    "shid": "uc:katana_golden_sheathing",
    "spid": "uc:katana_golden_special",
    "xid": "uc:katana_golden_exec",
    "stid": "uc:katana_golden_stun",
    "sp2id": "uc:katana_golden_spec2",
    "iaid": "uc:katana_golden_iai",
    "atkid": "uc:katana_golden_atk",
    "paid": "uc:katana_golden_parry",
    "pdid": "uc:katana_golden_parried",
    "dash": {
      "f": "uc:katana_golden_dash_f",
      "b": "uc:katana_golden_dash_b",
      "l": "uc:katana_golden_dash_l",
      "r": "uc:katana_golden_dash_r"
    },
    "key": "katana",
    "reach": 3.6,
    "m1": [
      {
        "anim": "animation.uc.katana.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_3",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_4",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_5",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 10,
        "kb": 0.9
      }
    ],
    "special": {
      "len": 32,
      "cd": 100,
      "name": "Flash Cut",
      "hits": [
        [
          4,
          "push",
          0,
          12,
          0
        ],
        [
          5,
          "ring",
          6,
          0.2,
          0.05
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          21,
          "push",
          0,
          12,
          0
        ],
        [
          21,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          19,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": {
      "len": 20,
      "cd": 160,
      "name": "Intersection",
      "hold": true,
      "hits": [
        [
          2,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          2,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          3,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          3,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          4,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          4,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          5,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          6,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          6,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          7,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          7,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          8,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          8,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          9,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          9,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          10,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          10,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          11,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          11,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          12,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          12,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          13,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          13,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          14,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          14,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          15,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          15,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          16,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          16,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          17,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          18,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          18,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          12,
          0.6,
          0.15
        ]
      ]
    },
    "draw": {
      "anim": "animation.uc.katana.draw",
      "len": 12,
      "sw": 3,
      "hit": 5
    },
    "sheathe": {
      "anim": "animation.uc.katana.sheathe",
      "len": 13,
      "sw": 6
    },
    "finisher": {
      "len": 144,
      "name": "Iai Requiem",
      "sw": -1,
      "hits": [
        [
          25,
          6
        ],
        [
          57,
          6
        ],
        [
          87,
          -1
        ]
      ],
      "shot2": 73
    },
    "nv": {
      "1": {
        "id": "uc:katana_golden_n1",
        "drid": "uc:katana_golden_n1_drawing",
        "shid": "uc:katana_golden_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:katana_golden_n2",
        "drid": "uc:katana_golden_n2_drawing",
        "shid": "uc:katana_golden_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:katana_golden_n3",
        "drid": "uc:katana_golden_n3_drawing",
        "shid": "uc:katana_golden_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:katana_crimson": {
    "icon": "textures/items/uc_katana_crimson",
    "id": "uc:katana_crimson",
    "sid": "uc:katana_crimson_sheathed",
    "drid": "uc:katana_crimson_drawing",
    "shid": "uc:katana_crimson_sheathing",
    "spid": "uc:katana_crimson_special",
    "xid": "uc:katana_crimson_exec",
    "stid": "uc:katana_crimson_stun",
    "sp2id": "uc:katana_crimson_spec2",
    "iaid": "uc:katana_crimson_iai",
    "atkid": "uc:katana_crimson_atk",
    "paid": "uc:katana_crimson_parry",
    "pdid": "uc:katana_crimson_parried",
    "dash": {
      "f": "uc:katana_crimson_dash_f",
      "b": "uc:katana_crimson_dash_b",
      "l": "uc:katana_crimson_dash_l",
      "r": "uc:katana_crimson_dash_r"
    },
    "key": "katana",
    "reach": 3.6,
    "m1": [
      {
        "anim": "animation.uc.katana.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_3",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_4",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_5",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 10,
        "kb": 0.9
      }
    ],
    "special": {
      "len": 32,
      "cd": 100,
      "name": "Flash Cut",
      "hits": [
        [
          4,
          "push",
          0,
          12,
          0
        ],
        [
          5,
          "ring",
          6,
          0.2,
          0.05
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          21,
          "push",
          0,
          12,
          0
        ],
        [
          21,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          19,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": {
      "len": 20,
      "cd": 160,
      "name": "Intersection",
      "hold": true,
      "hits": [
        [
          2,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          2,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          3,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          3,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          4,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          4,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          5,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          6,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          6,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          7,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          7,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          8,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          8,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          9,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          9,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          10,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          10,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          11,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          11,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          12,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          12,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          13,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          13,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          14,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          14,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          15,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          15,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          16,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          16,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          17,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          18,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          18,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          12,
          0.6,
          0.15
        ]
      ]
    },
    "draw": {
      "anim": "animation.uc.katana.draw",
      "len": 12,
      "sw": 3,
      "hit": 5
    },
    "sheathe": {
      "anim": "animation.uc.katana.sheathe",
      "len": 13,
      "sw": 6
    },
    "finisher": {
      "len": 144,
      "name": "Iai Requiem",
      "sw": -1,
      "hits": [
        [
          25,
          6
        ],
        [
          57,
          6
        ],
        [
          87,
          -1
        ]
      ],
      "shot2": 73
    },
    "nv": {
      "1": {
        "id": "uc:katana_crimson_n1",
        "drid": "uc:katana_crimson_n1_drawing",
        "shid": "uc:katana_crimson_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:katana_crimson_n2",
        "drid": "uc:katana_crimson_n2_drawing",
        "shid": "uc:katana_crimson_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:katana_crimson_n3",
        "drid": "uc:katana_crimson_n3_drawing",
        "shid": "uc:katana_crimson_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:katana_obsidian": {
    "icon": "textures/items/uc_katana_obsidian",
    "id": "uc:katana_obsidian",
    "sid": "uc:katana_obsidian_sheathed",
    "drid": "uc:katana_obsidian_drawing",
    "shid": "uc:katana_obsidian_sheathing",
    "spid": "uc:katana_obsidian_special",
    "xid": "uc:katana_obsidian_exec",
    "stid": "uc:katana_obsidian_stun",
    "sp2id": "uc:katana_obsidian_spec2",
    "iaid": "uc:katana_obsidian_iai",
    "atkid": "uc:katana_obsidian_atk",
    "paid": "uc:katana_obsidian_parry",
    "pdid": "uc:katana_obsidian_parried",
    "dash": {
      "f": "uc:katana_obsidian_dash_f",
      "b": "uc:katana_obsidian_dash_b",
      "l": "uc:katana_obsidian_dash_l",
      "r": "uc:katana_obsidian_dash_r"
    },
    "key": "katana",
    "reach": 3.6,
    "m1": [
      {
        "anim": "animation.uc.katana.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.katana.m1_3",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_4",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.katana.m1_5",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 10,
        "kb": 0.9
      }
    ],
    "special": {
      "len": 32,
      "cd": 100,
      "name": "Flash Cut",
      "hits": [
        [
          4,
          "push",
          0,
          12,
          0
        ],
        [
          5,
          "ring",
          6,
          0.2,
          0.05
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          21,
          "push",
          0,
          12,
          0
        ],
        [
          21,
          "tfx",
          0,
          0,
          0,
          "uc:jj_heavy_impact2",
          0,
          7
        ],
        [
          19,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": {
      "len": 20,
      "cd": 160,
      "name": "Intersection",
      "hold": true,
      "hits": [
        [
          2,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          2,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          2,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          3,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          3,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          3,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          4,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          4,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          4,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          5,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          5,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          5,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          6,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          6,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          6,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          7,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          7,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          7,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          8,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          8,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          8,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          9,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          9,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          9,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          10,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          10,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          10,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          11,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          11,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          11,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          12,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          12,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          12,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          13,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          13,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          13,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          14,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          14,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          14,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          15,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          15,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          15,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          16,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          16,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          16,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          17,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          17,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          18,
          "ring5",
          2,
          0.0,
          0.0
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection1",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection2",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection3",
          0,
          1
        ],
        [
          18,
          "pfx",
          0,
          0,
          0,
          "uc:jj_intersection4",
          0,
          1
        ],
        [
          18,
          "tfx",
          0,
          0,
          0,
          "uc:jj_intersection",
          0,
          5
        ],
        [
          17,
          "ring5",
          12,
          0.6,
          0.15
        ]
      ]
    },
    "draw": {
      "anim": "animation.uc.katana.draw",
      "len": 12,
      "sw": 3,
      "hit": 5
    },
    "sheathe": {
      "anim": "animation.uc.katana.sheathe",
      "len": 13,
      "sw": 6
    },
    "finisher": {
      "len": 144,
      "name": "Iai Requiem",
      "sw": -1,
      "hits": [
        [
          25,
          6
        ],
        [
          57,
          6
        ],
        [
          87,
          -1
        ]
      ],
      "shot2": 73
    },
    "nv": {
      "1": {
        "id": "uc:katana_obsidian_n1",
        "drid": "uc:katana_obsidian_n1_drawing",
        "shid": "uc:katana_obsidian_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:katana_obsidian_n2",
        "drid": "uc:katana_obsidian_n2_drawing",
        "shid": "uc:katana_obsidian_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:katana_obsidian_n3",
        "drid": "uc:katana_obsidian_n3_drawing",
        "shid": "uc:katana_obsidian_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:dual_blades": {
    "icon": "textures/items/uc_fang",
    "id": "uc:dual_blades",
    "sid": "uc:dual_blades_sheathed",
    "drid": "uc:dual_blades_drawing",
    "shid": "uc:dual_blades_sheathing",
    "spid": "uc:dual_blades_special",
    "xid": "uc:dual_blades_exec",
    "stid": "uc:dual_blades_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:dual_blades_parry",
    "pdid": "uc:dual_blades_parried",
    "dash": {
      "f": "uc:dual_blades_dash_f",
      "b": "uc:dual_blades_dash_b",
      "l": "uc:dual_blades_dash_l",
      "r": "uc:dual_blades_dash_r"
    },
    "key": "fang",
    "reach": 3.1,
    "m1": [
      {
        "anim": "animation.uc.fang.m1_1",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 4,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.fang.m1_2",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 4,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.fang.m1_3",
        "len": 12,
        "hit": 3,
        "chain": 9,
        "grace": 20,
        "dmg": 4,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.fang.m1_4",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.fang.m1_5",
        "len": 16,
        "hit": 8,
        "chain": 14,
        "grace": 20,
        "dmg": 7,
        "kb": 0.8
      }
    ],
    "special": {
      "len": 30,
      "cd": 120,
      "name": "Viper Flurry",
      "hits": [
        [
          3,
          "push",
          0,
          2,
          0
        ],
        [
          6,
          "cone",
          6,
          0.3,
          0.05
        ],
        [
          11,
          "cone",
          6,
          0.3,
          0.05
        ],
        [
          19,
          "cone",
          12,
          1.1,
          0.3
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.fang.draw",
      "len": 7,
      "sw": 2,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.fang.sheathe",
      "len": 13,
      "sw": 6
    },
    "finisher": {
      "len": 108,
      "name": "Twin Fang Requiem",
      "sw": -1,
      "hits": [
        [
          22,
          6
        ],
        [
          37,
          6
        ],
        [
          52,
          6
        ],
        [
          70,
          -1
        ]
      ],
      "shot2": 56
    },
    "nv": {
      "1": {
        "id": "uc:dual_blades_n1",
        "drid": "uc:dual_blades_n1_drawing",
        "shid": "uc:dual_blades_n1_sheathing",
        "m1": [
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:dual_blades_n2",
        "drid": "uc:dual_blades_n2_drawing",
        "shid": "uc:dual_blades_n2_sheathing",
        "m1": [
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:dual_blades_n3",
        "drid": "uc:dual_blades_n3_drawing",
        "shid": "uc:dual_blades_n3_sheathing",
        "m1": [
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 7,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 7,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:longsword": {
    "icon": "textures/items/uc_longsword",
    "id": "uc:longsword",
    "sid": "uc:longsword_sheathed",
    "drid": "uc:longsword_drawing",
    "shid": "uc:longsword_sheathing",
    "spid": "uc:longsword_special",
    "xid": "uc:longsword_exec",
    "stid": "uc:longsword_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:longsword_parry",
    "pdid": "uc:longsword_parried",
    "dash": {
      "f": "uc:longsword_dash_f",
      "b": "uc:longsword_dash_b",
      "l": "uc:longsword_dash_l",
      "r": "uc:longsword_dash_r"
    },
    "key": "longsword",
    "reach": 4.8,
    "m1": [
      {
        "anim": "animation.uc.longsword.m1_1",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 9,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.longsword.m1_2",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 9,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.longsword.m1_3",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 10,
        "kb": 0.7
      },
      {
        "anim": "animation.uc.longsword.m1_4",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 10,
        "kb": 0.7
      },
      {
        "anim": "animation.uc.longsword.m1_5",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 14,
        "kb": 1.2
      }
    ],
    "special": {
      "len": 21,
      "cd": 160,
      "name": "Ground Rend",
      "hits": [
        [
          9,
          "ring",
          14,
          1.4,
          0.5
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.longsword.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.longsword.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 120,
      "name": "Iron Verdict",
      "sw": -1,
      "hits": [
        [
          26,
          4
        ],
        [
          44,
          6
        ],
        [
          81,
          -1
        ]
      ],
      "shot2": 67
    },
    "nv": {
      "1": {
        "id": "uc:longsword_n1",
        "drid": "uc:longsword_n1_drawing",
        "shid": "uc:longsword_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:longsword_n2",
        "drid": "uc:longsword_n2_drawing",
        "shid": "uc:longsword_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:longsword_n3",
        "drid": "uc:longsword_n3_drawing",
        "shid": "uc:longsword_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:hatchet": {
    "icon": "textures/items/uc_hatchet",
    "id": "uc:hatchet",
    "sid": "uc:hatchet_sheathed",
    "drid": "uc:hatchet_drawing",
    "shid": "uc:hatchet_sheathing",
    "spid": "uc:hatchet_special",
    "xid": "uc:hatchet_exec",
    "stid": "uc:hatchet_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:hatchet_parry",
    "pdid": "uc:hatchet_parried",
    "dash": {
      "f": "uc:hatchet_dash_f",
      "b": "uc:hatchet_dash_b",
      "l": "uc:hatchet_dash_l",
      "r": "uc:hatchet_dash_r"
    },
    "key": "hatchet",
    "reach": 3.3,
    "m1": [
      {
        "anim": "animation.uc.hatchet.m1_1",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.hatchet.m1_2",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.hatchet.m1_3",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 9,
        "kb": 0.8
      },
      {
        "anim": "animation.uc.hatchet.m1_4",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 9,
        "kb": 0.8
      },
      {
        "anim": "animation.uc.hatchet.m1_5",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 10,
        "kb": 1.1199999999999999
      }
    ],
    "special": {
      "len": 30,
      "cd": 120,
      "name": "Whirlwind",
      "hits": [
        [
          10,
          "ring",
          5,
          0.4,
          0.1
        ],
        [
          13,
          "ring",
          5,
          0.4,
          0.1
        ],
        [
          19,
          "ring",
          5,
          0.4,
          0.1
        ],
        [
          22,
          "ring",
          7,
          0.9,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.hatchet.draw",
      "len": 7,
      "sw": 2,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.hatchet.sheathe",
      "len": 13,
      "sw": 6
    },
    "finisher": {
      "len": 105,
      "name": "Woodsman's Due",
      "sw": -1,
      "hits": [
        [
          26,
          6
        ],
        [
          64,
          -1
        ]
      ],
      "shot2": 50
    },
    "nv": {
      "1": {
        "id": "uc:hatchet_n1",
        "drid": "uc:hatchet_n1_drawing",
        "shid": "uc:hatchet_n1_sheathing",
        "m1": [
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 11,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 11,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 44,
            "hit": 16,
            "chain": 36,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:hatchet_n2",
        "drid": "uc:hatchet_n2_drawing",
        "shid": "uc:hatchet_n2_sheathing",
        "m1": [
          {
            "len": 30,
            "hit": 10,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 9,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 9,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 37,
            "hit": 13,
            "chain": 30,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:hatchet_n3",
        "drid": "uc:hatchet_n3_drawing",
        "shid": "uc:hatchet_n3_sheathing",
        "m1": [
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 7,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 30,
            "hit": 11,
            "chain": 25,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:steel_sword": {
    "icon": "textures/items/uc_arming_sword",
    "id": "uc:steel_sword",
    "sid": "uc:steel_sword_sheathed",
    "drid": "uc:steel_sword_drawing",
    "shid": "uc:steel_sword_sheathing",
    "spid": "uc:steel_sword_special",
    "xid": "uc:steel_sword_exec",
    "stid": "uc:steel_sword_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:steel_sword_parry",
    "pdid": "uc:steel_sword_parried",
    "dash": {
      "f": "uc:steel_sword_dash_f",
      "b": "uc:steel_sword_dash_b",
      "l": "uc:steel_sword_dash_l",
      "r": "uc:steel_sword_dash_r"
    },
    "key": "arming_sword",
    "reach": 3.6,
    "m1": [
      {
        "anim": "animation.uc.arming_sword.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 7,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.arming_sword.m1_2",
        "len": 17,
        "hit": 8,
        "chain": 14,
        "grace": 20,
        "dmg": 7,
        "kb": 0.4
      },
      {
        "anim": "animation.uc.arming_sword.m1_3",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.arming_sword.m1_4",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 9,
        "kb": 0.8
      },
      {
        "anim": "animation.uc.arming_sword.m1_5",
        "len": 23,
        "hit": 14,
        "chain": 20,
        "grace": 20,
        "dmg": 10,
        "kb": 1.1199999999999999
      }
    ],
    "special": {
      "len": 30,
      "cd": 100,
      "name": "Lunge",
      "hits": [
        [
          6,
          "dash",
          0,
          2.4,
          0.05
        ],
        [
          9,
          "line",
          12,
          1.2,
          0.25
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.arming_sword.draw",
      "len": 12,
      "sw": 3,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.arming_sword.sheathe",
      "len": 10,
      "sw": 5
    },
    "finisher": {
      "len": 117,
      "name": "Knight's Judgement",
      "sw": -1,
      "hits": [
        [
          22,
          0
        ],
        [
          40,
          6
        ],
        [
          75,
          -1
        ]
      ],
      "shot2": 61
    },
    "nv": {
      "1": {
        "id": "uc:steel_sword_n1",
        "drid": "uc:steel_sword_n1_drawing",
        "shid": "uc:steel_sword_n1_sheathing",
        "m1": [
          {
            "len": 33,
            "hit": 11,
            "chain": 27,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 11,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 11,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 38,
            "hit": 13,
            "chain": 31,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:steel_sword_n2",
        "drid": "uc:steel_sword_n2_drawing",
        "shid": "uc:steel_sword_n2_sheathing",
        "m1": [
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 9,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 30,
            "hit": 10,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 9,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 31,
            "hit": 11,
            "chain": 25,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:steel_sword_n3",
        "drid": "uc:steel_sword_n3_drawing",
        "shid": "uc:steel_sword_n3_sheathing",
        "m1": [
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:lance": {
    "icon": "textures/lua/ma/items/lance",
    "id": "uc:lance",
    "sid": "uc:lance_sheathed",
    "drid": "uc:lance_drawing",
    "shid": "uc:lance_sheathing",
    "spid": "uc:lance_special",
    "xid": "uc:lance_exec",
    "stid": "uc:lance_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:lance_parry",
    "pdid": "uc:lance_parried",
    "dash": {
      "f": "uc:lance_dash_f",
      "b": "uc:lance_dash_b",
      "l": "uc:lance_dash_l",
      "r": "uc:lance_dash_r"
    },
    "key": "lance",
    "reach": 5.2,
    "m1": [
      {
        "anim": "animation.uc.lance.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 8,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.lance.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 8,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.lance.m1_3",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 11,
        "kb": 1.0
      },
      {
        "anim": "animation.uc.lance.m1_4",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 11,
        "kb": 1.0
      },
      {
        "anim": "animation.uc.lance.m1_5",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 12,
        "kb": 1.4
      }
    ],
    "special": {
      "len": 30,
      "cd": 140,
      "name": "Lance Charge",
      "hits": [
        [
          9,
          "dash",
          0,
          2.6,
          0.05
        ],
        [
          11,
          "line",
          14,
          1.4,
          0.3
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.lance.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.lance.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 111,
      "name": "Lance of Ruin",
      "sw": -1,
      "hits": [
        [
          40,
          6
        ],
        [
          74,
          -1
        ]
      ],
      "shot2": 60
    },
    "nv": {
      "1": {
        "id": "uc:lance_n1",
        "drid": "uc:lance_n1_drawing",
        "shid": "uc:lance_n1_sheathing",
        "m1": [
          {
            "len": 32,
            "hit": 10,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 10,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 39,
            "hit": 13,
            "chain": 32,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:lance_n2",
        "drid": "uc:lance_n2_drawing",
        "shid": "uc:lance_n2_sheathing",
        "m1": [
          {
            "len": 26,
            "hit": 8,
            "chain": 21,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 8,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 33,
            "hit": 11,
            "chain": 27,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:lance_n3",
        "drid": "uc:lance_n3_drawing",
        "shid": "uc:lance_n3_sheathing",
        "m1": [
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 26,
            "hit": 9,
            "chain": 21,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:nodachi": {
    "icon": "textures/items/uc_nodachi",
    "id": "uc:nodachi",
    "sid": "uc:nodachi_sheathed",
    "drid": "uc:nodachi_drawing",
    "shid": "uc:nodachi_sheathing",
    "spid": "uc:nodachi_special",
    "xid": "uc:nodachi_exec",
    "stid": "uc:nodachi_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:nodachi_parry",
    "pdid": "uc:nodachi_parried",
    "dash": {
      "f": "uc:nodachi_dash_f",
      "b": "uc:nodachi_dash_b",
      "l": "uc:nodachi_dash_l",
      "r": "uc:nodachi_dash_r"
    },
    "key": "nodachi",
    "reach": 4.6,
    "m1": [
      {
        "anim": "animation.uc.nodachi.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_3",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_4",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_5",
        "len": 26,
        "hit": 17,
        "chain": 23,
        "grace": 20,
        "dmg": 14,
        "kb": 1.26
      }
    ],
    "special": {
      "len": 30,
      "cd": 140,
      "name": "Iaido Flash",
      "hits": [
        [
          12,
          "dash",
          0,
          2.8,
          0.05
        ],
        [
          14,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.nodachi.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.nodachi.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 120,
      "name": "Heaven's Fall",
      "sw": -1,
      "hits": [
        [
          31,
          6
        ],
        [
          66,
          -1
        ]
      ],
      "shot2": 52
    },
    "nv": {
      "1": {
        "id": "uc:nodachi_n1",
        "drid": "uc:nodachi_n1_drawing",
        "shid": "uc:nodachi_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:nodachi_n2",
        "drid": "uc:nodachi_n2_drawing",
        "shid": "uc:nodachi_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:nodachi_n3",
        "drid": "uc:nodachi_n3_drawing",
        "shid": "uc:nodachi_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:nodachi_golden": {
    "icon": "textures/items/uc_nodachi_golden",
    "id": "uc:nodachi_golden",
    "sid": "uc:nodachi_golden_sheathed",
    "drid": "uc:nodachi_golden_drawing",
    "shid": "uc:nodachi_golden_sheathing",
    "spid": "uc:nodachi_golden_special",
    "xid": "uc:nodachi_golden_exec",
    "stid": "uc:nodachi_golden_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:nodachi_golden_parry",
    "pdid": "uc:nodachi_golden_parried",
    "dash": {
      "f": "uc:nodachi_golden_dash_f",
      "b": "uc:nodachi_golden_dash_b",
      "l": "uc:nodachi_golden_dash_l",
      "r": "uc:nodachi_golden_dash_r"
    },
    "key": "nodachi",
    "reach": 4.6,
    "m1": [
      {
        "anim": "animation.uc.nodachi.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_3",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_4",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_5",
        "len": 26,
        "hit": 17,
        "chain": 23,
        "grace": 20,
        "dmg": 14,
        "kb": 1.26
      }
    ],
    "special": {
      "len": 30,
      "cd": 140,
      "name": "Iaido Flash",
      "hits": [
        [
          12,
          "dash",
          0,
          2.8,
          0.05
        ],
        [
          14,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.nodachi.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.nodachi.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 120,
      "name": "Heaven's Fall",
      "sw": -1,
      "hits": [
        [
          31,
          6
        ],
        [
          66,
          -1
        ]
      ],
      "shot2": 52
    },
    "nv": {
      "1": {
        "id": "uc:nodachi_golden_n1",
        "drid": "uc:nodachi_golden_n1_drawing",
        "shid": "uc:nodachi_golden_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:nodachi_golden_n2",
        "drid": "uc:nodachi_golden_n2_drawing",
        "shid": "uc:nodachi_golden_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:nodachi_golden_n3",
        "drid": "uc:nodachi_golden_n3_drawing",
        "shid": "uc:nodachi_golden_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:nodachi_crimson": {
    "icon": "textures/items/uc_nodachi_crimson",
    "id": "uc:nodachi_crimson",
    "sid": "uc:nodachi_crimson_sheathed",
    "drid": "uc:nodachi_crimson_drawing",
    "shid": "uc:nodachi_crimson_sheathing",
    "spid": "uc:nodachi_crimson_special",
    "xid": "uc:nodachi_crimson_exec",
    "stid": "uc:nodachi_crimson_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:nodachi_crimson_parry",
    "pdid": "uc:nodachi_crimson_parried",
    "dash": {
      "f": "uc:nodachi_crimson_dash_f",
      "b": "uc:nodachi_crimson_dash_b",
      "l": "uc:nodachi_crimson_dash_l",
      "r": "uc:nodachi_crimson_dash_r"
    },
    "key": "nodachi",
    "reach": 4.6,
    "m1": [
      {
        "anim": "animation.uc.nodachi.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_3",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_4",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_5",
        "len": 26,
        "hit": 17,
        "chain": 23,
        "grace": 20,
        "dmg": 14,
        "kb": 1.26
      }
    ],
    "special": {
      "len": 30,
      "cd": 140,
      "name": "Iaido Flash",
      "hits": [
        [
          12,
          "dash",
          0,
          2.8,
          0.05
        ],
        [
          14,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.nodachi.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.nodachi.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 120,
      "name": "Heaven's Fall",
      "sw": -1,
      "hits": [
        [
          31,
          6
        ],
        [
          66,
          -1
        ]
      ],
      "shot2": 52
    },
    "nv": {
      "1": {
        "id": "uc:nodachi_crimson_n1",
        "drid": "uc:nodachi_crimson_n1_drawing",
        "shid": "uc:nodachi_crimson_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:nodachi_crimson_n2",
        "drid": "uc:nodachi_crimson_n2_drawing",
        "shid": "uc:nodachi_crimson_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:nodachi_crimson_n3",
        "drid": "uc:nodachi_crimson_n3_drawing",
        "shid": "uc:nodachi_crimson_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:nodachi_obsidian": {
    "icon": "textures/items/uc_nodachi_obsidian",
    "id": "uc:nodachi_obsidian",
    "sid": "uc:nodachi_obsidian_sheathed",
    "drid": "uc:nodachi_obsidian_drawing",
    "shid": "uc:nodachi_obsidian_sheathing",
    "spid": "uc:nodachi_obsidian_special",
    "xid": "uc:nodachi_obsidian_exec",
    "stid": "uc:nodachi_obsidian_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:nodachi_obsidian_parry",
    "pdid": "uc:nodachi_obsidian_parried",
    "dash": {
      "f": "uc:nodachi_obsidian_dash_f",
      "b": "uc:nodachi_obsidian_dash_b",
      "l": "uc:nodachi_obsidian_dash_l",
      "r": "uc:nodachi_obsidian_dash_r"
    },
    "key": "nodachi",
    "reach": 4.6,
    "m1": [
      {
        "anim": "animation.uc.nodachi.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 9,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.nodachi.m1_3",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_4",
        "len": 22,
        "hit": 13,
        "chain": 19,
        "grace": 20,
        "dmg": 12,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.nodachi.m1_5",
        "len": 26,
        "hit": 17,
        "chain": 23,
        "grace": 20,
        "dmg": 14,
        "kb": 1.26
      }
    ],
    "special": {
      "len": 30,
      "cd": 140,
      "name": "Iaido Flash",
      "hits": [
        [
          12,
          "dash",
          0,
          2.8,
          0.05
        ],
        [
          14,
          "line",
          16,
          0.8,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.nodachi.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.nodachi.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 120,
      "name": "Heaven's Fall",
      "sw": -1,
      "hits": [
        [
          31,
          6
        ],
        [
          66,
          -1
        ]
      ],
      "shot2": 52
    },
    "nv": {
      "1": {
        "id": "uc:nodachi_obsidian_n1",
        "drid": "uc:nodachi_obsidian_n1_drawing",
        "shid": "uc:nodachi_obsidian_n1_sheathing",
        "m1": [
          {
            "len": 37,
            "hit": 14,
            "chain": 30,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 12,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 42,
            "hit": 15,
            "chain": 34,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:nodachi_obsidian_n2",
        "drid": "uc:nodachi_obsidian_n2_drawing",
        "shid": "uc:nodachi_obsidian_n2_sheathing",
        "m1": [
          {
            "len": 31,
            "hit": 12,
            "chain": 25,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 35,
            "hit": 13,
            "chain": 29,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:nodachi_obsidian_n3",
        "drid": "uc:nodachi_obsidian_n3_drawing",
        "shid": "uc:nodachi_obsidian_n3_sheathing",
        "m1": [
          {
            "len": 25,
            "hit": 9,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:naginata": {
    "icon": "textures/items/uc_naginata",
    "id": "uc:naginata",
    "sid": "uc:naginata_sheathed",
    "drid": "uc:naginata_drawing",
    "shid": "uc:naginata_sheathing",
    "spid": "uc:naginata_special",
    "xid": "uc:naginata_exec",
    "stid": "uc:naginata_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:naginata_parry",
    "pdid": "uc:naginata_parried",
    "dash": {
      "f": "uc:naginata_dash_f",
      "b": "uc:naginata_dash_b",
      "l": "uc:naginata_dash_l",
      "r": "uc:naginata_dash_r"
    },
    "key": "naginata",
    "reach": 5.0,
    "m1": [
      {
        "anim": "animation.uc.naginata.m1_1",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 8,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.naginata.m1_2",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 8,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.naginata.m1_3",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 11,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.naginata.m1_4",
        "len": 15,
        "hit": 7,
        "chain": 12,
        "grace": 20,
        "dmg": 11,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.naginata.m1_5",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 12,
        "kb": 1.26
      }
    ],
    "special": {
      "len": 28,
      "cd": 140,
      "name": "Piercing Rush",
      "hits": [
        [
          9,
          "dash",
          0,
          2.6,
          0.05
        ],
        [
          11,
          "line",
          14,
          1.2,
          0.25
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.naginata.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.naginata.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 114,
      "name": "Falling Petals",
      "sw": -1,
      "hits": [
        [
          28,
          6
        ],
        [
          50,
          6
        ],
        [
          74,
          -1
        ]
      ],
      "shot2": 60
    },
    "nv": {
      "1": {
        "id": "uc:naginata_n1",
        "drid": "uc:naginata_n1_drawing",
        "shid": "uc:naginata_n1_sheathing",
        "m1": [
          {
            "len": 35,
            "hit": 12,
            "chain": 29,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 10,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 39,
            "hit": 14,
            "chain": 32,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:naginata_n2",
        "drid": "uc:naginata_n2_drawing",
        "shid": "uc:naginata_n2_sheathing",
        "m1": [
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 8,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 12,
            "chain": 26,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:naginata_n3",
        "drid": "uc:naginata_n3_drawing",
        "shid": "uc:naginata_n3_sheathing",
        "m1": [
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 7,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 7,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 26,
            "hit": 9,
            "chain": 21,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:yari": {
    "icon": "textures/items/uc_yari",
    "id": "uc:yari",
    "sid": "uc:yari_sheathed",
    "drid": "uc:yari_drawing",
    "shid": "uc:yari_sheathing",
    "spid": "uc:yari_special",
    "xid": "uc:yari_exec",
    "stid": "uc:yari_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:yari_parry",
    "pdid": "uc:yari_parried",
    "dash": {
      "f": "uc:yari_dash_f",
      "b": "uc:yari_dash_b",
      "l": "uc:yari_dash_l",
      "r": "uc:yari_dash_r"
    },
    "key": "yari",
    "reach": 5.0,
    "m1": [
      {
        "anim": "animation.uc.yari.m1_1",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.yari.m1_2",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 7,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.yari.m1_3",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 10,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.yari.m1_4",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 10,
        "kb": 0.9
      },
      {
        "anim": "animation.uc.yari.m1_5",
        "len": 18,
        "hit": 9,
        "chain": 15,
        "grace": 20,
        "dmg": 10,
        "kb": 1.26
      }
    ],
    "special": {
      "len": 26,
      "cd": 120,
      "name": "Spear Lunge",
      "hits": [
        [
          8,
          "dash",
          0,
          2.4,
          0.05
        ],
        [
          10,
          "line",
          13,
          1.2,
          0.25
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.yari.draw",
      "len": 14,
      "sw": 4,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.yari.sheathe",
      "len": 14,
      "sw": 7
    },
    "finisher": {
      "len": 114,
      "name": "Piercing Moon",
      "sw": -1,
      "hits": [
        [
          26,
          6
        ],
        [
          56,
          6
        ],
        [
          81,
          -1
        ]
      ],
      "shot2": 67
    },
    "nv": {
      "1": {
        "id": "uc:yari_n1",
        "drid": "uc:yari_n1_drawing",
        "shid": "uc:yari_n1_sheathing",
        "m1": [
          {
            "len": 32,
            "hit": 10,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 32,
            "hit": 10,
            "chain": 26,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          },
          {
            "len": 39,
            "hit": 13,
            "chain": 32,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:yari_n2",
        "drid": "uc:yari_n2_drawing",
        "shid": "uc:yari_n2_sheathing",
        "m1": [
          {
            "len": 26,
            "hit": 8,
            "chain": 21,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 27,
            "hit": 8,
            "chain": 22,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 33,
            "hit": 11,
            "chain": 27,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:yari_n3",
        "drid": "uc:yari_n3_drawing",
        "shid": "uc:yari_n3_sheathing",
        "m1": [
          {
            "len": 21,
            "hit": 7,
            "chain": 17,
            "grace": 10
          },
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 22,
            "hit": 7,
            "chain": 18,
            "grace": 10
          },
          {
            "len": 26,
            "hit": 9,
            "chain": 21,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:kunai": {
    "icon": "textures/items/uc_kunai",
    "id": "uc:kunai",
    "sid": "uc:kunai_sheathed",
    "drid": "uc:kunai_drawing",
    "shid": "uc:kunai_sheathing",
    "spid": "uc:kunai_special",
    "xid": "uc:kunai_exec",
    "stid": "uc:kunai_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:kunai_parry",
    "pdid": "uc:kunai_parried",
    "dash": {
      "f": "uc:kunai_dash_f",
      "b": "uc:kunai_dash_b",
      "l": "uc:kunai_dash_l",
      "r": "uc:kunai_dash_r"
    },
    "key": "kunai",
    "reach": 3.0,
    "m1": [
      {
        "anim": "animation.uc.kunai.m1_1",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 4,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.kunai.m1_2",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 4,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.kunai.m1_3",
        "len": 17,
        "hit": 8,
        "chain": 14,
        "grace": 20,
        "dmg": 6,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.kunai.m1_4",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 6,
        "kb": 0.6
      },
      {
        "anim": "animation.uc.kunai.m1_5",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 6,
        "kb": 0.84
      }
    ],
    "special": {
      "len": 22,
      "cd": 100,
      "name": "Shadow Step",
      "hits": [
        [
          7,
          "dash",
          0,
          2.6,
          0.05
        ],
        [
          10,
          "cone",
          10,
          0.6,
          0.1
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.kunai.draw",
      "len": 2,
      "sw": 1,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.kunai.sheathe",
      "len": 2,
      "sw": 1
    },
    "finisher": {
      "len": 90,
      "name": "Shadow's End",
      "sw": -1,
      "hits": [
        [
          31,
          6
        ],
        [
          44,
          -1
        ]
      ],
      "shot2": 30
    },
    "nv": {
      "1": {
        "id": "uc:kunai_n1",
        "drid": "uc:kunai_n1_drawing",
        "shid": "uc:kunai_n1_sheathing",
        "m1": [
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:kunai_n2",
        "drid": "uc:kunai_n2_drawing",
        "shid": "uc:kunai_n2_sheathing",
        "m1": [
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 10,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:kunai_n3",
        "drid": "uc:kunai_n3_drawing",
        "shid": "uc:kunai_n3_sheathing",
        "m1": [
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 7,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:rondel": {
    "icon": "textures/lua/ma/items/dagger",
    "id": "uc:rondel",
    "sid": "uc:rondel_sheathed",
    "drid": "uc:rondel_drawing",
    "shid": "uc:rondel_sheathing",
    "spid": "uc:rondel_special",
    "xid": "uc:rondel_exec",
    "stid": "uc:rondel_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:rondel_parry",
    "pdid": "uc:rondel_parried",
    "dash": {
      "f": "uc:rondel_dash_f",
      "b": "uc:rondel_dash_b",
      "l": "uc:rondel_dash_l",
      "r": "uc:rondel_dash_r"
    },
    "key": "rondel",
    "reach": 3.0,
    "m1": [
      {
        "anim": "animation.uc.rondel.m1_1",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.rondel.m1_2",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.rondel.m1_3",
        "len": 17,
        "hit": 8,
        "chain": 14,
        "grace": 20,
        "dmg": 5,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.rondel.m1_4",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.rondel.m1_5",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 8,
        "kb": 0.7
      }
    ],
    "special": {
      "len": 20,
      "cd": 100,
      "name": "Leaping Stab",
      "hits": [
        [
          5,
          "dash",
          0,
          1.4,
          0.4
        ],
        [
          10,
          "cone",
          9,
          0.6,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.rondel.draw",
      "len": 2,
      "sw": 1,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.rondel.sheathe",
      "len": 2,
      "sw": 1
    },
    "finisher": {
      "len": 99,
      "name": "Mercy's Edge",
      "sw": -1,
      "hits": [
        [
          26,
          0
        ],
        [
          45,
          6
        ],
        [
          61,
          -1
        ]
      ],
      "shot2": 48
    },
    "nv": {
      "1": {
        "id": "uc:rondel_n1",
        "drid": "uc:rondel_n1_drawing",
        "shid": "uc:rondel_n1_sheathing",
        "m1": [
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:rondel_n2",
        "drid": "uc:rondel_n2_drawing",
        "shid": "uc:rondel_n2_sheathing",
        "m1": [
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:rondel_n3",
        "drid": "uc:rondel_n3_drawing",
        "shid": "uc:rondel_n3_sheathing",
        "m1": [
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 7,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 7,
            "chain": 19,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  },
  "uc:tanto": {
    "icon": "textures/lua/ma/items/dagger",
    "id": "uc:tanto",
    "sid": "uc:tanto_sheathed",
    "drid": "uc:tanto_drawing",
    "shid": "uc:tanto_sheathing",
    "spid": "uc:tanto_special",
    "xid": "uc:tanto_exec",
    "stid": "uc:tanto_stun",
    "sp2id": null,
    "iaid": null,
    "atkid": null,
    "paid": "uc:tanto_parry",
    "pdid": "uc:tanto_parried",
    "dash": {
      "f": "uc:tanto_dash_f",
      "b": "uc:tanto_dash_b",
      "l": "uc:tanto_dash_l",
      "r": "uc:tanto_dash_r"
    },
    "key": "tanto",
    "reach": 3.0,
    "m1": [
      {
        "anim": "animation.uc.tanto.m1_1",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.3
      },
      {
        "anim": "animation.uc.tanto.m1_2",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.tanto.m1_3",
        "len": 17,
        "hit": 8,
        "chain": 14,
        "grace": 20,
        "dmg": 5,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.tanto.m1_4",
        "len": 13,
        "hit": 4,
        "chain": 10,
        "grace": 20,
        "dmg": 5,
        "kb": 0.5
      },
      {
        "anim": "animation.uc.tanto.m1_5",
        "len": 14,
        "hit": 5,
        "chain": 11,
        "grace": 20,
        "dmg": 8,
        "kb": 0.7
      }
    ],
    "special": {
      "len": 20,
      "cd": 100,
      "name": "Leaping Stab",
      "hits": [
        [
          5,
          "dash",
          0,
          1.4,
          0.4
        ],
        [
          10,
          "cone",
          9,
          0.6,
          0.2
        ]
      ]
    },
    "special2": null,
    "draw": {
      "anim": "animation.uc.tanto.draw",
      "len": 2,
      "sw": 1,
      "hit": -1
    },
    "sheathe": {
      "anim": "animation.uc.tanto.sheathe",
      "len": 2,
      "sw": 1
    },
    "finisher": {
      "len": 90,
      "name": "Last Breath",
      "sw": -1,
      "hits": [
        [
          20,
          6
        ],
        [
          26,
          6
        ],
        [
          45,
          -1
        ]
      ],
      "shot2": 31
    },
    "nv": {
      "1": {
        "id": "uc:tanto_n1",
        "drid": "uc:tanto_n1_drawing",
        "shid": "uc:tanto_n1_sheathing",
        "m1": [
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 29,
            "hit": 10,
            "chain": 24,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          },
          {
            "len": 34,
            "hit": 11,
            "chain": 28,
            "grace": 10
          }
        ],
        "draw": {
          "len": 26,
          "sw": 11
        },
        "sheathe": {
          "len": 26,
          "sw": 17
        }
      },
      "2": {
        "id": "uc:tanto_n2",
        "drid": "uc:tanto_n2_drawing",
        "shid": "uc:tanto_n2_sheathing",
        "m1": [
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 24,
            "hit": 8,
            "chain": 20,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 8,
            "chain": 19,
            "grace": 10
          },
          {
            "len": 28,
            "hit": 9,
            "chain": 23,
            "grace": 10
          }
        ],
        "draw": {
          "len": 22,
          "sw": 9
        },
        "sheathe": {
          "len": 22,
          "sw": 14
        }
      },
      "3": {
        "id": "uc:tanto_n3",
        "drid": "uc:tanto_n3_drawing",
        "shid": "uc:tanto_n3_sheathing",
        "m1": [
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 7,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 19,
            "hit": 6,
            "chain": 16,
            "grace": 10
          },
          {
            "len": 23,
            "hit": 7,
            "chain": 19,
            "grace": 10
          }
        ],
        "draw": {
          "len": 17,
          "sw": 7
        },
        "sheathe": {
          "len": 17,
          "sw": 11
        }
      }
    }
  }
};
const STABLE = {};                                   // in-between versions -> where they settle if a move is interrupted
for (const w of Object.values(WEAPONS).slice()) {
  for (const v of [w.sid, w.drid, w.shid, w.spid, w.xid]) WEAPONS[v] = w;
  STABLE[w.drid] = w.sid; STABLE[w.shid] = w.id; STABLE[w.spid] = w.id; STABLE[w.xid] = w.id;
  if (w.iaid) { WEAPONS[w.iaid] = w; STABLE[w.iaid] = w.id; WEAPONS[w.atkid] = w; STABLE[w.atkid] = w.id; }
  for (const v of [w.paid, w.pdid, ...Object.values(w.dash)]) { WEAPONS[v] = w; STABLE[v] = w.id; }
  if (w.sp2id) { WEAPONS[w.sp2id] = w; STABLE[w.sp2id] = w.id; }
  if (w.stid) { WEAPONS[w.stid] = w; STABLE[w.stid] = w.id; }        // (v2.47.28) the stunned version: no attack, no move answers it
  if (w.nv) for (const T of [1, 2, 3]) { const v = w.nv[T]; WEAPONS[v.id] = w; WEAPONS[v.drid] = w; WEAPONS[v.shid] = w; STABLE[v.drid] = w.sid; STABLE[v.shid] = v.id; }   // (v2.47.46) the beginner's versions
  if (w.nv) { w.n0 = w.id + "_n0"; WEAPONS[w.n0] = w; }      // (v2.47.58) Held: the weapon in the hands, no swing
}

const CHAIN_AT = 0.72, CHAIN_GRACE = 8, ARC = 0.25, AUTO_SHEATHE = 240, DOUBLE_TAP = 8, EXEC_HP = 0.4;
const held = new Map(), state = new Map(), scriptHit = new Map(), execs = new Map();
const PITCH = new Proxy({ katana: 1.35, fang: 1.7, longsword: 0.8, machete: 1.2, hatchet: 1.0, arming_sword: 1.3, lance: 0.85, nodachi: 1.05, naginata: 0.95, yari: 1.0, kunai: 1.8, rondel: 1.6, tanto: 1.6 }, { get: (o, k) => o[k] ?? 1.2 });

function S(p) {
  let s = state.get(p.id);
  if (!s) { s = { step: 0, chainAt: 0, endAt: 0, queued: false, seq: 0, busy: 0, spCd: 0, lastIn: -1, lastUse: -99, last: 0, sneak: false, sneakAt: -99, drawn: false }; state.set(p.id, s); }
  return s;
}
function ok(e) { try { return !!e && e.isValid !== false; } catch (x) { return false; } }
function facing(p) { const yr = p.getRotation().y * Math.PI / 180; return { x: -Math.sin(yr), z: Math.cos(yr) }; }
function sound(p, id, pitch, volume) { try { p.dimension.playSound(id, p.location, { pitch: pitch, volume: volume === undefined ? 1 : volume }); } catch (e) {} }
function particle(dim, id, loc) { try { dim.spawnParticle(id, loc); } catch (e) {} }
function cmd(p, c) { try { p.runCommand(c); } catch (e) {} }
function bar(p, t) {}                                   // no action bar text
const cdSaid = new Map();
function cdChat(p, name, ticks) {                         // a cooldown, told in chat (once per try, not spammed)
  const k = p.id + name, now = system.currentTick; if (now - (cdSaid.get(k) || -99) < 10) return; cdSaid.set(k, now);
  try { p.sendMessage("§7" + name + " §8- §cready in " + (ticks / 20).toFixed(1) + "s"); } catch (e) {}
}
// Animations are NOT played from here: the player's JSON animation controller plays them when it sees
// which version of the weapon is in hand (drawing / sheathing / special / exec), and the M1 combo from the attack click.
function remake(it, want) {
  const n = new ItemStack(want, 1);
  try { if (it.nameTag) n.nameTag = it.nameTag; } catch (e) {}
  try { n.setLore(it.getLore()); } catch (e) {}
  try { const a = it.getComponent("minecraft:enchantable"), b = n.getComponent("minecraft:enchantable"); if (a && b) b.addEnchantments(a.getEnchantments()); } catch (e) {}
  return n;
}
function setVar(p, s, want) {
  try {
    const eq = p.getComponent("minecraft:equippable"), it = eq.getEquipment(EquipmentSlot.Mainhand); if (!it || !WEAPONS[it.typeId]) return;
    if (WEAPONS[it.typeId] !== WEAPONS[want]) return;          // (v2.47.19) switched to another weapon meanwhile: not that one
    if (it.typeId !== want) eq.setEquipment(EquipmentSlot.Mainhand, remake(it, want));
    s.tslot = STABLE[want] ? p.selectedSlotIndex : -1;
  } catch (e) {}
}
function settle(p, id) {                              // (v2.47.46) where an in-between version settles: for a beginner, his own version
  const st = STABLE[id], w = WEAPONS[id]; if (!st || !w) return st;
  return (st === w.id || NVIDS[st]?.[2] === "id") ? holdId(p, w) : st;
}
function setDrawn(p, s, v) { s.drawn = v; const w = held.get(p.id); if (w) setVar(p, s, v ? holdId(p, w) : w.sid); }
function fixSlot(p, s) {                              // a move was interrupted: put the left-over in-between version back to normal
  const i = s.tslot; s.tslot = -1;
  try { const c = p.getComponent("minecraft:inventory").container, it = c.getItem(i), st = it && settle(p, it.typeId); if (st) c.setItem(i, remake(it, st)); } catch (e) {}
}
// (v2.47.19, Tryoo) fast weapon switching: any in-between version left in the hotbar (not the one in use) is put back to normal, and the
// one in hand too once no move is running - so a quick swap never leaves you holding a version with no stance (Minecraft's own poses)
function sweepHotbar(p, s, now, mv) {
  let c, sel = -1; try { c = p.getComponent("minecraft:inventory").container; sel = p.selectedSlotIndex; } catch (e) { return; }
  for (let i = 0; i < 9; i++) {
    let it; try { it = c.getItem(i); } catch (e) { continue; }
    const st = it && settle(p, it.typeId); if (!st) continue;
    if (i === sel) {
      const w = WEAPONS[it.typeId], out = isOut(w, it.typeId);
      if (s.tslot === i || now <= Math.max(s.busy || 0, s.endAt || 0) + 10 || (mv && out) || s.parry || s.dash || execs.has(p.id) || playerStunned(p)) continue;
    }
    try { c.setItem(i, remake(it, st)); } catch (e) {}
  }
}
function later(p, s, seq, ticks, fn) { system.runTimeout(() => { if (ok(p) && s.seq === seq) { try { fn(); } catch (e) {} } }, Math.max(1, ticks)); }

function living(p, center, radius) {
  const out = []; let list = [];
  try { list = p.dimension.getEntities({ location: center, maxDistance: radius, excludeTypes: ["minecraft:item", "minecraft:xp_orb"] }); } catch (e) { return out; }
  for (const t of list) {
    if (t.id === p.id) continue;
    try { if (!t.getComponent("minecraft:health")) continue; } catch (e) { continue; }
    out.push(t);
  }
  return out;
}
function cone(p, range, minDot) {
  let origin, dir; try { origin = p.getHeadLocation(); dir = p.getViewDirection(); } catch (e) { return []; }
  return living(p, origin, range).filter((t) => {
    const to = { x: t.location.x - origin.x, y: t.location.y + 1 - origin.y, z: t.location.z - origin.z };
    const len = Math.hypot(to.x, to.y, to.z) || 1;
    return len < 1.3 || (to.x * dir.x + to.y * dir.y + to.z * dir.z) / len >= minDot;
  });
}
// Real damage from our moves: flagged so the entityHurt guard lets it through.
const fight = new Map();                                 // entity id -> last tick we hit it (health bar shows for 10s)
function strike(p, t, dmg, kb, lift, quiet) {
  if (p.typeId === "minecraft:player" && !execs.has(p.id) && playerStunned(p)) return;     // (v2.47.27) stunned: your blows do nothing
  if (p.typeId === "minecraft:player" && !execs.has(p.id) && npcDefends(p, t)) return;      // (v2.47.27) dodged or parried
  scriptHit.set(t.id, system.currentTick + 1); fight.set(t.id, system.currentTick);
  try { t.applyDamage(dmg, { cause: "entityAttack", damagingEntity: p }); } catch (e) {}
  if (kb > 0) {
    try { let dx = t.location.x - p.location.x, dz = t.location.z - p.location.z; const l = Math.hypot(dx, dz) || 1; t.applyKnockback({ x: dx / l * kb, z: dz / l * kb }, lift || 0); } catch (e) {}
  }
  // (v2.47.93, Tryoo: "remove the star particles when I hit with the weapons") no stars on a blow
}

// ------------------------------------------------------------------ draw / sheathe
function drawWeapon(p, w, s, now, cut) {
  const nv = novice(p, w);
  if (nv) {                                                 // (v2.47.46) a beginner's draw: his own version of the weapon, his own animation
    const L = nv.draw.len, seq = ++s.seq;
    s.busy = now + L; s.chainAt = s.busy; s.endAt = s.busy; s.step = 0; s.queued = false; s.last = now;
    setVar(p, s, nv.drid);
    later(p, s, seq, Math.round(nv.draw.sw * 0.55), () => sound(p, "armor.equip_iron", 0.8, 0.4));
    later(p, s, seq, nv.draw.sw, () => sound(p, "armor.equip_iron", 1.2, 0.7));
    later(p, s, seq, L, () => setDrawn(p, s, true));
    return;
  }
  // (v2.47.106, Tryoo: "at the katana's master level, when I draw my hand animates two times and the katana shows though I did not attack")
  // the True Form katana is drawn the iai way: no draw of its own - the hand goes to the hilt, the blade stays in the saya, and the first
  // swing is the draw-cut out of it (startM1: hit 1 from the saya). The draw animation, then the draw-cut, was the hand moving twice.
  if (w.iaid) {
    const seq = ++s.seq; s.busy = now + 2; s.chainAt = s.busy; s.endAt = s.busy; s.step = 0; s.queued = false; s.last = now;
    setDrawn(p, s, true); later(p, s, seq, 1, () => sound(p, "armor.equip_iron", 0.6, 1.3));
    return;
  }
  const d = w.draw, seq = ++s.seq;
  s.busy = now + d.len; s.chainAt = s.busy; s.endAt = s.busy; s.step = 0; s.queued = false; s.last = now;
  setVar(p, s, w.drid);
  later(p, s, seq, d.sw, () => sound(p, "armor.equip_iron", 1.4, 0.7));
  later(p, s, seq, d.len, () => setDrawn(p, s, true));
  if (cut && d.hit > 0) later(p, s, seq, d.hit, () => {
    const ts = cone(p, w.reach + 0.4, ARC);
    for (const t of ts) strike(p, t, Math.round(w.m1[0].dmg * 1.4), 0.5, 0.1);
    sound(p, ts.length ? "game.player.attack.strong" : "game.player.attack.nodamage", 1.5);
  });
}
function sheatheWeapon(p, w, s, now) {
  const nv = novice(p, w);
  if (nv) {                                                 // (v2.47.46) a beginner's sheathe: his own version, his own animation
    const L = nv.sheathe.len, seq = ++s.seq;
    s.busy = now + L; s.step = 0; s.queued = false; s.last = now;
    setVar(p, s, nv.shid);
    later(p, s, seq, Math.round(nv.sheathe.sw * 0.45), () => sound(p, "armor.equip_iron", 0.6, 0.4));
    later(p, s, seq, Math.round(nv.sheathe.sw * 0.7), () => sound(p, "armor.equip_iron", 0.7, 0.4));
    later(p, s, seq, nv.sheathe.sw, () => sound(p, "armor.equip_iron", 0.8, 0.8));
    later(p, s, seq, L, () => setDrawn(p, s, false));
    return;
  }
  const d = w.sheathe, seq = ++s.seq;
  s.busy = now + d.len; s.step = 0; s.queued = false; s.last = now;
  setVar(p, s, w.shid);
  later(p, s, seq, d.sw, () => sound(p, "armor.equip_iron", 0.8, 0.8));
  later(p, s, seq, d.len, () => setDrawn(p, s, false));
}

// ------------------------------------------------------------------ (v2.47.50, Tryoo) learning a weapon from people, not a book. "I join, I grind,
// I find out about skills as I go. A weapon I don't know I can't use. Its teacher tells me about it and, if I'm worth it, teaches me only
// to hold it; for my first swings I find someone with a little experience (a retired fighter, a townsman); then I get better by using it;
// and to unlock its full potential I have to kill the master of that weapon."
// Stages, each weapon on its own: 0 unknown - 1 held (its Teacher) - 2 Starter (a Veteran) - 3 Trained, 4 Refined (fighting with it:
// 1 XP a blow that lands, 4 a kill) - 5 True Form (its Master beaten: the real stance, combo, Weapon Art and Execution).
// Nothing is said in chat: a short note on the screen when something is learned. The bandits' machete and hatchet need no teaching.
const NOVICE = {"arming_sword": 1, "machete": 1, "hatchet": 1, "rondel": 1, "tanto": 1, "lance": 1, "katana": 1, "nodachi": 1, "longsword": 1, "fang": 1, "kunai": 1, "naginata": 1, "yari": 1};
const XP_TRAINED = 150, XP_REFINED = 500, TRIAL_KILLS = 10, PRACTICE_TICKS = 2400;
const STAGE_NAME = ["Unknown", "Held", "Starter", "Trained", "Refined", "True Form"];
const sCache = new Map();
function skills(p) {
  let m = sCache.get(p.id);
  if (!m) { try { m = JSON.parse(p.getDynamicProperty("uc:learn") ?? "{}"); } catch (e) { m = {}; } sCache.set(p.id, m); }
  return m;
}
// (v2.47.52, Tryoo: "add the beginner M1 for the hatchet and the machete") the bandits' weapons need no teacher: you start them as a beginner
// (Starter), get better by using them (Trained, Refined) and, as no master of them exists, their real moves come with 1000 XP
const FREE = { machete: 1, hatchet: 1, sword: 1, axe: 1 }, XP_TRUE_FREE = 1000;
// (v2.47.68, Tryoo: "after beating the master the moves unlock but slow - keep using them to reach the masters' real speed") his real combo,
// its swings slower by MS_SLOW (master_slow.py: the same animations, keyframes later), in his own version of the weapon (<id>_ms; the
// katana's _ms_iai / _ms_atk) until MS_FLUENT of its swings have landed - then the real speed. Weapons with no master stay as they are.
const MS_SLOW = 1.3, MS_FLUENT = 200, MSIDS = {};
for (const w of Object.values(WEAPONS).slice()) {
  if (!w.nv || FREE[w.key] || w.light || w.ms) continue;
  w.ms = { id: w.id + "_ms", m1: w.m1.map((a) => ({ ...a, len: Math.round(a.len * MS_SLOW), hit: Math.round(a.hit * MS_SLOW), chain: Math.round(a.chain * MS_SLOW) })) };
  WEAPONS[w.ms.id] = w; MSIDS[w.ms.id] = w;
  if (w.iaid) { w.ms.iaid = w.id + "_ms_iai"; w.ms.atkid = w.id + "_ms_atk"; for (const v of [w.ms.iaid, w.ms.atkid]) { WEAPONS[v] = w; STABLE[v] = w.id; MSIDS[v] = w; } }
}
function slowMs(p, w) { if (!w.ms) return false; const d = sk(p, w.key); return d.ms === 1 && (d.fx || 0) < MS_FLUENT && stageOf(p, w) >= 5; }
function isOut(w, id) { return !!w && (id === w.atkid || id === w.iaid || (!!w.ms && (id === w.ms.atkid || id === w.ms.iaid))); }
function msGain(p, w) {
  const d = sk(p, w.key); d.fx = (d.fx || 0) + 1; saveSkills(p);
  if (d.fx === MS_FLUENT) { sound(p, "random.totem", 1, 1.2); note(p, `§6${WTITLE[w.key] || WNAME(w)}`, "§fThe master's speed - the combo is yours as he fought it"); }
}
function sk(p, key) { const m = skills(p); const d = (m[key] ??= { st: FREE[key] ? 2 : 0, xp: 0, trial: -1, kills: 0, hold: 0 }); if (FREE[key] && d.st < 2) d.st = 2; return d; }
function saveSkills(p) { try { p.setDynamicProperty("uc:learn", JSON.stringify(skills(p))); } catch (e) {} }
function stageOf(p, w) { return w.light ? sk(p, w.key).st : !w.nv || !NOVICE[w.key] ? 5 : sk(p, w.key).st; }
function has(p, w, id) { return stageOf(p, w) >= 5; }                                   // (Weapon Art / Execution / True Form)
function tierOf(p, w) { const st = stageOf(p, w); return st >= 5 ? 0 : st <= 2 ? 1 : st - 1; }     // which beginner animations (n1..n3), 0 = the real ones
function holdId(p, w) { const T = tierOf(p, w); return T ? (T === 1 && stageOf(p, w) === 1 && w.n0 ? w.n0 : w.nv[T].id) : slowMs(p, w) ? w.ms.id : w.id; }
function novice(p, w) { const T = tierOf(p, w); return T ? w.nv[T] : null; }
function masteryLv(p, w) { return stageOf(p, w) >= 5 ? 2 : 0; }
function knowsSkill(p, w, id) {                              // (v2.47.60) its Weapon Art ("art") / Execution ("exec"): bought with skill points after True Form
  if (!w.nv || !NOVICE[w.key]) return true; if (stageOf(p, w) < 5) return false; return !!nodesOf(p, w.key)[id];
}
function masteryDmg(p, w) { return [1.0, 0.6, 0.75, 0.9][tierOf(p, w)]; }
function hurtChance(p, w) { const st = stageOf(p, w); if (st < 2 || st >= 5) return 0; const nd = nodesOf(p, w.key); return nd.foot ? 0 : nd.hands ? 0.03 : 0.08; }
const WNAME = (w) => (w.key || w).split("_").map((x) => x[0].toUpperCase() + x.slice(1)).join(" ");
const WTITLE = { katana: "Katana", nodachi: "Nodachi", longsword: "Longsword", arming_sword: "Steel Sword", lance: "Lance", naginata: "Naginata",
  yari: "Yari", fang: "Twin Daggers", kunai: "Kunai", rondel: "Rondel", tanto: "Tanto", machete: "Steel Sword", hatchet: "Hatchet", sword: "Sword", axe: "Axe", mace: "Mace & Hammer", staff: "Staff" };
// (v2.47.52) words on the screen go to our own line on the HUD (hpui.py), carried in front of the HP bar's codes in the title text - the
// game's title area is the HP bar's channel (a real title never showed, and it blanked the bar for a few seconds)
const msgs = new Map();
const abShown = new Map();                                   // player -> the overheard line last put on his action bar
function say(p, text, ticks) { msgs.set(p.id, { t: text, until: system.currentTick + (ticks || 60) }); }
function note(p, title, sub) { say(p, title + (sub ? "\n" + sub : ""), 80); }
function gainMastery(p, w, n) {
  if (n > 0) gainPlayer(p, n);                                // (v2.47.60) your own XP too
  if (!w.nv || (!NOVICE[w.key] && !w.light) || n <= 0) return;
  const d = sk(p, w.key); if (d.st < 1) return;
  const before = Math.floor(d.xp / XP_POINT); d.xp += n;
  if (!FREE[w.key] && Math.floor(d.xp / XP_POINT) > before) { sound(p, "random.orb", 0.8, 1.2); say(p, `§6+1 Skill Point §7(${WTITLE[w.key] || WNAME(w)})`, 50); }
  const up = !FREE[w.key] ? 0 : d.st === 2 && d.xp >= XP_TRAINED ? 3 : d.st === 3 && d.xp >= XP_REFINED ? 4 : d.st === 4 && d.xp >= XP_TRUE_FREE ? 5 : 0;
  if (up) { d.st = up; syncHold(p); sound(p, up === 5 ? "random.totem" : "random.levelup", 1.2, 0.7); note(p, `§6${WTITLE[w.key] || WNAME(w)}`, up === 5 ? "§fTrue Form - its real moves are yours" : `§f${STAGE_NAME[up]} - your hands remember more`); }
  saveSkills(p);
}
function masteryNeed(p) { sound(p, "note.bass", 0.6, 0.7); }
function hurtSelf(p, w, s, seq, at) {                       // a beginner's swing that nicks his own leg (the action bar says so)
  later(p, s, seq, at, () => {
    try { p.applyDamage(1 + Math.floor(Math.random() * 2), { cause: "override" }); } catch (e) {}
    try { p.playAnimation(`animation.uc.${w.key}.novice.hurt`, { controller: "uc_novice_hurt", blendOutTime: 0.15, stopExpression: "q.anim_time >= 1.0" }); } catch (e) {}
    sound(p, "game.player.hurt", 1.1, 0.9);
    try { p.onScreenDisplay.setActionBar("§cYou cut yourself!"); } catch (e) {}
  });
}
// (v2.47.52, Tryoo: "not 'you don't know how to use this weapon' on the action bar: the first time I hold it, something like 'what is this?
// a weapon, how do I use this'; each time I try to use it 'I don't know how to use this weapon', and later 'I still don't know'") - your own
// thoughts, in a line under the crosshair
const nagged = new Map(), tries = new Map();
const THINK = (t) => t.split("\n").map((l) => `§o§7${l}`).join("\n");
function firstSight(p, w) {
  const d = sk(p, w.key); if (d.st !== 0 || d.seen) return;
  d.seen = 1; saveSkills(p);
  say(p, THINK("What is this...?\nA weapon... but how am I supposed to use it?"), 90);
}
function unknownHint(p, w, st) {                              // trying to use a weapon you have not learned
  const k = p.id + w.key, now = system.currentTick; if ((nagged.get(k) || -999) > now - 50) return; nagged.set(k, now);
  const n = (tries.get(k) || 0) + 1; tries.set(k, n);
  masteryNeed(p);
  let t;
  if (st === 0) t = n <= 2 ? "I don't know how to use this weapon..." : n % 4 === 0 ? "I still don't know how to use this.\nMaybe someone out there could teach me." : "I still don't know how to use this weapon.";
  else t = n <= 2 ? "I can hold it now... but I don't know how to swing it." : n % 4 === 0 ? "I still can't swing it properly.\nSomeone who has fought with one could show me." : "I still don't know how to swing it.";
  say(p, THINK(t), 50);
}
// ---- the people who teach (uc:teacher_<weapon>, uc:veteran_<weapon>) and the masters (uc:master_<weapon>; the Shogun, Kage)
const LORE_W = {
  katana: "The katana is drawn and cut in one motion. Its edge is hard, its back soft; it bites deep but punishes a careless hand.",
  nodachi: "The nodachi is a field sword, longer than a man's arm and leg. It needs both hands, a wide stance and patience.",
  longsword: "The greatsword wins by reach and weight. Swing from the hips, not the arms, or it will swing you.",
  arming_sword: "The steel sword is a knight's companion: light, quick, made for the shield-side step and the thrust.",
  lance: "A lance on foot is a long, heavy spear. Its point keeps the enemy where you want him.",
  naginata: "The naginata sweeps. Its curved head keeps riders and swordsmen alike at a distance.",
  yari: "The yari is a straight spear: the thrust is everything. Keep the point between you and the enemy.",
  fang: "Twin fangs are close-in blades. One hand guards while the other strikes - or both strike at once.",
  kunai: "The kunai is a tool before it is a weapon: quick, close, quiet.",
  rondel: "The rondel dagger finds the gaps in armour. It is not for duels, it is for ending them.",
  tanto: "The tanto is the samurai's short blade, for the moment a long blade cannot move.",
};
const ROLE_OF = (id) => { const m = /^uc:(teacher|veteran|master)_(.+)$/.exec(id || ""); return m ? [m[1], m[2]] : null; };
const MASTER_OF = { "uc:shogun": "nodachi", "uc:kage": "kunai" };
function talk(p, e, role, key) {
  const d = sk(p, key), W_ = WTITLE[key] || WNAME(key), f = new ActionFormData(); let body, act = null;
  // (v2.47.67, Tryoo: "I don't want that menu on the teacher after I learned from him") once he has taught you: a word, no menu
  if (role === "teacher" && d.st >= 1) { say(p, `§6${W_} Teacher§f\n§7"You know how to hold the ${W_}. Now use it."`, 60); return; }
  if (role === "teacher") {
    f.title(`${W_} Teacher`);
    if (d.st >= 1) body = `"You already know how to hold the ${W_}. Now use it."\n\n§7${LORE_W[key]}`;
    else if (d.trial < 0) { body = `"The ${W_}? I will not teach it to just anyone.\n\nProve you can survive out there: defeat ${TRIAL_KILLS} hostile creatures, then come back to me."\n\n§7${LORE_W[key]}`; act = "trial"; }
    else if (d.kills < TRIAL_KILLS) body = `"Not yet. ${d.kills} of ${TRIAL_KILLS}. Come back when you have done it."`;
    else { body = `"You came back. Good.\n\nThe ${W_} - hold it like this. Not tighter, not looser. That is all for today: holding is not fighting."`; act = "hold"; }
  } else {
    f.title(`Old ${W_} Fighter`);                            // (v2.47.60) skills come with skill points now: he only talks
    body = d.st >= 2 ? `"Every blow that lands teaches your hands something. Keep at it."` : `"The ${W_}... I carried one, long ago. Those were hard years."`;
  }
  f.body(body);
  if (act === "trial") f.button("I will prove it"); else if (act === "hold") f.button("Teach me"); else if (act === "starter") f.button("Show me");
  const sells = role === "teacher" && WOODEN.has(key);                // (v2.47.55) a teacher sells the weapon's wooden practice version - (v2.47.57) and the Skill Book
  if (sells) f.button(`Buy a Wooden ${W_}\n§8${coinText(WOOD_PRICE)}`);
  if (role === "teacher") f.button(`Buy a Skill Book\n§8${coinText(BOOK_PRICE)}`);
  f.button("Goodbye");
  f.show(p).then((r) => {
    if (r.canceled || r.selection === undefined) return;
    const b0 = act ? 1 : 0;
    if (sells && r.selection === b0) { buyWooden(p, key, W_); return; }
    if (role === "teacher" && r.selection === b0 + (sells ? 1 : 0)) { buyThing(p, "uc:skill_book", "Skill Book", BOOK_PRICE, '"Read it well. It shows what your hands know."'); return; }
    if (!act || r.selection !== 0) return;
    if (act === "trial") { d.trial = system.currentTick; d.kills = 0; saveSkills(p); note(p, `§7${W_} Teacher`, `§fDefeat ${TRIAL_KILLS} hostile creatures`); }
    else if (act === "hold") { d.st = Math.max(d.st, 1); saveSkills(p); syncHold(p); sound(p, "random.levelup", 1, 0.7); note(p, `§6${W_}`, "§fYou can hold it now"); }
    else if (act === "starter") { d.st = Math.max(d.st, 2); saveSkills(p); syncHold(p); sound(p, "random.levelup", 1, 0.7); note(p, `§6${W_}`, "§fStarter - your first swings"); }
  }).catch(() => {});
}
// (v2.47.52, Tryoo: "no boss bar for the master teachers until I ask them to teach me") a master is met like anyone else; ask him to teach
// you and he duels you - only then his boss bar shows and he fights. The duel ends when one of you falls, or you leave (64 blocks, 1 minute).
const duels = new Map();                                       // master id -> { pid, far }
function duelOn(p, e) { try { e.triggerEvent("uc:duel_on"); } catch (x) {} duels.set(e.id, { pid: p.id, far: 0 }); sound(p, "mob.wither.spawn", 0.35, 1.3); }
function duelOff(e) { duels.delete(e.id); try { e.triggerEvent("uc:duel_off"); } catch (x) {} }
// (v2.47.69, Tryoo: "make the masters funny, each by the weapon he mastered")
const MFUN = {
  katana: ["I once cut a falling leaf into four before it touched the ground. You would cut your own sandal. Come back when your feet stop arguing with your hands.",
           "Ah. You hold it like a katana now, not like a vegetable knife. Draw - make me spill my tea, and the way of the katana is yours.",
           "You already walk the way of the katana. Go. Cut something that deserves it. Not my tea.", "Steel out. Tea down. Begin!"],
  naginata: ["My naginata is longer than your patience and both your arms together. Grow some reach first, little one.",
             "You keep your enemies a pole's length away now. Keep ME there - and the naginata's way is yours.",
             "You fight like a broom with ambitions. That is a compliment. Go.", "Mind the blade. And the other end. And the middle."],
  yari: ["One spear's length away, please. ...More. More. There. That is where beginners stand. Forever.",
         "Breathe in, poke. Breathe out, poke. Enlightenment is mostly poking. Face me, and we see how enlightened you are.",
         "The spear is long, life is short, and you have understood both. Go in peace. Poke wisely.", "I will now pray for you. Briefly."],
  fang: ["Two daggers! Two cups of tea! Two naps a day! ...You can barely manage one dagger. Come back with double.",
         "Ohoho, you hold both like you mean it! Strike me twice before I strike you twice - and the twin fangs are yours. No shirts, no excuses!",
         "Two daggers, two good hands. That is two more than most. Off you go, off you go!", "Hoo! Both hands, kid. Both!"],
  tanto: ["You... can see me? Impossible. I am one with the shadows. ...You are standing in my shadow. Move. You are not ready.",
          "A tanto is a whisper, not a shout. You whisper well now. Find me in the fight - if you can - and its way is yours.",
          "You saw me coming? Good. That means my teaching worked. Or my knees.", "Now you see me... now you still see me. Hm. Knees are not what they were."],
  longsword: ["The longsword is a weapon of patience, of discipline, of history, of honour, of - wait, where are you going? I was just getting started.",
              "Long blade, long story short: survive me, and the longsword's way is yours. That was the short version. Be grateful.",
              "You wield the longsword properly. I have a forty-minute speech about that. ...No? Fair.", "En garde! Mind the long end."],
  arming_sword: ["Mud on your boots, rust on your blade, and you hold it like a soup ladle. A gentleman's weapon deserves a gentleman.",
                 "Your blade is clean, your grip is honest. Splendid. Shall we cross swords like civilised people? Win, and the steel sword's way is yours.",
                 "You know the blade now. Do keep it polished. I will be checking.", "After you. No, I insist. ...Ha! Too slow!"],
  lance: ["My horse taught me everything about the lance. I taught him nothing - he is very smug about it. You look like you have never even fed a horse.",
          "A lance is a spear with a horse in it. You understand that now. Face me - win, and the mounted warrior's way is yours. My horse will judge.",
          "You ride with the lance now. My horse approves. He approves of nobody.", "CHAAARGE! ...Sorry. Habit."],
  rondel: ["Lost this eye to a rondel. Won the fight, though - ask the other fellow. Oh, right, you can't. You would lose both eyes and the fight.",
           "You stab like someone who read the manual. Now stab like someone who tore it up. Beat me, and the rondel's way is yours.",
           "Off you go, sharp one. Point first, always. Never handle first. Trust me.", "Heh. Mind your eyes."],
};
function talkMaster(p, e, key) {
  const d = sk(p, key), W_ = WTITLE[key] || WNAME(key), f = new ActionFormData().title(e.nameTag || `Master of the ${W_}`), F_ = MFUN[key];
  if (d.st >= 5) { say(p, `§6${e.nameTag || W_}§f\n§7"${F_ ? F_[2] : `You already walk the way of the ${W_}.`}"`, 80); return; }   // (v2.47.67) learned: a word, no menu
  let body, act = false;
  if (d.st < 4) body = `"${F_ ? F_[0] : `You? You still swing the ${W_} like a beginner. I do not cross blades with beginners.`}"`;   // (v2.47.57; v2.47.60 no hint)
  else { body = `"${F_ ? F_[1] : `You want to learn the true way of the ${W_}? Draw your blade and face me - if you can stand against me, its way is yours.`}"\n\n§7${LORE_W[key]}`; act = true; }
  f.body(body); if (act) f.button("Teach me"); f.button("Goodbye");
  f.show(p).then((r) => {
    if (!act || r.canceled || r.selection !== 0 || !ok(e) || !ok(p)) return;
    duelOn(p, e); note(p, `§6${e.nameTag || W_}`, `§f"${F_ ? F_[3] : "Then show me."}"`);
  }).catch(() => {});
}
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  const r = ROLE_OF(ev.target?.typeId); if (!r) return;
  if (r[0] === "master" && duels.has(ev.target.id)) return;   // mid-duel: no talking
  ev.cancel = true; const p = ev.player, e = ev.target;
  system.run(() => { try { e.teleport(e.location, { facingLocation: p.location }); } catch (x) {} if (r[0] === "master") talkMaster(p, e, r[1]); else talk(p, e, r[0], r[1]); });
});
system.runInterval(() => {
  for (const [id, du] of duels) {
    const e = world.getEntity(id), p = world.getEntity(du.pid);
    if (!ok(e)) { duels.delete(id); continue; }
    let far = !ok(p) || p.dimension.id !== e.dimension.id; if (!far) { const dx = p.location.x - e.location.x, dz = p.location.z - e.location.z; far = dx * dx + dz * dz > 64 * 64; }
    du.far = far ? du.far + 1 : 0; if (du.far >= 3) duelOff(e);
  }
}, 20 * 20);
world.afterEvents.entityDie.subscribe((ev) => {                  // you fell: the master lowers his blade
  if (ev.deadEntity?.typeId !== "minecraft:player") return; const pid = ev.deadEntity.id;
  for (const [id, du] of duels) if (du.pid === pid) { const e = world.getEntity(id); if (ok(e)) duelOff(e); else duels.delete(id); }
});
// ---- (v2.47.55, Tryoo: "teachers are rare: once I have a weapon I can craft its wooden form and learn from it how to hold the real one")
// the wooden practice weapons (wooden.py): every blow that lands with one is practice; 40 and you can hold the real weapon (Held)
// ---- (v2.47.57, Tryoo: "custom coins as money, like the medieval ages, to buy and sell") copper, silver and gold coins (coins.py):
// 9 copper make a silver, 9 silver a gold. Prices are in copper; a purse pays with whatever coins it holds and gets its change back.
const COIN = [["uc:gold_coin", 81], ["uc:silver_coin", 9], ["uc:copper_coin", 1]];
const WOOD_PRICE = 27, BOOK_PRICE = 81;                                   // 3 silver; 1 gold
function coinText(v) { const g = Math.floor(v / 81), sv = Math.floor((v % 81) / 9), c = v % 9; return [g && `${g} gold`, sv && `${sv} silver`, c && `${c} copper`].filter(Boolean).join(", ") || "free"; }
function purse(p) { let v = 0; try { const c = p.getComponent("minecraft:inventory").container; for (let i = 0; i < c.size; i++) { const it = c.getItem(i); const k = COIN.find((x) => x[0] === it?.typeId); if (k) v += k[1] * it.amount; } } catch (x) {} return v; }
function giveCoins(p, v) {
  let c; try { c = p.getComponent("minecraft:inventory").container; } catch (x) { return; }
  for (const [id, val] of COIN) { let n = Math.floor(v / val); v -= n * val; while (n > 0) { const k = Math.min(64, n); n -= k; try { const left = c.addItem(new ItemStack(id, k)); if (left) p.dimension.spawnItem(left, p.location); } catch (x) {} } }
}
function pay(p, cost) {
  const have = purse(p); if (have < cost) return false;
  try { const c = p.getComponent("minecraft:inventory").container; for (let i = 0; i < c.size; i++) { const it = c.getItem(i); if (COIN.some((x) => x[0] === it?.typeId)) c.setItem(i, undefined); } } catch (x) { return false; }
  giveCoins(p, have - cost); return true;
}
function buyThing(p, id, name, cost, line) {
  if (!pay(p, cost)) { say(p, `§7"${coinText(cost)}. Come back when you have it."`, 60); sound(p, "note.bass", 0.8, 0.8); return; }
  try { const left = p.getComponent("minecraft:inventory").container.addItem(new ItemStack(id, 1)); if (left) p.dimension.spawnItem(left, p.location); } catch (x) {}
  sound(p, "random.orb", 0.8, 1.2); say(p, `§6${name}§f\n§7${line}`, 70);
}
// ---- the wooden practice weapons (wooden.py). (v2.47.57, Tryoo: "holding a wooden one at once teaches me how to hold the real one; and it
// teaches only a little about swinging - up and down, left and right, scarce swings; my hand slips now and then and drops it")
const WOODEN = new Set(["katana", "nodachi", "longsword", "arming_sword", "lance", "naginata", "yari", "fang", "kunai", "rondel", "tanto"]);
function buyWooden(p, key, W_) { buyThing(p, `uc:wooden_${key}`, `Wooden ${W_}`, WOOD_PRICE, '"Train with it. It will teach your hands."'); }
system.runInterval(() => {                                                // holding a wooden one: you learn how to hold the real weapon
  for (const p of world.getAllPlayers()) {
    const id = mainId(p); if (!id || !id.startsWith("uc:wooden_")) continue;
    const key = id.slice(10); if (!WOODEN.has(key)) continue;
    const d = sk(p, key); if (d.st >= 1) continue;
    d.st = 1; d.found = 1; saveSkills(p); sound(p, "random.levelup", 1, 0.8);
    note(p, `§6${WTITLE[key] || WNAME(key)}`, "§fThe wooden one shows your hands how to hold the real one");
  }
}, 10);
// its two crude swings: one top to bottom, one side to side (the weapon's own Starter swings), slow; the grip slips now and then
const WOOD_SW = { katana: [1, 4], nodachi: [1, 4], longsword: [1, 4], arming_sword: [3, 4], lance: [1, 3], naginata: [5, 3], yari: [1, 3], fang: [3, 4],
  kunai: [5, 2], rondel: [5, 2], tanto: [5, 2] };
const woodS = new Map();
const WOOD_FAST = 1.8;                                       // (v2.47.67, Tryoo: "make the wooden ones' slash fast") wooden.py plays them this much quicker
// (v2.47.67, Tryoo: "why can I break blocks with the wooden weapons - I don't want that") they break nothing
world.beforeEvents.playerBreakBlock.subscribe((e) => { try { if (e.itemStack?.typeId?.startsWith("uc:wooden_") || mainId(e.player)?.startsWith("uc:wooden_")) e.cancel = true; } catch (x) {} });
function swingsOwnBlow(p) {
  const id = mainId(p); if (!id) return false;
  if (id.startsWith("uc:wooden_")) return WOODEN.has(id.slice(10));
  const w = WEAPONS[id]; if (w) return w.key !== "hatchet";              // the hatchet chops on attack, like Minecraft's axe
  const ls = lightSetOf(p, id); return !!ls && ls !== "axe" && ls !== "punch" && lightMastered(p, ls);
}
function woodSwing(p) {
  const id = mainId(p); if (!id || !id.startsWith("uc:wooden_")) return false;
  const key = id.slice(10); if (!WOODEN.has(key)) return false;
  const w = Object.values(WEAPONS).find((x) => x.key === key && x.nv); if (!w) return true;
  clumsySwing(p, w, id, null);
  return true;
}
// (v2.47.60, Tryoo: "give the actual weapon the swing we use for the wooden ones") Held: the real weapon swings the same two clumsy swings
// (played on your side: wooden.py), lands for little, teaches your hands a little (XP) - and sometimes slips out of your grip
// (v2.47.112, Tryoo: "before any stats, the swing shows but the hit counts per tap - make my every tap a hit") the swing your screen
// plays (uc_wood controller) and the blow here now keep the same clock: the same two swings in the same order (back to the first after
// 0.6 s at rest), each as long as on your screen, and a tap made during a swing is kept and swung right after it, here and on your screen.
// Every tap is a swing, every swing lands its blow when the blade does.
const WOOD_LEN = {"katana": [0.925, 0.85], "nodachi": [0.925, 0.85], "longsword": [0.925, 0.85], "arming_sword": [0.875, 0.8], "lance": [0.8, 0.8], "naginata": [0.975, 0.85], "yari": [0.8, 0.8], "fang": [0.725, 0.725], "kunai": [0.85, 0.7], "rondel": [0.85, 0.7], "tanto": [0.85, 0.7]};
function clumsySwing(p, w, id, real) {
  const key = w.key, now = system.currentTick, st = woodS.get(p.id) || { busy: 0, n: 0, q: 0 }; woodS.set(p.id, st);
  if (!WOOD_SW[key] || !WOOD_LEN[key] || st.tap === now) return; st.tap = now;          // one tap, one swing (a tap on a mob comes twice)
  if (now < st.busy) { st.q = 1; return; }
  if (now > st.busy + 12) st.n = 0;
  const j = st.n++ % 2, i = WOOD_SW[key][j], mt = w.nv[1].m1[i - 1], L = Math.max(4, Math.round(WOOD_LEN[key][j] * 20)), hit = Math.max(1, Math.round(L * mt.hit / mt.len));
  st.busy = now + L; st.q = 0;
  system.runTimeout(() => { if (st.q && ok(p) && mainId(p) === id) { st.q = 0; clumsySwing(p, w, id, real); } }, L);
  system.runTimeout(() => {
    if (!ok(p) || mainId(p) !== id) return;
    sound(p, "game.player.attack.nodamage", 0.7, 0.8);
    if (!real) {
      const ts = cone(p, w.reach * 0.85, ARC); for (const t of ts) strike(p, t, 2, 0.15, 0.02);
      if (ts.length) sound(p, "dig.wood", 0.8, 1.3);
      return;
    }
    const ts = cone(p, w.reach * 0.85, ARC), dmg = avg(w.m1.map((h) => h.dmg)) * 0.35;
    for (const t of ts) strike(p, t, dmg, 0.2, 0.02);
    if (ts.length) gainMastery(p, w, ts.length);
  }, hit);
  if (Math.random() < (real ? 0.08 : 0.12)) system.runTimeout(() => {    // the hand slips: it flies out of the grip
    if (!ok(p) || mainId(p) !== id) return;
    try {
      const eq = p.getComponent("minecraft:equippable"), it = eq.getEquipment(EquipmentSlot.Mainhand); eq.setEquipment(EquipmentSlot.Mainhand, undefined);
      const drop = real ? remake(it, w.sid) : it;
      stickWeapon(p, drop, key, real ? (w.atkid || w.id) : id);         // (v2.47.69) it sticks in the block where it lands
      sound(p, real ? "random.anvil_land" : "dig.wood", real ? 0.3 : 1, real ? 1.6 : 0.9); say(p, THINK("Ah-! It slipped out of my hand..."), 60);
    } catch (x) {}
  }, hit + 2);
  banditTaunt(p, 0.6);
}
// ---- (v2.47.57, Tryoo: "the bandits make fun of me when I use a weapon I don't know how to use") bandits within earshot jeer
const TAUNT = ["Hah! You hold that like a broom!", "Careful, you'll cut your own leg off!", "Is that a sword or a stick, boy?", "My grandmother swings better than that!",
  "Who taught you that - a chicken?", "Put it down before you hurt yourself!", "Hahaha! Look at this one!", "You call that a swing?"];
const tauntAt = new Map();
function banditTaunt(p, chance) {
  const now = system.currentTick; if ((tauntAt.get(p.id) || 0) > now || Math.random() > chance) return;
  let bs = []; try { bs = p.dimension.getEntities({ location: p.location, maxDistance: 16, families: ["bandit"] }); } catch (x) { return; }
  if (!bs.length) return;
  const b = bs[Math.floor(Math.random() * bs.length)]; tauntAt.set(p.id, now + 160);
  let nm = "Bandit"; try { nm = b.nameTag || "Bandit"; } catch (x) {}
  say(p, `§c${nm}: §f"${TAUNT[Math.floor(Math.random() * TAUNT.length)]}"`, 70);
  try { b.dimension.playSound("mob.pillager.celebrate", b.location, { pitch: 1.1, volume: 1 }); } catch (x) {}
}
// ---- (v2.47.57) a weapon you have only picked up shows in the Skill Book too (as ??? until you know it)
system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    let c; try { c = p.getComponent("minecraft:inventory").container; } catch (x) { continue; }
    const seen = new Set();
    for (let i = 0; i < c.size; i++) { const it = c.getItem(i); const w = it && WEAPONS[it.typeId]; if (w && w.nv && NOVICE[w.key] && !seen.has(w.key)) { seen.add(w.key); markFound(p, w); } }
  }
}, 40);
world.afterEvents.entityDie.subscribe((ev) => {
  try {
    const dd = ev.deadEntity, p = ev.damageSource?.damagingEntity; if (p?.typeId !== "minecraft:player") return;
    const mk = MASTER_OF[dd?.typeId] || (ROLE_OF(dd?.typeId)?.[0] === "master" ? ROLE_OF(dd.typeId)[1] : null);
    if (mk) {                                                  // a master beaten: his weapon's full form
      const d = sk(p, mk);
      if (d.st < 5) { d.st = 5; d.ms = 1; d.fx = 0; saveSkills(p); system.run(() => syncHold(p)); sound(p, "random.totem", 1, 0.8); note(p, `§6${WTITLE[mk]} - True Form`, "§fThe master's moves are yours - slow in your hands yet: keep using them"); }
    }
    let fam = []; try { fam = dd.getComponent("minecraft:type_family")?.getTypeFamilies?.() || []; } catch (x) {}
    const hostile = fam.includes("monster") || fam.includes("bandit") || fam.includes("samurai_clan");
    if (hostile) { const m = skills(p); let ch = false; for (const k in m) if (m[k].trial >= 0 && m[k].st === 0 && m[k].kills < TRIAL_KILLS) { m[k].kills++; ch = true; } if (ch) saveSkills(p); }
    const w = held.get(p.id), lk = !w && LPROG[lightSetOf(p, mainId(p))];
    if (w) gainMastery(p, w, 4); else if (lk) gainMastery(p, LBOOK[lk], 4); else gainPlayer(p, 4);
  } catch (e) {}
});
// (v2.47.66, Tryoo: "the axes - I cut trees, use axes for what axes are for, to raise the axe's XP") every log chopped with an axe or the
// Hatchet: 1 XP to it
const LOGRE = /(_log|_stem|_wood|_hyphae)$|^minecraft:(log|log2|wood)$/;
world.afterEvents.playerBreakBlock.subscribe((e) => {
  try {
    const id = e.brokenBlockPermutation?.type?.id, p = e.player; if (!id || !LOGRE.test(id) || !ok(p)) return;
    const mid = e.itemStackBeforeBreak?.typeId ?? mainId(p); if (!mid) return;
    const w = WEAPONS[mid];
    if (w && w.key === "hatchet") { const d = sk(p, "hatchet"); d.seen = 1; gainMastery(p, w, 1); return; }
    if (lightSetOf(p, mid) === "axe") { const d = sk(p, "axe"); d.seen = 1; gainMastery(p, LBOOK.axe, 1); }
  } catch (x) {}
});
// the book's numbers for Sword and Axe: their combos' own
system.run(() => { for (const k of ["sword", "axe", "mace", "staff"]) { const set = LIGHTSETS[k] || []; LBOOK[k].m1 = set.map((c) => ({ dmg: 6, len: c.cd })); LBOOK[k].reach = LREACH[k] || 3; } });
system.runInterval(() => {                                    // practice: time spent with a held weapon drawn
  for (const p of world.getAllPlayers()) {
    const w = held.get(p.id), s = state.get(p.id); if (!w || !w.nv || !s || !s.drawn) continue;
    const d = sk(p, w.key); if (d.st !== 1 || d.hold >= PRACTICE_TICKS) continue;
    d.hold += 20; if (d.hold % 400 === 0 || d.hold >= PRACTICE_TICKS) saveSkills(p);
  }
}, 20);
world.afterEvents.playerLeave.subscribe((e) => { sCache.delete(e.playerId); msgs.delete(e.playerId); });
world.afterEvents.playerSpawn.subscribe((e) => {             // (v2.47.50) the other pack's guide books are taken back (the Skill Book is yours to keep)
  const p = e.player;
  system.runTimeout(() => {
    try { const c = p.getComponent("minecraft:inventory").container;
      for (let i = 0; i < c.size; i++) { const it = c.getItem(i); if (it && ["uc:warrior_seal", "lua_ma:guide_book", "lua_ma:update_book"].includes(it.typeId)) c.setItem(i, undefined); } } catch (x) {}
  }, 30);
});
// ---- (v2.47.52, Tryoo: "where is the skill book? I didn't say remove it from the creative menu - add it back") the Skill Book, in the
// creative menu: what you know of each weapon, as its tree (our own screens over the form: RP/ui/uc_skill.json). It teaches nothing -
// each skill shows who or what gives it.
// (v2.47.60, Tryoo: "I unlock skills with skill points, and I get skill points with XP; no hints - only a little about the skill") each node:
// the screen's slot, its name, the stage it is (0: a skill beside the stages), its cost in skill points, the nodes it needs, what it is
const BOOK = [
  ["start", "Held", 1, 0, [], (W_) => `Your grip on the ${W_}. You can carry it drawn and swing it - clumsily.`],
  ["form2", "Starter", 2, 1, ["start"], () => `Your first real swings: five of them, slow and stiff.`],
  ["form3", "Trained", 3, 2, ["form2"], () => `Quicker, surer swings.`],
  ["hands", "Steady Hands", 0, 1, ["form2"], () => `You cut yourself far less often.`],
  ["foot", "Sure Footing", 0, 2, ["hands"], () => `You never cut yourself again.`],
  ["edge", "Refined", 4, 3, ["form3"], () => `Compact, quick swings - nearly right.`],
  ["true", "True Form", 5, 0, ["edge"], () => `The real stance, draw, sheathe and combo, at full strength.`],
  ["art", "Weapon Art", 0, 3, ["true"], () => `The weapon's own special move.`],
  ["exec", "Execution", 0, 3, ["true"], () => `A finisher on a stunned enemy.`]];
const XP_POINT = 30;                                         // weapon XP for one skill point
function nodesOf(p, key) {                                   // the side skills you have bought (older saves: what their stage gave)
  const d = sk(p, key);
  if (!d.nodes) { d.nodes = {}; if (d.st >= 3) d.nodes.hands = 1; if (d.st >= 4) d.nodes.foot = 1; if (d.st >= 5) { d.nodes.art = 1; d.nodes.exec = 1; } }
  return d.nodes;
}
function nodeOn(p, key, n) { const d = sk(p, key); return n[2] ? d.st >= n[2] : !!nodesOf(p, key)[n[0]]; }
function pointsOf(p, key) { const d = sk(p, key); return Math.max(0, Math.floor(d.xp / XP_POINT) - (d.spent || 0)); }
function nodeCan(p, key, n) { return !nodeOn(p, key, n) && n[3] > 0 && n[4].every((r) => nodeOn(p, key, BOOK.find((x) => x[0] === r))); }
function buyNode(p, key, n) {
  const d = sk(p, key);
  if (!nodeCan(p, key, n) || pointsOf(p, key) < n[3]) { sound(p, "note.bass", 0.6, 0.7); return false; }
  d.spent = (d.spent || 0) + n[3];
  if (n[2]) d.st = Math.max(d.st, n[2]); else nodesOf(p, key)[n[0]] = 1;
  saveSkills(p); syncHold(p); sound(p, "random.levelup", 1, 0.8); return true;
}
const bookSel = new Map();
// (v2.47.54, Tryoo's reference "Weapon Mastery") the list holds only the weapons you have found (held at least once) - its name once you know
// what it is, ??? until then; tap one and the list slides left as its mastery tree opens beside it (RP/ui/uc_skill.json: ucw / uct / ucv)
const BOOKKEYS = ["katana", "nodachi", "longsword", "arming_sword", "lance", "naginata", "yari", "fang", "kunai", "rondel", "tanto", "hatchet", "sword", "axe", "mace", "staff"];
const bookW = (k) => LBOOK[k] || Object.values(WEAPONS).find((x) => x.key === k && x.nv);
function markFound(p, w) { const d = sk(p, w.key); if (!d.found) { d.found = 1; saveSkills(p); } }
function found(p, k) { const d = sk(p, k); return !!(d.found || d.seen || (!FREE[k] && d.st >= 1)); }
function knows(p, k) { return !!FREE[k] || sk(p, k).st >= 1; }
const avg = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
function bookRows(p, f, sel) {
  let n = 0;
  for (const k of BOOKKEYS) if (bookW(k) && found(p, k)) { f.button(knows(p, k) ? (WTITLE[k] || WNAME(k)) : "???", `textures/ui/uc_skill/row_${k}_${k === sel ? 1 : 0}`); n++; }
  for (; n < 15; n++) f.button("");                          // (v2.47.60) empty rows show nothing; the player button comes after the 15 (v2.47.66: with Sword and Axe)
  f.button("You", "textures/ui/uc_skill/player_me");
}
function bookKeys(p) { return BOOKKEYS.filter((k) => bookW(k) && found(p, k)); }
function bookWeapon(p, key, msg, first) {
  const w = bookW(key); if (!w) return;
  const d = sk(p, key), st = stageOf(p, w), kn = knows(p, key), W_ = kn ? (WTITLE[key] || WNAME(key)) : "???";
  // (v2.47.57, Tryoo: "where is the XP of the weapons that have no skill tree? show it in a different UI") those get the training screen
  const free = !!FREE[key];
  const tr = free ? `§fNo one teaches this weapon - you learn it by using it.\n\n§7Fighting with it: 1 XP a blow that lands, 4 a kill.${key === "axe" || key === "hatchet" ? " Chopping: 1 XP a log." : ""}\n\n${st >= 3 ? "§a" : "§f"}Trained§7 at ${XP_TRAINED} XP: quicker swings (75% damage)\n${st >= 4 ? "§a" : "§f"}Refined§7 at ${XP_REFINED} XP: nearly right (90%)\n${st >= 5 ? "§a" : "§f"}Its real moves§7 at ${XP_TRUE_FREE} XP: full damage` : null;
  const f = new ActionFormData().title(`${free ? (first ? "ucy:" : "ucx:") : (first ? "uct:" : "ucv:")}WEAPON MASTERY`)
    .body(free ? tr : msg || "");
  for (const n of BOOK) {
    if (free) { f.button(""); continue; }
    const on = kn && nodeOn(p, key, n), can = kn && !on && (n[3] > 0 ? nodeCan(p, key, n) : n[4].every((r) => nodeOn(p, key, BOOK.find((x) => x[0] === r))));
    f.button(on ? `§a${n[1]}` : can ? `§f${n[1]}` : `§8${kn ? n[1] : "???"}`, `textures/ui/uc_skill/node_${n[0]}_${on ? "on" : can ? "can" : "off"}`);
  }
  f.button("Back");
  f.button(`§l${W_}${kn ? (free ? " Training" : " Mastery") : ""}§r\n§7${kn ? `${STAGE_NAME[st]}  (stage ${st} / 5)` : "Unknown"}`, `textures/ui/uc_skill/hdr_${key}`);
  const dmg = avg(w.m1.map((h) => h.dmg)) * masteryDmg(p, w), len = avg(w.m1.map((h) => h.len)), stun = STUN[key][1], r = w.reach;
  const bar = (v) => `textures/ui/uc_skill/bar_${kn ? Math.max(1, Math.min(10, Math.round(v))) : 0}`;
  f.button(`Attack Power: ${kn ? Math.round(dmg) : "???"}`, bar(dmg / 12 * 10));
  f.button(`Range: ${kn ? (r < 3.4 ? "Short" : r < 4.2 ? "Medium" : "Long") : "???"}`, bar((r - 2.5) / 3 * 10));
  f.button(`Attack Speed: ${kn ? (len <= 13 ? "Fast" : len <= 17 ? "Medium" : "Slow") : "???"}`, bar((26 - len) / 16 * 10));
  f.button(`Stun Power: ${kn ? stun : "???"}`, bar(stun / 36 * 10));
  if (free) {
    const nxt = st === 2 ? XP_TRAINED : st === 3 ? XP_REFINED : st === 4 ? XP_TRUE_FREE : 0;
    f.button(st >= 5 ? "Mastered" : `Mastery XP: ${d.xp} / ${nxt}`, `textures/ui/uc_skill/prog_${st >= 5 ? 20 : Math.min(20, Math.floor(d.xp / nxt * 20))}`);
  } else {                                                    // (v2.47.60) skill points, and the XP toward the next one
    const pts = kn ? pointsOf(p, key) : 0, into = d.xp % XP_POINT;
    f.button(kn ? `Skill Points: ${pts}\n§7XP ${into} / ${XP_POINT}` : "???", `textures/ui/uc_skill/prog_${kn ? Math.floor(into / XP_POINT * 20) : 0}`);
  }
  bookRows(p, f, key);
  f.show(p).then((res) => {
    if (res.canceled || res.selection === undefined) return;
    const i = res.selection;
    if (i < BOOK.length) {
      if (free) { bookWeapon(p, key, null, false); return; }
      const n = BOOK[i]; if (!kn) { bookWeapon(p, key, "", false); return; }
      const tag = key + ":" + n[0], again = bookSel.get(p.id) === tag; bookSel.set(p.id, tag);
      if (again && nodeCan(p, key, n) && buyNode(p, key, n)) { bookSel.delete(p.id); bookWeapon(p, key, `§6${n[1]} §a(unlocked)§f\n${n[5](W_, key)}`, false); return; }
      const on = nodeOn(p, key, n), can = nodeCan(p, key, n);
      const last = on ? "§aUnlocked" : n[0] === "start" ? "§7Hold to unlock" : can ? `§e${n[3]} skill point${n[3] > 1 ? "s" : ""}§7 - tap again to unlock` : "§8Locked";
      bookWeapon(p, key, `${on ? "§6" : "§e"}${n[1]}§f\n${n[5](W_, key)}\n\n${last}`, false); return;
    }
    if (i === 9) { bookMain(p); return; }
    if (i === 31) { bookPlayer(p, null, () => bookWeapon(p, key, null, false)); return; }
    if (i < 16) { bookWeapon(p, key, msg, false); return; }
    const k2 = bookKeys(p)[i - 16]; if (k2) bookWeapon(p, k2, null, false);
  }).catch(() => {});
}
// ---- (v2.47.60) your own XP (every blow that lands and every kill, whatever the weapon) and its skill points.
// (v2.47.62, Tryoo: "for the player stats I want a skill tree for wearing armour - different levels of armour") Armour Training: five
// steps, each lets you wear a heavier class of armour. Light clothes and leather need nothing. A piece you are not trained for will not stay
// on you: it goes back into your bag. Step n costs n skill points. (Points spent on the old stamina skills are given back.)
const PXP_POINT = 40;
const ARMOR_STEPS = [["Light", "Chainmail, copper and gold - and other light armour."],
                     ["Medium", "Iron - and other medium armour."],
                     ["Heavy", "Knight's and Templar plate - and other heavy armour."],
                     ["Plate", "Diamond and the Shogun's armour - and other full plate."],
                     ["Master", "Netherite and the finest war armour."]];
const ARMOR_TIER = {"lua_ma:lua_ma_glorious_knight_helmet": 5, "lua_ma:lua_ma_glorious_knight_chestplate": 5, "lua_ma:lua_ma_glorious_knight_leggings": 5, "lua_ma:lua_ma_glorious_knight_boots": 5, "lua_ma:lua_ma_ceremonial_chestplate": 5, "lua_ma:lua_ma_ceremonial_leggings": 5, "lua_ma:lua_ma_ceremonial_chestplate_white": 5, "lua_ma:lua_ma_ceremonial_helmet": 5, "lua_ma:lua_ma_ceremonial_boots": 5, "lua_ma:lua_ma_ceremonial_chestplate_black": 5, "lua_ma:lua_ma_sentinel_boots": 5, "lua_ma:lua_ma_sentinel_chestplate": 5, "lua_ma:lua_ma_sentinel_leggings": 5, "lua_ma:lua_ma_sentinel_helmet": 5, "lua_ma:lua_ma_nubian_archer_boots": 2, "lua_ma:lua_ma_nubian_archer_chestplate": 2, "lua_ma:lua_ma_nubian_archer_helmet": 2, "lua_ma:lua_ma_nubian_archer_leggings": 2, "lua_ma:lua_ma_knight_leggings": 5, "lua_ma:lua_ma_knight_chestplate_black": 5, "lua_ma:lua_ma_knight_chestplate": 5, "lua_ma:lua_ma_knight_helmet": 5, "lua_ma:lua_ma_knight_chestplate_white": 5, "lua_ma:lua_ma_knight_boots": 5, "lua_ma:lua_ma_xiv_chestplate": 4, "lua_ma:lua_ma_xiv_helmet": 4, "lua_ma:lua_ma_xiv_chestplate_white": 4, "lua_ma:lua_ma_xiv_boots": 4, "lua_ma:lua_ma_xiv_leggings": 4, "lua_ma:lua_ma_xiv_chestplate_black": 4, "lua_ma:lua_ma_lancer_boots": 5, "lua_ma:lua_ma_lancer_chestplate_white": 5, "lua_ma:lua_ma_lancer_chestplate_black": 5, "lua_ma:lua_ma_lancer_chestplate": 5, "lua_ma:lua_ma_lancer_helmet": 5, "lua_ma:lua_ma_lancer_leggings": 5, "lua_ma:lua_ma_crusader_chestplate": 4, "lua_ma:lua_ma_crusader_boots": 4, "lua_ma:lua_ma_crusader_helmet": 4, "lua_ma:lua_ma_crusader_leggings": 4, "lua_ma:lua_ma_samurai_chestplate": 5, "lua_ma:lua_ma_samurai_helmet": 5, "lua_ma:lua_ma_samurai_leggings": 5, "lua_ma:lua_ma_samurai_boots": 5, "lua_ma:lua_ma_white_samurai_helmet": 5, "lua_ma:lua_ma_white_samurai_chestplate": 5, "lua_ma:lua_ma_white_samurai_boots": 5, "lua_ma:lua_ma_white_samurai_leggings": 5, "lua_ma:lua_ma_black_samurai_chestplate": 5, "lua_ma:lua_ma_black_samurai_boots": 5, "lua_ma:lua_ma_black_samurai_helmet": 5, "lua_ma:lua_ma_black_samurai_leggings": 5, "lua_ma:lua_ma_gilded_samurai_leggings": 5, "lua_ma:lua_ma_gilded_samurai_helmet": 5, "lua_ma:lua_ma_gilded_samurai_chestplate": 5, "lua_ma:lua_ma_gilded_samurai_boots": 5, "lua_ma:lua_ma_blue_samurai_boots": 5, "lua_ma:lua_ma_blue_samurai_chestplate": 5, "lua_ma:lua_ma_blue_samurai_leggings": 5, "lua_ma:lua_ma_blue_samurai_helmet": 5, "lua_ma:lua_ma_copper_warrior_chestplate": 4, "lua_ma:lua_ma_copper_warrior_leggings": 4, "lua_ma:lua_ma_copper_warrior_helmet": 4, "lua_ma:lua_ma_copper_warrior_boots": 4, "lua_ma:lua_ma_ainu_hunter_chestplate": 1, "lua_ma:lua_ma_ainu_hunter_helmet": 1, "lua_ma:lua_ma_ainu_hunter_boots": 1, "lua_ma:lua_ma_ainu_hunter_leggings": 1, "lua_ma:lua_ma_iron_man_boots": 5, "lua_ma:lua_ma_iron_man_leggings": 5, "lua_ma:lua_ma_iron_man_chestplate": 5, "lua_ma:lua_ma_iron_man_helmet": 5, "lua_ma:lua_ma_iron_man_chestplate_black": 5, "lua_ma:lua_ma_iron_man_chestplate_white": 5, "lua_ma:lua_ma_shogun_helmet": 5, "lua_ma:lua_ma_shogun_boots": 5, "lua_ma:lua_ma_shogun_chestplate": 5, "lua_ma:lua_ma_shogun_leggings": 5, "lua_ma:lua_ma_assassin_boots": 2, "lua_ma:lua_ma_assassin_helmet": 2, "lua_ma:lua_ma_assassin_chestplate": 2, "lua_ma:lua_ma_assassin_leggings": 2, "lua_ma:lua_ma_viking_raider_helmet": 4, "lua_ma:lua_ma_viking_raider_chestplate": 4, "lua_ma:lua_ma_viking_raider_leggings": 4, "lua_ma:lua_ma_viking_raider_boots": 4, "lua_ma:lua_ma_viking_leggings": 1, "lua_ma:lua_ma_viking_helmet": 1, "lua_ma:lua_ma_viking_chestplate": 1, "lua_ma:lua_ma_viking_boots": 1, "lua_ma:lua_ma_mongol_horseman_chestplate_black": 4, "lua_ma:lua_ma_mongol_horseman_chestplate_white": 4, "lua_ma:lua_ma_mongol_horseman_boots": 4, "lua_ma:lua_ma_mongol_horseman_chestplate": 4, "lua_ma:lua_ma_mongol_horseman_leggings": 4, "lua_ma:lua_ma_mongol_horseman_helmet": 4, "lua_ma:lua_ma_tibetan_chestplate": 3, "lua_ma:lua_ma_tibetan_boots": 3, "lua_ma:lua_ma_tibetan_leggings": 3, "lua_ma:lua_ma_tibetan_helmet": 3, "lua_ma:lua_ma_crusader_2_helmet": 4, "lua_ma:lua_ma_crusader_2_boots": 4, "lua_ma:lua_ma_crusader_2_leggings": 4, "lua_ma:lua_ma_crusader_2_chestplate_white": 4, "lua_ma:lua_ma_crusader_2_chestplate_black": 4, "lua_ma:lua_ma_crusader_2_chestplate": 4, "lua_ma:lua_ma_sassanid_cavalry_chestplate_black": 4, "lua_ma:lua_ma_sassanid_cavalry_boots": 4, "lua_ma:lua_ma_sassanid_cavalry_helmet": 4, "lua_ma:lua_ma_sassanid_cavalry_chestplate_white": 4, "lua_ma:lua_ma_sassanid_cavalry_chestplate": 4, "lua_ma:lua_ma_sassanid_cavalry_leggings": 4, "lua_ma:lua_ma_chivalry_boots": 4, "lua_ma:lua_ma_chivalry_chestplate": 4, "lua_ma:lua_ma_chivalry_helmet": 4, "lua_ma:lua_ma_chivalry_leggings": 4, "lua_ma:lua_ma_15_century_chestplate": 4, "lua_ma:lua_ma_15_century_chestplate_white": 4, "lua_ma:lua_ma_15_century_helmet": 4, "lua_ma:lua_ma_15_century_chestplate_black": 4, "lua_ma:lua_ma_15_century_leggings": 4, "lua_ma:lua_ma_15_century_boots": 4, "lua_ma:lua_ma_yamato_boots": 4, "lua_ma:lua_ma_yamato_chestplate": 4, "lua_ma:lua_ma_yamato_leggings": 4, "lua_ma:lua_ma_yamato_helmet": 4, "lua_ma:lua_ma_padded_chainmail_chestplate_black": 2, "lua_ma:lua_ma_padded_chainmail_leggings": 2, "lua_ma:lua_ma_padded_chainmail_chestplate": 2, "lua_ma:lua_ma_padded_chainmail_boots": 2, "lua_ma:lua_ma_padded_chainmail_helmet": 2, "lua_ma:lua_ma_padded_chainmail_chestplate_white": 2, "lua_ma:lua_ma_spartan_chestplate": 5, "lua_ma:lua_ma_spartan_leggings": 5, "lua_ma:lua_ma_spartan_helmet": 5, "lua_ma:lua_ma_spartan_boots": 5, "lua_ma:lua_ma_conquistador_chestplate": 4, "lua_ma:lua_ma_conquistador_leggings": 4, "lua_ma:lua_ma_conquistador_boots": 4, "lua_ma:lua_ma_conquistador_helmet": 4, "lua_ma:lua_ma_templar_knight_chestplate_black": 5, "lua_ma:lua_ma_templar_knight_helmet": 5, "lua_ma:lua_ma_templar_knight_leggings": 5, "lua_ma:lua_ma_templar_knight_chestplate_white": 5, "lua_ma:lua_ma_templar_knight_boots": 5, "lua_ma:lua_ma_templar_knight_chestplate": 5, "lua_ma:lua_ma_scratch_chestplate": 5, "lua_ma:lua_ma_scratch_leggings": 5, "lua_ma:lua_ma_scratch_chestplate_black": 5, "lua_ma:lua_ma_scratch_boots": 5, "lua_ma:lua_ma_scratch_helmet": 5, "lua_ma:lua_ma_scratch_chestplate_white": 5, "lua_ma:lua_ma_duck_chestplate": 5, "lua_ma:lua_ma_duck_helmet": 5, "lua_ma:lua_ma_duck_chestplate_white": 5, "lua_ma:lua_ma_duck_leggings": 5, "lua_ma:lua_ma_duck_boots": 5, "lua_ma:lua_ma_duck_chestplate_black": 5, "lua_ma:lua_ma_king_boots": 5, "lua_ma:lua_ma_king_helmet": 5, "lua_ma:lua_ma_king_leggings": 5, "lua_ma:lua_ma_king_chestplate": 5, "lua_ma:lua_ma_roman_legionary_chestplate": 3, "lua_ma:lua_ma_roman_legionary_helmet": 3, "lua_ma:lua_ma_roman_legionary_leggings": 3, "lua_ma:lua_ma_roman_legionary_chestplate_white": 3, "lua_ma:lua_ma_roman_legionary_boots": 3, "lua_ma:lua_ma_roman_legionary_chestplate_black": 3, "lua_ma:lua_ma_white_royal_boots": 5, "lua_ma:lua_ma_white_royal_helmet": 5, "lua_ma:lua_ma_white_royal_leggings": 5, "lua_ma:lua_ma_white_royal_chestplate": 5, "lua_ma:lua_ma_tall_dacian_boots": 3, "lua_ma:lua_ma_tall_dacian_leggings": 3, "lua_ma:lua_ma_tall_dacian_chestplate": 3, "lua_ma:lua_ma_tall_dacian_helmet": 3, "lua_ma:lua_ma_pawn_chestplate_black": 2, "lua_ma:lua_ma_pawn_helmet": 2, "lua_ma:lua_ma_pawn_chestplate": 2, "lua_ma:lua_ma_pawn_leggings": 2, "lua_ma:lua_ma_pawn_chestplate_white": 2, "lua_ma:lua_ma_pawn_boots": 2, "lua_ma:lua_ma_royalty_boots": 4, "lua_ma:lua_ma_royalty_leggings": 4, "lua_ma:lua_ma_royalty_chestplate_white": 4, "lua_ma:lua_ma_royalty_chestplate": 4, "lua_ma:lua_ma_royalty_chestplate_black": 4, "lua_ma:lua_ma_royalty_helmet": 4, "lua_ma:lua_ma_gothic_helmet": 5, "lua_ma:lua_ma_gothic_chestplate_black": 5, "lua_ma:lua_ma_gothic_leggings": 5, "lua_ma:lua_ma_gothic_chestplate": 5, "lua_ma:lua_ma_gothic_chestplate_white": 5, "lua_ma:lua_ma_gothic_boots": 5, "lua_ma:lua_ma_emperor_helmet": 4, "lua_ma:lua_ma_emperor_chestplate": 4, "lua_ma:lua_ma_emperor_boots": 4, "lua_ma:lua_ma_emperor_leggings": 4, "lua_ma:lua_ma_creed_helmet": 5, "lua_ma:lua_ma_creed_chestplate_white": 5, "lua_ma:lua_ma_creed_boots": 5, "lua_ma:lua_ma_creed_leggings": 5, "lua_ma:lua_ma_creed_chestplate_black": 5, "lua_ma:lua_ma_creed_chestplate": 5, "lua_ma:lua_ma_srvijaya_helmet": 3, "lua_ma:lua_ma_srvijaya_chestplate_black": 3, "lua_ma:lua_ma_srvijaya_chestplate": 3, "lua_ma:lua_ma_srvijaya_chestplate_white": 3, "lua_ma:lua_ma_srvijaya_boots": 3, "lua_ma:lua_ma_srvijaya_leggings": 3, "lua_ma:lua_ma_dark_royal_helmet": 5, "lua_ma:lua_ma_dark_royal_chestplate": 5, "lua_ma:lua_ma_dark_royal_boots": 5, "lua_ma:lua_ma_dark_royal_leggings": 5, "lua_ma:lua_ma_clan_leggings": 4, "lua_ma:lua_ma_clan_chestplate": 4, "lua_ma:lua_ma_clan_helmet": 4, "lua_ma:lua_ma_clan_boots": 4, "fc:humanoid_skull": 4, "knights:yugure_sashimono": 0, "knights:yakedo_sashimono": 0, "knights:ronin_attire_black": 2, "knights:daimyo_kabuto_red_horned4": 5, "knights:daimyo_kabuto_red_horned2": 5, "knights:daimyo_kabuto_black_horned3": 5, "knights:daimyo_kabuto_black_horned5": 5, "knights:daimyo_kabuto_red_horned7": 5, "knights:daimyo_kabuto_red_horned1": 5, "knights:daimyo_kabuto_red_horned3": 5, "knights:daimyo_kabuto_black_horned4": 5, "knights:daimyo_kabuto_black_horned2": 5, "knights:daimyo_kabuto_black_horned6": 5, "knights:daimyo_kabuto_red_horned6": 5, "knights:daimyo_kabuto_black_horned7": 5, "knights:daimyo_kabuto_black_horned1": 5, "knights:daimyo_kabuto_red_horned5": 5, "knights:ashen_kabuto2": 5, "knights:ashen_kabuto": 5, "knights:ashen_kabuto6": 5, "knights:ashen_samurai_armour": 3, "knights:ashen_kabuto5": 5, "knights:ashen_kabuto3": 5, "knights:ashen_kabuto4": 5, "knights:ashen_kabuto7": 5, "knights:ashen_oni_mask": 0, "knights:daimyo_samurai_armour_blue": 4, "knights:daimyo_samurai_armour_red": 4, "knights:daimyo_samurai_armour_white": 4, "knights:daimyo_samurai_armour_black": 4, "knights:half_armour": 1, "knights:kabuto_red_horned_menpo_moustachebeard": 5, "knights:chainmail_armour": 2, "knights:roningasa": 2, "knights:xiv_century_knightleggings": 3, "knights:kabuto_red_menpo": 5, "knights:samurai_armour_red": 4, "knights:travellers_leggings": 3, "knights:kabuto_black": 5, "knights:kastenbrust_leggings": 4, "knights:knight_leggings": 4, "knights:xiiicentury_knightleggings": 3, "knights:heavy_ashigaru_armour_red": 3, "knights:maximillian_armour": 5, "knights:toroigasa": 2, "knights:platemail_leggings": 3, "knights:knight_armour": 4, "knights:platemail_armour": 2, "knights:gothic_armour": 4, "knights:kettle_hat": 4, "knights:light_ashigaru_armour_red": 2, "knights:kabuto_black_horned": 5, "knights:ashigaru_armour_red": 2, "knights:ashigaru_armour_black": 2, "knights:gothic_leggings": 4, "knights:menpo": 0, "knights:kabuto_red_horned": 5, "knights:kabuto_black_horned_menpo_moustachebeard": 5, "knights:armet_helm_black": 5, "knights:kabuto_black_menpo": 5, "knights:samurai_armour_black": 4, "knights:kabuto_red_horned_halfmask": 5, "knights:leather_boots": 2, "knights:peasant_straw_hat": 0, "knights:ashigaru_leggings_red": 2, "knights:sandogasa": 2, "knights:kabuto_red_menpo_moustache": 5, "knights:kabuto_black_halfmask": 5, "knights:kastenbrust_armour": 4, "knights:kabuto_black_menpo_moustache": 5, "knights:headband": 0, "knights:coif": 4, "knights:heavy_ashigaru_armour_black": 3, "knights:maximillian_helm": 5, "knights:tunic": 0, "knights:kabuto_black_horned_menpo_moustache": 5, "knights:light_ashigaru_armour_black": 2, "knights:kabuto_black_menpo_moustachebeard": 5, "knights:xiiicentury_knightarmour": 3, "knights:milanese_barbute": 5, "knights:kabuto_red_halfmask": 5, "knights:kabuto_red": 5, "knights:barbute": 4, "knights:straw_hat": 2, "knights:norman_helm": 4, "knights:samurai_leggings_black": 4, "knights:ashigaru_leggings_black": 2, "knights:sallet_helm": 5, "knights:travellers_robe": 2, "knights:kabuto_red_horned_menpo": 5, "knights:closed_helm": 5, "knights:kabuto_red_horned_menpo_moustache": 5, "knights:bascinet_helm": 5, "knights:kabuto_black_horned_menpo": 5, "knights:grand_bascinet_helm": 5, "knights:greenwich_armour": 5, "knights:kabuto_black_horned_halfmask": 5, "knights:maximillian_leggings": 5, "knights:black_gray_surcoat": 0, "knights:samurai_leggings_red": 4, "knights:xiv_century_knightarmour": 3, "knights:kabuto_red_menpo_moustachebeard": 5, "knights:menpo_moustache": 0, "knights:chainmail_leggings": 2, "uc:shogun_helmet": 4, "uc:templar_helmet": 3, "uc:knight_leggings": 3, "uc:shogun_boots": 4, "uc:shogun_chestplate": 4, "uc:shogun_leggings": 4, "uc:knight_chestplate": 3, "uc:templar_chestplate": 3, "uc:knight_helmet": 3, "uc:templar_leggings": 3, "uc:templar_boots": 3, "uc:knight_boots": 3, "uc:shinobi_garb": 0, "uc:shinobi_hood": 0, "uc:shinobi_hakama": 0, "uc:shinobi_tabi": 0};
const VAN_TIER = { leather: 0, chainmail: 1, golden: 1, copper: 1, iron: 2, diamond: 4, netherite: 5, turtle: 1 };
function armorTier(id) {
  if (!id) return 0;
  if (ARMOR_TIER[id] !== undefined) return ARMOR_TIER[id];
  const m = /^minecraft:([a-z]+)_(helmet|chestplate|leggings|boots)$/.exec(id);
  return m && VAN_TIER[m[1]] !== undefined ? VAN_TIER[m[1]] : 0;
}
const pCache = new Map();
function pst(p) {
  let m = pCache.get(p.id);
  if (!m) {
    try { m = JSON.parse(p.getDynamicProperty("uc:pstats") ?? "{}"); } catch (e) { m = {}; }
    m.xp ??= 0; m.spent ??= 0; m.arm ??= 0;
    if (m.end || m.rec) { for (const k of ["end", "rec"]) { const l = m[k] || 0; m.spent = Math.max(0, m.spent - l * (l + 1) / 2); } delete m.end; delete m.rec; }
    pCache.set(p.id, m);
  }
  return m;
}
function savePst(p) { try { p.setDynamicProperty("uc:pstats", JSON.stringify(pst(p))); } catch (e) {} }
function gainPlayer(p, n) {
  const m = pst(p), before = Math.floor(m.xp / PXP_POINT); m.xp += n;
  if (Math.floor(m.xp / PXP_POINT) > before) { sound(p, "random.orb", 0.8, 0.9); say(p, "§b+1 Player Skill Point", 50); }
  savePst(p);
}
function pPoints(p) { const m = pst(p); return Math.max(0, Math.floor(m.xp / PXP_POINT) - m.spent); }
const pSel = new Map();
function armorLine(i) { const [n, w] = ARMOR_STEPS[i]; return `§6${n} Armour§f\n${w}`; }
function bookPlayer(p, msg, back) {
  const m = pst(p), pts = pPoints(p), lv = 1 + m.arm, into = m.xp % PXP_POINT;
  const f = new ActionFormData().title("ucp:PLAYER SKILLS").body(msg || "§7Armour Training: tap a step to see it, tap it again to learn it.");
  f.button("Back");
  f.button(`§l${p.name}§r\n§7Level ${lv}`, "textures/ui/uc_skill/player_me");
  f.button(`Skill Points: ${pts}   §7XP ${into} / ${PXP_POINT}`, `textures/ui/uc_skill/prog_${Math.floor(into / PXP_POINT * 20)}`);
  ARMOR_STEPS.forEach(([name], i) => {
    const st = i < m.arm ? "own" : i === m.arm ? "open" : "lock";
    f.button(`${st === "lock" ? "§8" : st === "own" ? "§6" : "§f"}${name}`, `textures/ui/uc_skill/armor_${i + 1}_${st}`);
  });
  f.show(p).then((r) => {
    if (r.canceled || r.selection === undefined) return;
    const i = r.selection;
    if (i === 0) { pSel.delete(p.id); back(); return; }
    if (i < 3) { bookPlayer(p, msg, back); return; }
    const k = i - 3, cost = k + 1, again = pSel.get(p.id) === k; pSel.set(p.id, k);
    if (k < m.arm) { bookPlayer(p, `${armorLine(k)}\n§aLearned`, back); return; }
    if (k > m.arm) { bookPlayer(p, `${armorLine(k)}\n§7Learn ${ARMOR_STEPS[m.arm][0]} Armour first`, back); return; }
    if (again && pPoints(p) >= cost) {
      m.arm++; m.spent += cost; savePst(p); pSel.delete(p.id); sound(p, "random.levelup", 1, 0.9);
      bookPlayer(p, `${armorLine(k)}\n§aLearned - you can wear it now`, back); return;
    }
    if (again) sound(p, "note.bass", 0.6, 0.7);
    bookPlayer(p, `${armorLine(k)}\n§e${cost} skill point${cost > 1 ? "s" : ""}§7 - tap again to learn`, back);
  }).catch(() => {});
}
// armour you are not trained for comes off into your bag (dropped at your feet if the bag is full); creative: anything goes
const TRAIN_SLOTS = [["Head", "helmet"], ["Chest", "chestplate"], ["Legs", "leggings"], ["Feet", "boots"]];
system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    if (!ok(p) || creativeOf(p)) continue;
    let eq, inv; try { eq = p.getComponent("minecraft:equippable"); inv = p.getComponent("minecraft:inventory")?.container; } catch (e) { continue; }
    if (!eq) continue;
    const lv = pst(p).arm;
    for (const [slot] of TRAIN_SLOTS) {
      let it; try { it = eq.getEquipment(EquipmentSlot[slot]); } catch (e) { continue; }
      if (!it) continue;
      const t = armorTier(it.typeId); if (t <= lv) continue;
      try {
        eq.setEquipment(EquipmentSlot[slot], undefined);
        const left = inv ? inv.addItem(it) : it;
        if (left) p.dimension.spawnItem(left, p.location);
      } catch (e) { continue; }
      sound(p, "armor.equip_generic", 1, 0.6);
      say(p, `§cToo heavy for you - learn §6${ARMOR_STEPS[t - 1][0]} Armour§c (Player Skills)`, 70);
    }
  }
}, 20);
function bookMain(p) {
  const keys = bookKeys(p);
  const f = new ActionFormData().title("ucw:WEAPON MASTERY").body("");
  f.button("Close");
  bookRows(p, f, null);
  f.show(p).then((r) => {
    if (r.canceled || r.selection === undefined) return;
    if (r.selection === 16) { bookPlayer(p, null, () => bookMain(p)); return; }
    if (r.selection >= 1 && keys[r.selection - 1]) bookWeapon(p, keys[r.selection - 1], null, true);
  }).catch(() => {});
}
// (v2.47.66, Tryoo: "the settings item in the creative menu: tap it and a menu opens so I can give myself weapon or player skill points")
const SET_AMOUNTS = [1, 5, 10, 50];
function giveWeaponPoints(p, k, n) {
  const d = sk(p, k), w = bookW(k); d.xp += n * XP_POINT;
  if (FREE[k] && w) { while (true) { const up = d.st === 2 && d.xp >= XP_TRAINED ? 3 : d.st === 3 && d.xp >= XP_REFINED ? 4 : d.st === 4 && d.xp >= XP_TRUE_FREE ? 5 : 0; if (!up) break; d.st = up; } syncHold(p); }
  saveSkills(p); sound(p, "random.orb", 0.8, 1.2);
}
function openSettings(p, msg) {
  const f = new ActionFormData().title("Settings").body(msg || "§7Give yourself skill points.");
  f.button("Weapon Skill Points"); f.button("Player Skill Points"); f.button("Close");
  f.show(p).then((r) => {
    if (r.canceled || r.selection === undefined || r.selection === 2) return;
    if (r.selection === 1) { settingsAmount(p, "Player Skill Points", (n) => { const m = pst(p); m.xp += n * PXP_POINT; savePst(p); sound(p, "random.orb", 0.8, 1.2); return `§a+${n} player skill point${n > 1 ? "s" : ""} §7(now ${pPoints(p)})`; }); return; }
    const ks = BOOKKEYS.filter((k) => bookW(k));
    const g = new ActionFormData().title("Weapon Skill Points").body("§7Which weapon?");
    for (const k of ks) g.button(`${WTITLE[k] || WNAME(k)}\n§7${FREE[k] ? `Mastery XP ${sk(p, k).xp}` : `${pointsOf(p, k)} point${pointsOf(p, k) === 1 ? "" : "s"}`}`);
    g.button("Back");
    g.show(p).then((r2) => {
      if (r2.canceled || r2.selection === undefined) return;
      const k = ks[r2.selection]; if (!k) { openSettings(p); return; }
      settingsAmount(p, WTITLE[k] || WNAME(k), (n) => { giveWeaponPoints(p, k, n); return FREE[k] ? `§a+${n * XP_POINT} mastery XP §7(${WTITLE[k] || WNAME(k)}: ${sk(p, k).xp}, ${STAGE_NAME[stageOf(p, bookW(k))]})` : `§a+${n} skill point${n > 1 ? "s" : ""} §7(${WTITLE[k] || WNAME(k)}: ${pointsOf(p, k)})`; });
    }).catch(() => {});
  }).catch(() => {});
}
function settingsAmount(p, what, give) {
  const f = new ActionFormData().title(what).body("§7How many skill points?");
  for (const n of SET_AMOUNTS) f.button(`+${n}`); f.button("Back");
  f.show(p).then((r) => {
    if (r.canceled || r.selection === undefined) return;
    if (r.selection >= SET_AMOUNTS.length) { openSettings(p); return; }
    openSettings(p, give(SET_AMOUNTS[r.selection]));
  }).catch(() => {});
}
world.afterEvents.itemUse.subscribe((e) => { if (e.itemStack?.typeId === "uc:settings") { const p = e.source; system.run(() => openSettings(p)); } });
world.afterEvents.itemUse.subscribe((e) => { if (e.itemStack?.typeId === "uc:skill_book") { const p = e.source; system.run(() => bookMain(p)); } });
// the version in hand follows what you know: the beginner's version while you are one, the real one with True Form - at once, never stale
const NVIDS = {};
for (const w of Object.values(WEAPONS).slice()) if (w.nv) for (const T of [1, 2, 3]) { const v = w.nv[T]; NVIDS[v.id] = [w, T, "id"]; NVIDS[v.drid] = [w, T, "drid"]; NVIDS[v.shid] = [w, T, "shid"]; }
for (const w of Object.values(WEAPONS).slice()) if (w.n0) NVIDS[w.n0] = [w, 1, "id"];
function syncHold(p, force) {
  const s = S(p), w = held.get(p.id); if (!w || !w.nv) return;
  const now = system.currentTick; if (!force && (now < (s.busy || 0) || s.parry || s.dash || execs.has(p.id))) return;
  const id = curId(p), want = holdId(p, w), st = stageOf(p, w);
  if (st === 0) { if (id !== w.sid) setVar(p, s, w.sid); s.drawn = false; return; }               // unknown: it stays where it is carried
  const nv = NVIDS[id];
  if (want === w.id) { if (nv) setVar(p, s, nv[2] === "drid" ? w.sid : w.id); else if (w.ms && id === w.ms.id) setVar(p, s, w.id); return; }          // True Form: the real versions
  if (w.ms && want === w.ms.id) { if (id === w.id || id === w.atkid || id === w.iaid || nv) setVar(p, s, nv && nv[2] === "drid" ? w.sid : want); return; }   // (v2.47.68) True Form, still slow
  if (id === w.id || id === w.atkid || id === w.iaid || (nv && nv[2] === "id" && id !== want)) setVar(p, s, w.key === "katana" && !nv ? w.sid : want);
}
// ---- (v2.47.50, Tryoo) armour wears out: our armour (and the other packs') loses durability when you are hit, as Minecraft's does
const ARMOR_SLOTS = ["Head", "Chest", "Legs", "Feet"];
world.afterEvents.entityHurt.subscribe((ev) => {
  const p = ev.hurtEntity; if (p?.typeId !== "minecraft:player") return;
  const c = ev.damageSource?.cause; if (c === "fall" || c === "starve" || c === "drowning" || c === "override" || c === "void" || c === "suffocation") return;
  const wear = Math.max(1, Math.floor(ev.damage / 4));
  let eq; try { eq = p.getComponent("minecraft:equippable"); } catch (x) { return; }
  const before = {};
  for (const sl of ARMOR_SLOTS) { try { const it = eq.getEquipment(EquipmentSlot[sl]); if (it && !it.typeId.startsWith("minecraft:")) { const du = it.getComponent("minecraft:durability"); if (du) before[sl] = [it.typeId, du.damage]; } } catch (x) {} }
  system.run(() => {
    for (const sl in before) {
      try {
        const it = eq.getEquipment(EquipmentSlot[sl]); if (!it || it.typeId !== before[sl][0]) continue;
        const du = it.getComponent("minecraft:durability"); if (!du || du.damage !== before[sl][1]) continue;   // the game wore it already
        if (du.damage + wear >= du.maxDurability) { eq.setEquipment(EquipmentSlot[sl], undefined); sound(p, "random.break", 1, 0.9); continue; }
        du.damage += wear; eq.setEquipment(EquipmentSlot[sl], it);
      } catch (x) {}
    }
  });
});

// ------------------------------------------------------------------ push-ups (v2.47.97, Tryoo, with his own animations): two white carpets side by side,
// stand on one, the hand empty, crouch and press use: the view goes to your side. Use: the push-up stance, held in the push-ups' first pose. Use
// again: the push-ups begin - and at the bottom of each, as you are about to come up, press use to come up; miss it and you lie flat on the carpet,
// then slowly push back up to the first pose and go again. Jump or crouch: stand up. Good push-ups make you stronger (pushStr, 0-1): Trained
// swings quicker, up to the Refined speed; at 60 good ones the steady set (his pushup_perfect), at 200 the fast set (pushup_perfect_fast)
const PUSHK = {"arming_sword": 0.345, "hatchet": 0.451, "rondel": 0.414, "tanto": 0.414, "lance": 0.527, "katana": 0.43, "nodachi": 0.356, "longsword": 0.298, "fang": 0.418, "kunai": 0.414, "naginata": 0.487, "yari": 0.527};
const pushS = new Map();
const PUSH_SETS = [
  { a: "animation.player.pushup_starter1", need: 0, seg: {"first": ["animation.uc.pushup.seg0_0", 1.0], "next": [["animation.uc.pushup.seg0_1", 2.25], ["animation.uc.pushup.seg0_2", 2.25], ["animation.uc.pushup.seg0_w", 2.25]]} },
  { a: "animation.player.pushup_perfect", need: 60, seg: {"first": ["animation.uc.pushup.seg1_0", 1.0], "next": [["animation.uc.pushup.seg1_1", 1.5], ["animation.uc.pushup.seg1_2", 1.5], ["animation.uc.pushup.seg1_3", 1.5], ["animation.uc.pushup.seg1_w", 1.25]]} },
  { a: "animation.player.pushup_perfect_fast", need: 200, seg: {"first": ["animation.uc.pushup.seg2_0", 0.5], "next": [["animation.uc.pushup.seg2_1", 0.5], ["animation.uc.pushup.seg2_2", 0.5], ["animation.uc.pushup.seg2_3", 0.5], ["animation.uc.pushup.seg2_4", 0.5], ["animation.uc.pushup.seg2_5", 0.5], ["animation.uc.pushup.seg2_w", 0.75]]} }];
const PUSH_FULL = 150;                                                // good push-ups to full strength
const PUSH_ANIMS = ["animation.uc.pushup.pstr_0", "animation.uc.pushup.pstr_1", "animation.uc.pushup.pstr_2", "animation.uc.pushup.pstr_3", "animation.uc.pushup.pstr_4",
  "animation.uc.pushup.pstr_5", "animation.uc.pushup.pstr_6", "animation.uc.pushup.pstr_7", "animation.uc.pushup.pstr_8", "animation.uc.pushup.pstr_9", "animation.uc.pushup.pstr_10"];
function pushCount(p) { try { return Number(p.getDynamicProperty("uc:pushups") ?? 0); } catch (e) { return 0; } }
function pushStr(p) { return Math.min(1, pushCount(p) / PUSH_FULL); }
function pushSend(p) {                                                // the strength to the player's own screen (his swings' speed there)
  try { p.playAnimation(PUSH_ANIMS[Math.round(pushStr(p) * 10)], { controller: "uc_pstr", stopExpression: "q.anim_time >= 0.04" }); } catch (e) {}
}
world.afterEvents.playerSpawn.subscribe((e) => { const p = e.player; system.runTimeout(() => pushSend(p), 30); });
system.runInterval(() => { for (const p of world.getAllPlayers()) pushSend(p); }, 400);
function pushPlay(p, a, stop) { try { p.playAnimation(a, { blendOutTime: 0.25, controller: "uc_pushup", stopExpression: stop ?? "0" }); } catch (e) {} }
function isWhite(b) { try { return b?.typeId === "minecraft:white_carpet"; } catch (e) { return false; } }
function pushPlace(p) {                                               // the carpet you stand on and the one beside it (the one you face most)
  const l = p.location, dim = p.dimension, x = Math.floor(l.x), y = Math.floor(l.y + 0.05), z = Math.floor(l.z);
  let a = null; for (const dy of [0, -1]) { const b = dim.getBlock({ x, y: y + dy, z }); if (isWhite(b)) { a = b; break; } }
  if (!a) return null;
  const v = p.getViewDirection(); let best = null, bd = -9;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const b = dim.getBlock({ x: a.location.x + dx, y: a.location.y, z: a.location.z + dz }); if (!isWhite(b)) continue;
    const d = dx * v.x + dz * v.z; if (d > bd) { bd = d; best = [dx, dz]; }
  }
  return best ? { a: a.location, d: best } : null;
}
// (v2.47.102, Tryoo: "just make the player move onto the two carpets") crouch and use either of the two white carpets: you are put on the one
// nearer you, lying toward the other
function pushPair(p, b) {
  try {
    const dim = p.dimension, l = p.location, B = b.location; let best = null, bd = 1e9;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const o = dim.getBlock({ x: B.x + dx, y: B.y, z: B.z + dz }); if (!isWhite(o)) continue;
      for (const [A, C, sx, sz] of [[B, o.location, dx, dz], [o.location, B, -dx, -dz]]) {   // A: where you lie from, toward C
        const d = Math.hypot(A.x + 0.5 - l.x, A.z + 0.5 - l.z) - Math.hypot(C.x + 0.5 - l.x, C.z + 0.5 - l.z) * 0.01;
        if (d < bd) { bd = d; best = { a: A, d: [sx, sz] }; }
      }
    }
    return best;
  } catch (e) { return null; }
}
function pushEnter(p, pl) {
  const [dx, dz] = pl.d, A = pl.a, yaw = Math.atan2(-dx, dz) * 180 / Math.PI;
  // (v2.47.107, Tryoo: "when I click the carpet, put me on both carpets, whichever way I clicked") his push-up lies forward of where he stands
  // (his root: 12 px on, then the body leaning over it), so he is put back a little from the first carpet - his body lies along both carpets,
  // their middle under his middle - unless a solid block stands there (then on the first carpet itself)
  let at = { x: A.x + 0.5 - dx * 1.1, y: A.y + 0.07, z: A.z + 0.5 - dz * 1.1 };
  try {
    const dim = p.dimension, f = dim.getBlock({ x: Math.floor(at.x), y: A.y, z: Math.floor(at.z) }), u = dim.getBlock({ x: Math.floor(at.x), y: A.y + 1, z: Math.floor(at.z) });
    const free = (q) => !q || q.isAir || q.isLiquid || !q.isSolid;
    if (!free(f) || !free(u)) at = { x: A.x + 0.5, y: A.y + 0.07, z: A.z + 0.5 };
  } catch (e) {}
  // (v2.47.100, Tryoo: "the push-up animation is not working") the eyes go down to the carpets again (the use button must land on them for
  // the presses to count - looking straight ahead it touched nothing); the head's tilt from it is taken back out by a small animation of
  // ours played beside his (headfix), so his poses show as he made them
  try { p.teleport(at, { rotation: { x: 60, y: yaw } }); } catch (e) {}
  // (v2.47.112, Tryoo: "my character does not lie down properly, a little tilted") the body is turned to the carpets once more after
  // settling, so it does not stay turned the old way while only the head faces them (his push-ups also follow any turn left between them)
  for (const t of [2, 6]) system.runTimeout(() => { try { if (pushS.has(p.id)) p.teleport(at, { rotation: { x: 60, y: yaw } }); } catch (e) {} }, t);
  // (v2.47.105, Tryoo: "in my push-up animation I have the head too - my idle and head pose show, not my push-up body") no head fix of ours:
  // his push-ups are played from copies that take over the whole body (Minecraft's idle and its look are not mixed in), his head as he made it
  for (const c of [InputPermissionCategory.LateralMovement, InputPermissionCategory.Camera]) { try { p.inputPermissions.setPermissionCategory(c, false); } catch (e) {} }
  try { p.runCommand("inputpermission set @s lateral_movement disabled"); } catch (e) {}
  try { p.addEffect("slowness", 20000000, { amplifier: 255, showParticles: false }); } catch (e) {}
  // (v2.47.99, Tryoo: "keep the side view, just move it a little to the left and face it to the head") along toward the head, looking at it
  // (v2.47.100, Tryoo: "keep the camera where it is, just make it look at me") it looks at the player's middle
  const side = { x: at.x + dz * 3.4 + dx * 1.6, y: at.y + 1.0, z: at.z - dx * 3.4 + dz * 1.6 }, look = { x: at.x + dx * 1.6, y: at.y + 0.4, z: at.z + dz * 1.6 };
  try { p.runCommand(`camera @s set minecraft:free ease 0.6 in_out_sine pos ${side.x.toFixed(2)} ${side.y.toFixed(2)} ${side.z.toFixed(2)} facing ${look.x.toFixed(2)} ${look.y.toFixed(2)} ${look.z.toFixed(2)}`); } catch (e) {}
  // (v2.47.107, Tryoo: "I crouch, empty hand, click the two white carpets: I go into the push-up stance, then the starter push-up - always the
  // starter") the stance at once, then his starter push-ups, going on by themselves
  const s = { ph: "stance", t0: system.currentTick, at, sneakOff: false, n: 0, cue: false };
  pushS.set(p.id, s); pushPlay(p, "animation.uc.pushup.stance");
  system.runTimeout(() => { if (pushS.get(p.id) === s && s.ph === "stance") pushGo(p, s); }, 16);
}
// his starter push-up (6.75 s a round) is down at 1.0, 3.25 and 5.5 s: each time he is down, PUSH! shows - press use then to come up
// (v2.47.112, Tryoo: "the PUSH text when I am about to push up, not earlier or late") his body reaches the bottom at 1.0, 3.25 and 5.5 s (90 deg,
// within a degree from 0.1 s before); PUSH! shows from then until he is well on the way up, and a press counts a little either side of it
const PUSH_LEN = 6.75, PUSH_BOT = [1.0, 3.25, 5.5], PUSH_EARLY = 0.25, PUSH_LATE = 0.4, PUSH_SHOW = 0.05, PUSH_HIDE = 0.4;
const pushBot = (n) => Math.floor(n / PUSH_BOT.length) * PUSH_LEN + PUSH_BOT[n % PUSH_BOT.length];
function pushGo(p, s) { s.ph = "rep"; s.t0 = system.currentTick; s.n = 0; try { p.playAnimation("animation.uc.pushup.starter", { blendOutTime: 1.2, controller: "uc_pushup", stopExpression: "0" }); } catch (e) {} }
function pushExit(p) {
  const s0 = pushS.get(p.id); if (s0) pushCue(p, s0, false);
  try { p.playAnimation("animation.uc.noop", { controller: "uc_pushfix", stopExpression: "q.anim_time > 0.05" }); } catch (e) {}
  pushS.delete(p.id);
  pushPlay(p, "animation.uc.noop", "q.anim_time >= 0.1");
  for (const c of [InputPermissionCategory.LateralMovement, InputPermissionCategory.Camera]) { try { p.inputPermissions.setPermissionCategory(c, true); } catch (e) {} }
  try { p.runCommand("inputpermission set @s lateral_movement enabled"); } catch (e) {}
  try { p.removeEffect("slowness"); } catch (e) {}
  try { p.runCommand("camera @s clear"); } catch (e) {}
  system.runTimeout(() => { try { applyCam(p); } catch (e) {} }, 2);
}
function pushSet(p) { const n = pushCount(p); let s = PUSH_SETS[0]; for (const q of PUSH_SETS) if (n >= q.need) s = q; return s; }
function pushPress(p) {
  const s = pushS.get(p.id); if (!s) return; const now = system.currentTick;
  // (v2.47.112, Tryoo: "when I miss I just lie on the ground; when I press use I slowly go up and the starter push-up goes on") flat on the
  // carpet after a miss: press - he pushes himself slowly up into the starter's first pose, then the starter goes on from its start
  if (s.ph === "flat") {
    s.ph = "ease"; pushCue(p, s, false); try { p.onScreenDisplay.setActionBar(" "); } catch (e) {}
    pushPlay(p, "animation.uc.pushup.hold");
    system.runTimeout(() => { if (pushS.get(p.id) === s && s.ph === "ease") pushGo(p, s); }, 30);
    return;
  }
  if (s.ph !== "rep") return;
  const tt = (now - s.t0) / 20, b = pushBot(s.n);
  if (tt < b - PUSH_EARLY || tt > b + PUSH_LATE) return;              // only while he is down
  s.n++; s.cue = true; s.okUntil = now + 12;
  try { p.onScreenDisplay.setActionBar("§a§l- PUSH! -"); } catch (e) {}
  try { p.setDynamicProperty("uc:pushups", pushCount(p) + 1); } catch (e) {}
  const c = pushCount(p); if (c % 15 === 0) pushSend(p);
  if (c === PUSH_FULL) note(p, "§6Push-ups", "§fFull strength - your Refined swings are as quick as True Form");
  sound(p, "random.pop", 1.5, 0.25);
}
// (v2.47.99, Tryoo: "I get the PUSH text on the action bar, so I click at the right time") the moment to press, on the action bar
function pushCue(p, s, on) {
  if (!!s.cue === on) return; s.cue = on;
  try { p.onScreenDisplay.setActionBar(on ? "§e§l- PUSH! -" : " "); } catch (e) {}
}
system.runInterval(() => {
  const now = system.currentTick;
  for (const [id, s] of [...pushS]) {
    const p = world.getEntity(id);
    if (!p || !ok(p)) { pushS.delete(id); continue; }
    let snk = false, jmp = false; try { snk = p.isSneaking; jmp = p.isJumping; } catch (e) {}
    if (!snk) s.sneakOff = true;
    if (jmp || (snk && s.sneakOff) || mainId(p)) { pushExit(p); continue; }  // jump or crouch (or a thing in the hand): stand up
    try { const l = p.location; if (Math.hypot(l.x - s.at.x, l.z - s.at.z) > 0.15) p.teleport(s.at); } catch (e) {}
    if (s.ph !== "rep") { if (s.ph !== "flat") pushCue(p, s, false); continue; }
    const tt = (now - s.t0) / 20, b = pushBot(s.n);
    if (tt > b + PUSH_LATE) {
      // (v2.47.112) a miss: he drops and lies flat on the carpet - and stays there until use is pressed (pushPress: slowly up, then on)
      s.ph = "flat"; s.cue = false;
      try { p.playAnimation("animation.uc.pushup.flat", { blendOutTime: 1.2, controller: "uc_pushup", stopExpression: "0" }); } catch (e) {}
      try { p.onScreenDisplay.setActionBar(" "); } catch (e) {}
      continue;
    }
    // (v2.47.109, Tryoo: "when I press PUSH right when it asks, the text turns green; if not, it stays yellow")
    if (now < (s.okUntil ?? 0)) continue;
    const down = tt >= b - PUSH_SHOW && tt <= b + PUSH_HIDE; pushCue(p, s, down);
    if (down && now % 10 === 0) { try { p.onScreenDisplay.setActionBar("§e§l- PUSH! -"); } catch (e) {} }
  }
}, 1);
world.beforeEvents.playerInteractWithBlock.subscribe((ev) => {
  const p = ev.player;
  if (pushS.has(p.id)) { ev.cancel = true; if (ev.isFirstEvent !== false) system.run(() => pushPress(p)); return; }
  if (!isWhite(ev.block) || !p.isSneaking || ev.itemStack) return;
  ev.cancel = true; if (ev.isFirstEvent === false) return;
  const blk = ev.block;
  system.run(() => { try { if (pushS.has(p.id) || mainId(p)) return; const pl = pushPair(p, blk) || pushPlace(p); if (pl) pushEnter(p, pl); } catch (e) {} });
});
world.afterEvents.entityHurt.subscribe((e) => { const p = e.hurtEntity; if (p?.typeId === "minecraft:player" && pushS.has(p.id)) pushExit(p); });

// ------------------------------------------------------------------ (v2.47.102, Tryoo: "the person in the cafeteria who handles the food: make
// that a custom trade menu - Minecraft's trade screen shows a villager's name") the Chef's own menu: his dishes (and what he buys), each with
// its price; tap one to trade - what it costs is taken from your bag, what you get goes into it (beside you if it is full)
const CHEF_TRADES = [{"wants": [{"id": "minecraft:beef", "n": 10, "icon": "textures/items/beef_raw"}], "gives": [{"id": "minecraft:emerald", "n": 1, "icon": "textures/items/emerald"}]}, {"wants": [{"id": "minecraft:emerald", "n": 1, "icon": "textures/items/emerald"}], "gives": [{"id": "minecraft:cooked_chicken", "n": 4, "icon": "textures/items/chicken_cooked"}]}, {"wants": [{"id": "minecraft:emerald", "n": 1, "icon": "textures/items/emerald"}], "gives": [{"id": "minecraft:pumpkin_pie", "n": 3, "icon": "textures/items/pumpkin_pie"}]}, {"wants": [{"id": "minecraft:emerald", "n": 2, "icon": "textures/items/emerald"}], "gives": [{"id": "minecraft:cake", "n": 1, "icon": "textures/items/cake"}]}];
function invCount(p, id) { let n = 0; try { const c = p.getComponent("minecraft:inventory").container; for (let i = 0; i < c.size; i++) { const it = c.getItem(i); if (it?.typeId === id) n += it.amount; } } catch (e) {} return n; }
function invTake(p, id, n) {
  try { const c = p.getComponent("minecraft:inventory").container;
    for (let i = 0; i < c.size && n > 0; i++) { const it = c.getItem(i); if (it?.typeId !== id) continue; const k = Math.min(n, it.amount); n -= k; if (k >= it.amount) c.setItem(i); else { it.amount -= k; c.setItem(i, it); } }
  } catch (e) {}
}
function invGive(p, id, n) {
  while (n > 0) { const k = Math.min(n, 64); n -= k; let left; try { left = p.getComponent("minecraft:inventory").container.addItem(new ItemStack(id, k)); } catch (e) { left = new ItemStack(id, k); } if (left) { try { p.dimension.spawnItem(left, p.location); } catch (e) {} } }
}
const nice = (id) => id.split(":")[1].replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
function chefMenu(p, e, msg) {
  const f = new ActionFormData().title(e.nameTag || "Chef").body(msg || "§7Hungry? Pick a dish - the price is under it.");
  for (const tr of CHEF_TRADES) {
    const g = tr.gives[0], w = tr.wants.map((q) => `${q.n} ${nice(q.id)}`).join(" + "), can = tr.wants.every((q) => invCount(p, q.id) >= q.n);
    f.button(`${can ? "§0" : "§8"}${g.n} ${nice(g.id)}\n${can ? "§2" : "§c"}${w}`, g.icon || undefined);
  }
  f.button("§0Leave");
  f.show(p).then((r) => {
    if (r.canceled || r.selection === undefined || r.selection >= CHEF_TRADES.length) return;
    const tr = CHEF_TRADES[r.selection];
    if (!tr.wants.every((q) => invCount(p, q.id) >= q.n)) { system.run(() => chefMenu(p, e, "§cYou don't have enough for that.")); return; }
    for (const q of tr.wants) invTake(p, q.id, q.n);
    for (const g of tr.gives) invGive(p, g.id, g.n);
    sound(p, "random.orb", 0.8, 1.2);
    system.run(() => chefMenu(p, e, `§aThank you! Here: ${tr.gives.map((g) => `${g.n} ${nice(g.id)}`).join(", ")}.`));
  }).catch(() => {});
}
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  try {
    if (ev.target?.typeId !== "uc:chef" || !CHEF_TRADES.length) return;
    ev.cancel = true; if (ev.isFirstEvent === false) return;
    const p = ev.player, e = ev.target; system.run(() => { try { chefMenu(p, e); } catch (x) {} });
  } catch (x) {}
});

// ------------------------------------------------------------------ (v2.47.103, Tryoo: "where is the Immersive bow pull animation? add that") the bow drawn
// as Immersive Combat draws it while you pull, and its loose when you let go (bow_pull.py); in first person Minecraft's own bow view stays
const PULLBOWS = new Set(["lua_ma:long_bow", "lua_ma:nubian_recurve_bow", "minecraft:bow", "uc:longbow", "uc:yumi"]);
world.afterEvents.itemStartUse.subscribe((e) => {
  try {
    const p = e.source; if (p?.typeId !== "minecraft:player" || !PULLBOWS.has(e.itemStack?.typeId)) return;
    p.playAnimation("animation.combat.bow_charge", { blendOutTime: 0.2, controller: "uc_bowpull", stopExpression: "!q.is_using_item || v.is_first_person" });
  } catch (x) {}
});
world.afterEvents.itemReleaseUse.subscribe((e) => {
  try {
    const p = e.source; if (p?.typeId !== "minecraft:player" || !PULLBOWS.has(e.itemStack?.typeId)) return;
    p.playAnimation("animation.combat.bow_release", { blendOutTime: 0.25, controller: "uc_bowpull", stopExpression: "q.anim_time >= 0.85 || v.is_first_person" });
  } catch (x) {}
});

// ------------------------------------------------------------------ M1 combo (attack button only)
function startM1(p, w, s, now) {
  s.queued = false;
  s.step = (s.step > 0 && s.step < w.m1.length && now <= s.endAt + (s.grace || 0)) ? s.step + 1 : 1;
  const nv = novice(p, w);                                          // (v2.47.46) a beginner: his own five swings and their timing (the client plays them)
  const ms = !nv && slowMs(p, w) ? w.ms : null;                     // (v2.47.68) the master's combo, still slow in his hands
  let a = nv ? { ...w.m1[s.step - 1], ...nv.m1[s.step - 1] } : ms ? ms.m1[s.step - 1] : w.m1[s.step - 1]; const seq = ++s.seq, last = s.step === w.m1.length;
  if (nv && tierOf(p, w) === 3) {                                   // (v2.47.99) Refined: the push-ups' strength quickens the swings (the player's side the same)
    const f = 1 + (PUSHK[w.key] ?? 0) * pushStr(p);
    if (f > 1) { a = { ...a }; for (const k of ["len", "hit", "chain", "grace"]) if (typeof a[k] === "number") a[k] = Math.max(1, Math.round(a[k] / f)); }
  }
  if (nv && Math.random() < hurtChance(p, w)) hurtSelf(p, w, s, seq, a.hit + 3);
  const md = masteryDmg(p, w);
  if (w.iaid && !nv) setVar(p, s, s.step === 1 ? (ms ? ms.iaid : w.iaid) : (ms ? ms.atkid : w.atkid));    // katana: hit 1 is drawn from the saya, then the blade stays out until the combo ends
  s.chainAt = now + a.chain; s.endAt = now + a.len; s.grace = a.grace; s.last = now;
  sound(p, "game.player.attack.nodamage", PITCH[w.key] * (last ? 0.85 : 1));
  stepIn(p, s, seq, a.hit, STEP[w.key][Math.min(s.step - 1, STEP[w.key].length - 1)] * (last ? 1.15 : 1) * (nv ? 0.6 : 1));
  later(p, s, seq, Math.max(1, a.hit - 4), () => npcDodgeSwing(p));
  lockMove(p, s, now + Math.min(a.len, a.chain + 6));
  later(p, s, seq, a.hit, () => {
    const ts = cone(p, w.reach, ARC);
    for (const t of ts) { strike(p, t, Math.max(1, Math.round(a.dmg * md)), a.kb, last ? 0.25 : 0.05); addStun(p, w, t, last ? 1.5 : 1); }
    if (ts.length) { sound(p, "game.player.attack.strong", PITCH[w.key]); gainMastery(p, w, ts.length); if (ms) msGain(p, w); }
  });
}
// (v2.47.9, Tryoo) while you swing you are carried by the move, not the joystick: walking / running input is held until the swing has
// played (the step-in still carries you forward by the weapon's weight); the hold ends on its own, on a weapon change or a hit taken
// (v2.47.30, Tryoo) "after a dash mid-M1 I am stuck": a swing holds sideways walking (LateralMovement), but every release gave back only
// Movement - so walking never came back. Every release now gives back both.
function freeMove(p) {
  for (const c of [InputPermissionCategory.Movement, InputPermissionCategory.LateralMovement]) { if (c === undefined) continue; try { p.inputPermissions.setPermissionCategory(c, true); } catch (e) {} }
}
function lockMove(p, s, until) {
  if (until <= system.currentTick) return;
  s.holdUntil = Math.max(s.holdUntil || 0, until);
  // (v2.47.27, Tryoo) only walking is held: you can still jump - and double-jump to dodge - in the middle of a combo
  const lat = InputPermissionCategory.LateralMovement;
  try { p.inputPermissions.setPermissionCategory(lat !== undefined ? lat : InputPermissionCategory.Movement, false); } catch (e) {}
}
// every swing carries you forward into it: how far depends on the weapon and the hit (blocks). A thrust lunges, a heavy cut steps in,
// a dagger flicks forward. The glide runs over the wind-up into the hit and stops short when an enemy is already in front of you.
const STEP = new Proxy({
  katana: [1.6, 1.3, 1.8, 1.4, 2.4], fang: [1.0, 1.0, 1.3, 1.0, 1.7], longsword: [1.4, 1.2, 1.7, 1.4, 2.3], arming_sword: [0, 1.2, 1.8, 1.8, 3.2],
  hatchet: [1.2, 1.2, 1.9], machete: [1.4, 1.2, 2.1], lance: [2.6, 1.8, 1.3], nodachi: [1.3, 1.5, 2.5], naginata: [1.5, 1.3, 2.2],
  yari: [2.2, 2.2, 1.3], kunai: [1.1, 1.1, 1.5], rondel: [1.7, 1.3], tanto: [1.3, 1.9] }, { get: (o, k) => o[k] ?? [1.3] });
function stepIn(p, s, seq, hit, dist) {
  const n = Math.max(2, Math.min(6, hit)), t0 = Math.max(0, hit - n), v = dist * 1.25 / (n + 1.2);   // (v2.47.10) a harder push: the swing carries you
  for (let i = 0; i < n; i++) later(p, s, seq, t0 + i, () => {
    const d = facing(p);
    for (const t of cone(p, 1.6, 0.6)) { const dd = Math.hypot(t.location.x - p.location.x, t.location.z - p.location.z); if (dd < 1.4) return; }   // already on them
    try { p.applyKnockback({ x: d.x * v, z: d.z * v }, 0); } catch (e) {}
  });
}
// bows up close: Limb Sweep, then Rising Jab (alternating)
const BOWS = new Set(["uc:longbow", "uc:yumi"]);
function mainId(p) { try { return p.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand)?.typeId; } catch (e) { return undefined; } }
function bowMelee(p) {
  let id; try { id = p.getComponent("minecraft:equippable").getEquipment(EquipmentSlot.Mainhand)?.typeId; } catch (e) { return false; }
  if (!BOWS.has(id)) return false;
  const now = system.currentTick, s = S(p);
  if (now < (s.bowAt || 0) || execs.has(p.id) || playerStunned(p)) return true;
  s.bowN = ((s.bowN || 0) + 1) % 2; s.bowAt = now + (s.bowN ? 11 : 12);
  try { p.playAnimation(s.bowN ? "animation.uc.bow.m1" : "animation.uc.bow.m2", { blendOutTime: 0.15 }); } catch (e) {}
  const seq = s.seq;
  later(p, s, seq, s.bowN ? 4 : 4, () => {
    const ts = cone(p, 3.2, 0.35);
    for (const t of ts) strike(p, t, 4, 0.45, 0.1);
    sound(p, ts.length ? "game.player.attack.strong" : "game.player.attack.nodamage", 1.3);
  });
  return true;
}
function onAttack(p, fromUse) {
  if (!ok(p)) return;
  const w = held.get(p.id);
  if (w && w.key === "hatchet" && !fromUse) return;          // (v2.47.66) the hatchet chops on attack like Minecraft's axe; it fights on use
  if (!w) { if (woodSwing(p)) return; if (lightAttack(p)) return; if (BOWS.has(mainId(p))) return; return; }   // (v2.47.13) bows: Minecraft's own bow, its own plain hit
  const now = system.currentTick, s = S(p);
  if (s.lastIn === now) return; s.lastIn = now; s.last = now;
  if (execs.has(p.id)) return;
  if (s.parry || (s.dash && now < s.dash.end - 3) || playerStunned(p)) return;
  if (s.dash) { s.dash = null; setVar(p, s, holdId(p, w)); }
  const st_ = stageOf(p, w);                                  // (v2.47.50) a weapon you have not learned: no use; only held: no swing
  if (st_ <= 2) banditTaunt(p, st_ <= 1 ? 0.7 : 0.3);
  if (st_ === 0) { syncHold(p, true); unknownHint(p, w, 0); return; }
  if (!s.drawn) { if (now >= s.busy) drawWeapon(p, w, s, now, true); return; }
  if (st_ === 1) { clumsySwing(p, w, curId(p), true); return; }       // (v2.47.60) Held: the clumsy swings
  if (now < s.busy || now < s.chainAt) { s.queued = true; return; }   // buffered until the current move allows it
  startM1(p, w, s, now);
}

// ------------------------------------------------------------------ (v2.47.8, Tryoo) the other packs' weapons and Minecraft's swords: their set's
// combo (Immersive Combat / Fiery Combat) plays swing after swing - the next hit once this one's cooldown has passed, back to the first when
// you stop for longer than its combo window. Their damage stays their own.
const LIGHT = {"lua_ma:halberd": "halberd", "lua_ma:diamond_halberd": "halberd", "lua_ma:netherite_halberd": "halberd", "lua_ma:poleaxe": "halberd", "lua_ma:diamond_poleaxe": "halberd", "lua_ma:netherite_poleaxe": "halberd", "lua_ma:lochaber_axe": "halberd", "lua_ma:diamond_lochaber_axe": "halberd", "lua_ma:netherite_lochaber_axe": "halberd", "lua_ma:bearded_axe": "axe", "lua_ma:diamond_bearded_axe": "axe", "lua_ma:netherite_bearded_axe": "axe", "lua_ma:heavy_axe": "axe", "lua_ma:diamond_heavy_axe": "axe", "lua_ma:netherite_heavy_axe": "axe", "lua_ma:viking_raider_axe": "axe", "lua_ma:diamond_viking_raider_axe": "axe", "lua_ma:netherite_viking_raider_axe": "axe", "lua_ma:tibetan_spiked_axe": "axe", "lua_ma:diamond_tibetan_spiked_axe": "axe", "lua_ma:netherite_tibetan_spiked_axe": "axe", "fc:ancient_war_axe": "axe", "fc:brass_war_axe": "axe", "lua_ma:morningstar": "mace", "lua_ma:diamond_morningstar": "mace", "lua_ma:netherite_morningstar": "mace", "lua_ma:club": "mace", "lua_ma:heavy_war_hammer": "heavy_hammer", "lua_ma:diamond_heavy_war_hammer": "heavy_hammer", "lua_ma:netherite_heavy_war_hammer": "heavy_hammer", "lua_ma:templar_longsword": "long_sword", "lua_ma:diamond_templar_longsword": "long_sword", "lua_ma:netherite_templar_longsword": "long_sword", "fiery_combat:wooden_rapier": "rapier", "fiery_combat:stone_rapier": "rapier", "fiery_combat:copper_rapier": "rapier", "fiery_combat:iron_rapier": "rapier", "fiery_combat:golden_rapier": "rapier", "fiery_combat:diamond_rapier": "rapier", "fiery_combat:netherite_rapier": "rapier", "uc:quarterstaff": "staff", "lua_ma:maori_taiaha": "staff", "fiery_combat:copper_gauntlet": "gaunlet", "fiery_combat:iron_gauntlet": "gaunlet", "fiery_combat:golden_gauntlet": "gaunlet", "fiery_combat:diamond_gauntlet": "gaunlet", "fiery_combat:netherite_gauntlet": "gaunlet"};
const LIGHTSETS = {"halberd": [{"a": "animation.uc.light.halberd.c1", "len": 1.75, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.halberd.c2", "len": 1.75, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.halberd.c3", "len": 1.75, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.halberd.c4", "len": 1.75, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.halberd.c5", "len": 2.0, "cd": 25, "frame": 33, "hit": 10}], "axe": [{"a": "animation.uc.light.axe.c1", "len": 2.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.axe.c2", "len": 2.0, "cd": 17, "frame": 29, "hit": 7}, {"a": "animation.uc.light.axe.c3", "len": 2.0, "cd": 17, "frame": 29, "hit": 7}, {"a": "animation.uc.light.axe.c4", "len": 2.0, "cd": 17, "frame": 29, "hit": 7}, {"a": "animation.uc.light.axe.c5", "len": 2.25, "cd": 21, "frame": 32, "hit": 14}], "mace": [{"a": "animation.uc.light.mace.c1", "len": 1.5, "cd": 21, "frame": 29, "hit": 10}, {"a": "animation.uc.light.mace.c2", "len": 1.5, "cd": 21, "frame": 29, "hit": 10}, {"a": "animation.uc.light.mace.c3", "len": 1.5, "cd": 21, "frame": 29, "hit": 10}, {"a": "animation.uc.light.mace.c4", "len": 1.5, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.mace.c5", "len": 2.0, "cd": 25, "frame": 33, "hit": 10}], "heavy_hammer": [{"a": "animation.uc.light.heavy_hammer.c1", "len": 3.25, "cd": 42, "frame": 50, "hit": 11}, {"a": "animation.uc.light.heavy_hammer.c2", "len": 2.5, "cd": 33, "frame": 50, "hit": 10}, {"a": "animation.uc.light.heavy_hammer.c3", "len": 3.25, "cd": 42, "frame": 42, "hit": 11}, {"a": "animation.uc.light.heavy_hammer.c4", "len": 2.5, "cd": 33, "frame": 42, "hit": 10}, {"a": "animation.uc.light.heavy_hammer.c5", "len": 2.75, "cd": 42, "frame": 46, "hit": 14}], "long_sword": [{"a": "animation.uc.light.long_sword.c1", "len": 1.5, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.long_sword.c2", "len": 1.5, "cd": 21, "frame": 29, "hit": 10}, {"a": "animation.uc.light.long_sword.c3", "len": 1.5, "cd": 21, "frame": 29, "hit": 10}, {"a": "animation.uc.light.long_sword.c4", "len": 1.5, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.long_sword.c5", "len": 1.75, "cd": 25, "frame": 33, "hit": 12}], "rapier": [{"a": "animation.uc.light.rapier.c1", "len": 1.5, "cd": 17, "frame": 25, "hit": 6}, {"a": "animation.uc.light.rapier.c2", "len": 1.5, "cd": 17, "frame": 25, "hit": 6}, {"a": "animation.uc.light.rapier.c3", "len": 2.0, "cd": 17, "frame": 25, "hit": 8}, {"a": "animation.uc.light.rapier.c4", "len": 2.0, "cd": 17, "frame": 25, "hit": 8}, {"a": "animation.uc.light.rapier.c5", "len": 1.5, "cd": 25, "frame": 33, "hit": 10}], "staff": [{"a": "animation.uc.light.staff.c1", "len": 2.0, "cd": 25, "frame": 33, "hit": 6}, {"a": "animation.uc.light.staff.c2", "len": 2.0, "cd": 25, "frame": 33, "hit": 6}, {"a": "animation.uc.light.staff.c3", "len": 2.0, "cd": 25, "frame": 33, "hit": 6}, {"a": "animation.uc.light.staff.c4", "len": 2.0, "cd": 29, "frame": 38, "hit": 8}, {"a": "animation.uc.light.staff.c5", "len": 2.25, "cd": 33, "frame": 42, "hit": 14}], "sword_and_shield": [{"a": "animation.uc.light.sword_and_shield.c1", "len": 2.0, "cd": 17, "frame": 25, "hit": 5}, {"a": "animation.uc.light.sword_and_shield.c2", "len": 2.0, "cd": 21, "frame": 29, "hit": 8}, {"a": "animation.uc.light.sword_and_shield.c3", "len": 2.0, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.sword_and_shield.c4", "len": 2.0, "cd": 21, "frame": 29, "hit": 7}, {"a": "animation.uc.light.sword_and_shield.c5", "len": 2.0, "cd": 23, "frame": 32, "hit": 13}], "gaunlet": [{"a": "animation.uc.light.gaunlet.c1", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.gaunlet.c2", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.gaunlet.c3", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.gaunlet.c4", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.gaunlet.c5", "len": 1.25, "cd": 21, "frame": 29, "hit": 10}], "punch": [{"a": "animation.uc.light.punch.c1", "len": 1.0025, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.punch.c2", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.punch.c3", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.punch.c4", "len": 1.0, "cd": 17, "frame": 25, "hit": 7}, {"a": "animation.uc.light.punch.c5", "len": 1.25, "cd": 21, "frame": 29, "hit": 10}], "sword": [{"a": "animation.uc.light.sword.c1", "len": 1.2917, "cd": 10, "frame": 28, "hit": 8}, {"a": "animation.uc.light.sword.c2", "len": 1.2917, "cd": 8, "frame": 28, "hit": 7}, {"a": "animation.uc.light.sword.c3", "len": 1.2917, "cd": 11, "frame": 28, "hit": 8}]};
const lightS = new Map();
const LSTEP = { spear: 1.8, halberd: 1.6, axe: 1.4, mace: 1.3, heavy_hammer: 1.1, sword: 1.3, long_sword: 1.4, rapier: 1.5, staff: 1.4, sword_and_shield: 1.2, gaunlet: 1.1, punch: 1.0 };
// (v2.47.64, Tryoo: "sword and shield, punch: add it") which moves a swing takes: the item's own set, or Minecraft's sword with a shield in the
// off hand (sword and shield), or the empty hand (punch - not when you are hitting a block: that is mining)
const SNS = {"swords": ["minecraft:wooden_sword", "minecraft:stone_sword", "minecraft:copper_sword", "minecraft:iron_sword", "minecraft:golden_sword", "minecraft:diamond_sword", "minecraft:netherite_sword"], "shields": ["minecraft:shield", "uc:kite_shield"]};
function offId(p) { try { return p.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Offhand)?.typeId; } catch (e) { return undefined; } }
// (v2.47.66, Tryoo: "the normal sword's progress, and the axes'") Minecraft's own swords fight with the sword set (with a shield in the
// other hand: sword and shield), its axes with the axe set; an empty hand no longer attacks with moves ("no attack animations for empty hand")
const VAXES = ["minecraft:wooden_axe", "minecraft:stone_axe", "minecraft:copper_axe", "minecraft:iron_axe", "minecraft:golden_axe", "minecraft:diamond_axe", "minecraft:netherite_axe"];
const VDMG = { "minecraft:wooden_sword": 4, "minecraft:stone_sword": 5, "minecraft:copper_sword": 5, "minecraft:iron_sword": 6, "minecraft:golden_sword": 4, "minecraft:diamond_sword": 7, "minecraft:netherite_sword": 8,
  "minecraft:wooden_axe": 4, "minecraft:stone_axe": 5, "minecraft:copper_axe": 5, "minecraft:iron_axe": 6, "minecraft:golden_axe": 4, "minecraft:diamond_axe": 7, "minecraft:netherite_axe": 8 };
function lightSetOf(p, id) {
  if (!id) return undefined;
  if (LIGHT[id] !== undefined) return LIGHT[id];
  if (VAXES.includes(id)) return "axe";
  if (SNS.swords.includes(id)) return SNS.shields.includes(offId(p)) ? "sword_and_shield" : "sword";
  return undefined;
}
// their progress: learned by use, no teacher (like the Steel Sword and the Hatchet): Starter -> Trained (150 XP) -> Refined (500) -> True Form
// (1000). A Starter has the first part of the combo at 60% damage; Trained more of it (75%); Refined nearly all (90%); True Form all of it and
// the finisher. XP: 1 a blow that lands, 4 a kill; an axe also 1 a log it chops.
// (v2.47.97, Tryoo: "some axes still swing with our attack moves at first join") every weapon from another pack with a set of moves learns
// as Minecraft's sword or axe does: blades with the sword, hafted ones (the poleaxes and Lochaber axes are halberds) with the axe - Minecraft's
// own swing until True Form
const LPROG = { sword: "sword", sword_and_shield: "sword", long_sword: "sword", rapier: "sword",
                axe: "axe", halberd: "axe", mace: "mace", heavy_hammer: "mace", staff: "staff" };
// (v2.47.100, Tryoo: "not every weapon there is the same - the bat does not cut trees, it is not an axe; the hammer is not an axe") the clubs,
// morningstars and war hammers learn as maces, the quarterstaff and the taiaha as staves - each its own line in the Skill Book
const LBOOK = { sword: { key: "sword", id: "minecraft:iron_sword", nv: true, light: "sword", reach: 3.0, m1: [] },
                axe: { key: "axe", id: "minecraft:iron_axe", nv: true, light: "axe", reach: 3.0, m1: [] },
                mace: { key: "mace", id: "lua_ma:morningstar", nv: true, light: "mace", reach: 3.0, m1: [] },
                staff: { key: "staff", id: "uc:quarterstaff", nv: true, light: "staff", reach: 3.4, m1: [] } };
const LSHARE = { 2: [0.4, 0.6], 3: [0.6, 0.75], 4: [0.8, 0.9] };
function lightMastered(p, LS) { return !LPROG[LS] || sk(p, LPROG[LS]).st >= 5; }
// below True Form Minecraft's own hit lands, and with it the weapon is learned (as the combo's blow would teach it)
world.afterEvents.entityHitEntity.subscribe((e) => {
  const p = e.damagingEntity; if (p?.typeId !== "minecraft:player") return;
  try { const LS = lightSetOf(p, mainId(p)); if (LS && LPROG[LS] && !lightMastered(p, LS) && e.hitEntity && ok(e.hitEntity)) gainMastery(p, LBOOK[LPROG[LS]], 1); } catch (x) {}
});
// (v2.47.100, Tryoo: "the weapons in Minecraft's weapon and tool groups don't behave like Minecraft's - even Minecraft's sword; many weapons
// have no attack animation, the staff for one") until a weapon of this kind is mastered (True Form) Minecraft's own swing and holding pose show
// on your screen too: your screen is told (v.uc_lmast, lmast.py) whether the one in your hand is mastered
const lmastC = new Map();
function lmastSend(p, force) {
  let m = 0; try { const LS = lightSetOf(p, mainId(p)); m = LS && lightMastered(p, LS) ? 1 : 0; } catch (x) {}
  if (!force && lmastC.get(p.id) === m) return; lmastC.set(p.id, m);
  try { p.playAnimation(`animation.uc.lmast_${m}`, { controller: "uc_lmast", stopExpression: "q.anim_time >= 0.04" }); } catch (x) {}
}
system.runInterval(() => { for (const p of world.getAllPlayers()) lmastSend(p, system.currentTick % 200 < 4); }, 4);
world.afterEvents.playerLeave.subscribe((e) => lmastC.delete(e.playerId));
function lprog(p, LS) {                                     // [moves of the combo you can use, damage share]
  const k = LPROG[LS], set = LIGHTSETS[LS]; if (!k || !set) return [set ? set.length : 1, 1];
  const d = sk(p, k); if (!d.seen) { d.seen = 1; saveSkills(p); }
  const sh = LSHARE[d.st]; return sh ? [Math.max(1, Math.ceil(set.length * sh[0])), sh[1]] : [set.length, 1];
}
// (v2.47.13, Tryoo) these weapons hurt only when the swing lands (at its hit, on whoever the blade reaches), never on Minecraft's tap
const LIGHTDMG = {"minecraft:wooden_sword": 5, "minecraft:golden_sword": 5, "minecraft:stone_sword": 6, "minecraft:copper_sword": 6, "minecraft:iron_sword": 7, "minecraft:diamond_sword": 8, "minecraft:netherite_sword": 9, "uc:quarterstaff": 5, "fc:brass_war_axe": 5, "lua_ma:maori_taiaha": 5, "lua_ma:club": 5, "lua_ma:diamond_heavy_war_hammer": 10, "lua_ma:diamond_morningstar": 6, "lua_ma:diamond_templar_longsword": 9, "lua_ma:diamond_viking_raider_axe": 9, "lua_ma:diamond_tibetan_spiked_axe": 7, "lua_ma:diamond_halberd": 8, "lua_ma:diamond_lochaber_axe": 8, "lua_ma:diamond_bearded_axe": 7, "lua_ma:diamond_heavy_axe": 9, "lua_ma:diamond_poleaxe": 8, "lua_ma:netherite_viking_raider_axe": 10, "lua_ma:netherite_heavy_war_hammer": 12, "lua_ma:netherite_morningstar": 7, "lua_ma:netherite_tibetan_spiked_axe": 7, "lua_ma:netherite_templar_longsword": 10, "lua_ma:netherite_halberd": 9, "lua_ma:netherite_lochaber_axe": 9, "lua_ma:netherite_bearded_axe": 8, "lua_ma:netherite_heavy_axe": 11, "lua_ma:netherite_poleaxe": 9, "lua_ma:morningstar": 5, "lua_ma:tibetan_spiked_axe": 7, "lua_ma:halberd": 7, "lua_ma:heavy_war_hammer": 8, "lua_ma:viking_raider_axe": 8, "lua_ma:templar_longsword": 8, "lua_ma:heavy_axe": 9, "lua_ma:lochaber_axe": 7, "lua_ma:poleaxe": 7, "lua_ma:bearded_axe": 6, "fc:ancient_war_axe": 3, "fiery_combat:wooden_rapier": 4, "fiery_combat:diamond_rapier": 7, "fiery_combat:stone_rapier": 5, "fiery_combat:copper_rapier": 5, "fiery_combat:iron_rapier": 6, "fiery_combat:netherite_rapier": 8, "fiery_combat:golden_rapier": 4, "fiery_combat:golden_gauntlet": 3, "fiery_combat:diamond_gauntlet": 6, "fiery_combat:netherite_gauntlet": 7, "fiery_combat:iron_gauntlet": 5, "fiery_combat:copper_gauntlet": 4};
const LREACH = { halberd: 3.8, axe: 3.0, mace: 3.0, heavy_hammer: 3.2, sword: 3.0, long_sword: 3.4, rapier: 3.3, staff: 3.4, sword_and_shield: 3.0, gaunlet: 2.6, punch: 2.6 };
function lightHit(p, id, set) {
  let dmg = (LIGHTDMG[id] ?? VDMG[id] ?? 5) * lprog(p, set)[1], eq, it;
  try { eq = p.getComponent("minecraft:equippable"); it = eq.getEquipment(EquipmentSlot.Mainhand); const sh = it?.getComponent("minecraft:enchantable")?.getEnchantment("sharpness"); if (sh) dmg += 1.25 * sh.level; } catch (e) {}
  if (set === "punch") {                                     // (v2.47.64) a fist: its own blow, nothing to wear
    if (it) return;
    const tp = cone(p, LREACH.punch, ARC); for (const t of tp) strike(p, t, 3, 0.3, 0.05);
    if (tp.length) sound(p, "game.player.attack.strong", 1);
    return;
  }
  if (!it || it.typeId !== id) return;
  const ts = cone(p, LREACH[set] || 3, ARC);
  for (const t of ts) strike(p, t, dmg, 0.35, 0.05);
  if (!ts.length) return;
  if (LPROG[set]) gainMastery(p, LBOOK[LPROG[set]], 1);
  sound(p, "game.player.attack.strong", 1);
  let creative = false; try { creative = String(p.getGameMode()).toLowerCase() === "creative"; } catch (e) {}
  if (creative) return;
  try {                                                     // the weapon wears as a landed hit would
    const du = it.getComponent("minecraft:durability"); if (!du) return;
    if (du.damage + 1 >= du.maxDurability) { eq.setEquipment(EquipmentSlot.Mainhand, undefined); sound(p, "random.break", 1); }
    else { du.damage += 1; eq.setEquipment(EquipmentSlot.Mainhand, it); }
  } catch (e) {}
}
// (v2.47.16, Tryoo) the borrowed-combo weapons' finishers (finishers.py): crouch + attack on a stunned enemy
const LIGHTFIN = {"sword": {"anim": "animation.uc.light.sword.finisher", "vanim": "animation.uc.victim.fin.light_sword", "name": "Steel Verdict", "len": 90, "dist": 1.5, "hits": [[22, 6, "cut"], [34, 6, "cut"], [48, -1, "thrust"]], "path": [], "cams": [[0, "ots"], [21, "profile"], [39, "push"], [54, "wide"]], "snd": []}, "axe": {"anim": "animation.uc.light.axe.finisher", "vanim": "animation.uc.victim.fin.light_axe", "name": "Splitting End", "len": 99, "dist": 1.5, "hits": [[26, 6, "cut"], [53, -1, "cut"]], "path": [], "cams": [[0, "ots"], [22, "push"], [39, "crane"], [54, "push"], [66, "wide"]], "snd": []}, "mace": {"anim": "animation.uc.light.mace.finisher", "vanim": "animation.uc.victim.fin.light_mace", "name": "Crushing End", "len": 99, "dist": 1.5, "hits": [[28, 6, "blunt"], [51, -1, "blunt"]], "path": [], "cams": [[0, "ots"], [24, "profile"], [40, "low"], [53, "push"], [66, "wide"]], "snd": []}, "heavy_hammer": {"anim": "animation.uc.light.heavy_hammer.finisher", "vanim": "animation.uc.victim.fin.light_heavy_hammer", "name": "Earthbreaker", "len": 105, "dist": 1.5, "hits": [[31, 6, "blunt"], [57, -1, "blunt"]], "path": [], "cams": [[0, "ots"], [26, "low"], [42, "crane"], [59, "push"], [72, "wide"]], "snd": [[48, "uc.whoosh.great", 0.8]]}, "halberd": {"anim": "animation.uc.light.halberd.finisher", "vanim": "animation.uc.victim.fin.light_halberd", "name": "Reaper's Arc", "len": 99, "dist": 1.8, "hits": [[28, 6, "cut"], [48, -1, "thrust"]], "path": [], "cams": [[0, "ots"], [22, "low"], [39, "profile"], [50, "push"], [63, "wide"]], "snd": []}};
function executeLight(p, F, best) {
  const s = S(p), now = system.currentTick, seq = ++s.seq;
  s.busy = now + F.len; s.last = now;
  const r = finStart(p, best, F, now);
  try { best.playAnimation(F.vanim, { blendOutTime: 0.5, controller: "uc_fin" }); } catch (e) {}
  try { p.playAnimation(F.anim, { blendOutTime: 0.3, controller: "uc_lfin" }); } catch (e) {}
  finRun(p, s, seq, r, F, 1);
  later(p, s, seq, F.len, () => endExec(p));
}
function lightAttack(p, fromUse) {
  let id; try { id = p.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand)?.typeId; } catch (e) { return false; }
  const LS = lightSetOf(p, id), set = LS && LIGHTSETS[LS]; if (!set || !set.length) return false;
  // (v2.47.95, Tryoo: "those attack animations only once I'm good with that weapon - Minecraft's own swing until I level it up") a Minecraft
  // sword or axe swings as Minecraft's own, with its own hit, until it reaches True Form; then its combo
  if (!lightMastered(p, LS)) return false;
  // (v2.47.66, Tryoo: "the axes and the hatchet: the attack button like Minecraft's axe - chop trees - and the use button for the attack")
  if (LS === "axe" && !fromUse) return false;
  if (execs.has(p.id) || playerStunned(p)) return true;
  const now = system.currentTick; const s = lightS.get(p.id) || { i: 0, until: 0, chainEnd: 0 };
  if (now < s.until) return true;
  let snk = false; try { snk = p.isSneaking === true; } catch (e) {}
  const [lim] = lprog(p, LS);
  if (snk && LIGHTFIN[LS] && lim >= set.length && now >= (S(p).busy || 0)) { const ft = target(p); if (ft) { executeLight(p, LIGHTFIN[LS], ft); s.until = now + LIGHTFIN[LS].len; return true; } }
  if (now > s.chainEnd) s.i = 0;
  const c = set[s.i % lim];
  try { p.playAnimation(c.a, { blendOutTime: 0.2, stopExpression: `q.anim_time >= ${c.len}` }); } catch (e) {}
  const S0 = S(p), seq = ++S0.seq;                         // carried forward by the swing's weight; the joystick held meanwhile
  stepIn(p, S0, seq, c.hit, (LSTEP[LS] || 1.2) * (s.i === lim - 1 ? 1.15 : 1)); lockMove(p, S0, now + c.cd + 4);
  later(p, S0, seq, Math.max(1, c.hit - 4), () => npcDodgeSwing(p));     // (v2.47.33) seen coming: they may roll back out of it
  later(p, S0, seq, c.hit, () => lightHit(p, id, LS));
  // a tap of use while the axe's swing plays is let go: the swing is never cut short by the next one
  s.until = now + (fromUse ? Math.max(c.cd, c.frame - 3) : c.cd); s.chainEnd = now + c.frame + 10; s.i = (s.i + 1) % lim; lightS.set(p.id, s);
  return true;
}
// ------------------------------------------------------------------ stun (like Epic Fight): each hit has a chance to fill the bar
const STUN = new Proxy({ katana: [0.55, 24], fang: [0.65, 15], longsword: [0.5, 36], hatchet: [0.55, 30], lance: [0.5, 34], nodachi: [0.55, 32], naginata: [0.5, 30], yari: [0.5, 28], kunai: [0.65, 14] }, { get: (o, k) => o[k] ?? [0.55, 22] });   // [chance per hit, amount]
const STUN_RATE = 0.6;                                                     // (v2.47.37, Tryoo) "fills too fast": 60% of before
const stun = new Map();                                                    // entity id -> { v, at, until }
// (v2.47.27, Tryoo) a pose played from script is replaced by an empty one when it is over - the body never stays frozen in it
function unpose(e, controller) { try { if (ok(e)) e.playAnimation("animation.uc.noop", { blendOutTime: 0.35, controller, stopExpression: "query.anim_time >= 0.1" }); } catch (er) {} }
function stunned(t) { const x = stun.get(t.id); return !!x && x.until > system.currentTick; }
function addStun(p, w, t, mult) {
  const now = system.currentTick; let x = stun.get(t.id) || { v: 0, at: now, until: 0 };
  if (x.until > now) return;
  if (now - x.at > 100) x.v = 0;                                           // the bar empties if you stop hitting for 5s
  x.at = now;
  // (v2.47.49, Tryoo) a beginner fills the stun bar slowly; it comes to its full rate as the weapon is learned (Starter / Trained / Refined / True)
  const sk_ = p?.typeId === "minecraft:player" && w.nv ? ({ 0: 0, 1: 0, 2: 0, 3: 0.5, 4: 0.8, 5: 1.0 })[stageOf(p, w)] : 1.0;   // (v2.47.50) no stun at all while a starter
  if (Math.random() < STUN[w.key][0]) x.v += STUN[w.key][1] * mult * STUN_RATE * sk_;
  stunCheck(t, x, now);
}
const STUN_ANIM = { "uc:bandit": "animation.uc.npc.stun.bandit", "uc:knight": "animation.uc.npc.stun.knight", "uc:knight_lancer": "animation.uc.npc.stun.knight",
  "uc:knight_archer": "animation.uc.npc.stun.bandit", "uc:shogun": "animation.uc.npc.stun.samurai", "uc:samurai": "animation.uc.npc.stun.samurai",
  "uc:ninja": "animation.uc.npc.stun.ninja", "uc:ashigaru": "animation.uc.npc.stun.samurai" };
function stunAdd(t, amount) {                               // a fixed amount (parry stagger)
  const now = system.currentTick; let x = stun.get(t.id) || { v: 0, at: now, until: 0 };
  if (x.until > now) return;
  if (now - x.at > 100) x.v = 0;
  x.at = now; x.v += amount * STUN_RATE; stunCheck(t, x, now);
}
function stunCheck(t, x, now) {
  if (x.v >= 100) {
    x.v = 0; x.until = now + 60; x.since = now; x.ended = false; x.free = false; x.pos = { x: t.location.x, y: t.location.y, z: t.location.z }; try { x.rot = t.getRotation(); } catch (er) { x.rot = { x: 0, y: 0 }; }
    for (const [e, a] of [["slowness", 255], ["weakness", 255], ["mining_fatigue", 5]]) { try { t.addEffect(e, 60, { amplifier: a, showParticles: false }); } catch (er) {} }
    try { t.triggerEvent("uc:stun_on"); } catch (er) {}                                  // bandits: AI off
    try { t.playAnimation(STUN_ANIM[t.typeId] || "animation.uc.stunned", { blendOutTime: 0.3, controller: "uc_stun", stopExpression: "query.anim_time >= 3.0" }); } catch (er) {}
    try { t.dimension.playSound("mob.irongolem.hit", t.location, { pitch: 0.6, volume: 0.9 }); } catch (er) {}
   
  } else {
  }
  stun.set(t.id, x);
}

// ------------------------------------------------------------------ mob health bar (as Tryoo Ages' Neat): the name of a small invisible
// marker (uc:hp_label) kept over the creature you look at, its bar drawn with font glyphs (RP/font/glyph_F8.png)
const LABEL = "uc:hp_label", LABEL_DIST = 24, HEIGHT_ABOVE = 0.85, NAME_LIFT = 0.55;     // (v2.47.37) lifted: the bars sit under the name     // the bar block sits clear above the head (its lines are centred on the anchor)
const NOT_MOBS = /^(uc:hp_label|uc:rack_weapon|uc:rack_show|uc:stuck_weapon|uc:seat|uc:station_\w+|uc:craft_\w+|minecraft:(item|xp_orb|arrow|thrown_trident|ender_pearl|snowball|egg|painting|boat|chest_boat|minecart|\w+_minecart|leash_knot|tnt|falling_block|fireball|small_fireball|lightning_bolt|armor_stand|villager|villager_v2|shulker))$/;
const G = (c) => String.fromCharCode(0xf800 + c);
const CAP_L = G(0x00), CAP_R = G(0x01), SEG_FULL = G(0x02), SEG_HALF = G(0x03), SEG_EMPTY = G(0x04), SEGS = 10;
function hpGlyphs(hp, max) {
  const halves = max > 0 ? Math.max(0, Math.min(SEGS * 2, Math.ceil(hp / max * SEGS * 2 - 1e-9))) : 0;
  const full = Math.floor(halves / 2), half = halves % 2;
  return "§f" + CAP_L + SEG_FULL.repeat(full) + SEG_HALF.repeat(half) + SEG_EMPTY.repeat(SEGS - full - half) + CAP_R;
}
function stunGlyph(t, now) {
  const x = stun.get(t.id); if (!x) return "";
  if (x.until > now) return "§f" + G(Math.floor(now / 4) % 2 ? 0x1e : 0x1d);
  if (now - x.at > 100 || x.v <= 0) return "";
  return "§f" + G(0x10 + Math.max(1, Math.min(12, Math.round(x.v / 100 * 12))));
}
function prettyName(e) {
  if (e.typeId === "minecraft:player") return e.name;
  if (e.nameTag) return e.nameTag;
  return e.typeId.split(":")[1].split("_").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}
function labelText(e, now) {
  let h; try { h = e.getComponent("minecraft:health"); } catch (er) { return undefined; }
  if (!h) return undefined;
  const hp = Math.max(0, Math.ceil(h.currentValue)), max = Math.round(h.effectiveMax), pct = max > 0 ? Math.round(hp / max * 100) : 0;
  // (v2.47.45, Tryoo) as before - the name, the stun ring, the bar, the numbers - the bar one long letter (glyph_F9: no gaps)
  // (v2.47.49) the bar: 12 letters, each a piece of it (start / middle / end, 0-8 filled) - long and straight, no gaps (hpui.py)
  const ring = stunGlyph(e, now), tot = max > 0 ? Math.max(0, Math.min(96, Math.ceil(hp / max * 96 - 1e-9))) : 0;
  let bar = "";
  for (let i = 0; i < 12; i++) bar += String.fromCharCode(0xf900 + (i === 0 ? 0 : i === 11 ? 32 : 16) + Math.max(0, Math.min(8, tot - i * 8)));
  return `§f${prettyName(e)}${ring ? "\n" + ring : ""}\n§f${bar}\n§f${hp}/${max}`;
}
// the stun value for the bar: 0..1 filling, 2 = just filled (a white glow, about a second), 3 = stunned (stays a little white)
function stunBar(t, now) {
  const x = stun.get(t.id); if (!x) return 0;
  if (x.until > now) return now - (x.since || 0) < 20 ? 2 : 3;
  if (now - x.at > 100 || x.v <= 0) return 0;
  return Math.min(1, x.v / 100);
}
// (v2.47.42, Tryoo: "the old way, but a plain bar with no gaps, and not drawn every tick") the bars are part of the label itself - one piece
// of model each (hpui.py) whose fill is the label's own value (uc:hp, uc:st, uc:sg); a value is only sent when it changes
function setBars(l, t, now) {
  let h; try { h = t.getComponent("minecraft:health"); } catch (er) { return; }
  if (!h) return;
  const hp = Math.round(Math.max(0, h.currentValue) / Math.max(1, h.effectiveMax) * 60) / 60, sv = stunBar(t, now);
  const st = sv > 1 ? 1 : Math.round(sv * 40) / 40, sg = sv >= 3 ? 2 : sv >= 2 ? 1 : 0;
  for (const [k, v] of [["uc:hp", hp], ["uc:st", st], ["uc:sg", sg]]) {
    if (l.vals?.[k] === v) continue;
    try { l.label.setProperty(k, v); (l.vals ??= {})[k] = v; } catch (er) {}
  }
}
const barred = (e) => ok(e) && !NOT_MOBS.test(e.typeId) && !!e.getComponent("minecraft:health");
const labels = new Map();                               // player id -> { label, target, text }
function dropLabel(pid) { const l = labels.get(pid); labels.delete(pid); try { if (l?.label.isValid) l.label.remove(); } catch (e) {} }
function spotOver(t) {
  let top = t.location.y + 1.8; try { top = t.getHeadLocation().y + 0.25; } catch (e) {}
  return { x: t.location.x, y: top + HEIGHT_ABOVE - NAME_LIFT, z: t.location.z };
}
function labelTick(p, now) {
  let t; try { t = p.getEntitiesFromViewDirection({ maxDistance: LABEL_DIST }).map((h) => h.entity).find(barred); } catch (e) {}
  const have = labels.get(p.id);
  if (!t) { if (have) dropLabel(p.id); return; }
  const text = labelText(t, now); if (!text) return;
  const at = spotOver(t);
  if (have && have.label.isValid && have.label.dimension.id === t.dimension.id) {
    try { have.label.teleport(at); } catch (e) {}
    have.target = t;
    if (have.text !== text) { try { have.label.nameTag = text; } catch (e) {} have.text = text; }
    return;
  }
  if (have) dropLabel(p.id);
  try { const label = t.dimension.spawnEntity(LABEL, at); label.nameTag = text; labels.set(p.id, { label, target: t, text }); } catch (e) {}
}
function labelSweep() {                                  // labels left from a closed world: away
  const live = new Set([...labels.values()].map((l) => l.label.id));
  for (const p of world.getAllPlayers()) {
    try { for (const e of p.dimension.getEntities({ type: LABEL, location: p.location, maxDistance: 64 })) if (!live.has(e.id)) e.remove(); } catch (e) {}
  }
}
function stunHold(now) {                                 // stunned enemies stay exactly where they were
  const pinned = new Set([...execs.values()].map((r) => r.t?.id));
  for (const [id, x] of stun) {
    if (!x.pos) continue;
    const e = world.getEntity(id); if (!ok(e)) continue;
    if (x.until > now) {
      if (!pinned.has(id) && !x.free) {
        let grounded = true; try { grounded = e.isOnGround !== false; } catch (er) {}
        if (!grounded) { try { x.pos = { x: x.pos.x, y: e.location.y, z: x.pos.z }; } catch (er) {} continue; }      // (v2.47.27) stunned in the air: they fall first
        try { x.pos.y = Math.min(x.pos.y, e.location.y); e.teleport(x.pos, { rotation: x.rot, keepVelocity: false }); } catch (er) {}
      }
    }
    else if (!x.ended) { x.ended = true; try { e.triggerEvent("uc:stun_off"); } catch (er) {} unpose(e, "uc_stun"); }
  }
  for (const [id, x] of pstun) {                         // you, stunned: stuck on the spot (no walking, jumping or being pushed), you can still look around
    if (!x.pin || x.until <= now) { if (x.pin) x.pin = null; continue; }
    if (execs.has(id)) { x.pin = null; continue; }
    const p = world.getEntity(id); if (!ok(p)) { x.pin = null; continue; }
    let gr = true; try { gr = p.isOnGround !== false; } catch (er) {}
    if (!gr) { try { x.pin.y = p.location.y; } catch (er) {} continue; }        // (v2.47.27) stunned in the air: you fall first
    try { const y = Math.min(x.pin.y, p.location.y); x.pin.y = y; p.teleport({ x: x.pin.x, y, z: x.pin.z }, { keepVelocity: false }); } catch (er) {}   // can still fall, never rise
  }
}
// ------------------------------------------------------------------ your HP bar on the HUD (as Tryoo Ages): invisible colour codes in the
// title text, read by RP/ui (the title area itself is gone, so nothing ever shows as a title)
const SILENT = "§y§x§w", hpShown = new Map();
// (v2.47.62, Tryoo: "remove the stamina bar, I don't want that") no stamina any more: nothing you do costs any. A player who was spent when
// it went gets his sprint back.
function creativeOf(p) { try { const g = String(p.getGameMode()).toLowerCase(); return g === "creative" || g === "spectator"; } catch (e) { return false; } }
world.afterEvents.playerSpawn.subscribe((e) => { const sc = InputPermissionCategory.Sprint; if (sc !== undefined) try { e.player.inputPermissions.setPermissionCategory(sc, true); } catch (x) {} });
const noCross = new Set();                               // in a cinematic: no crosshair
const ARMOR = { knight: [3, 7, 6, 2], templar: [3, 7, 6, 2], shogun: [3, 8, 6, 3], leather: [1, 3, 2, 1], chainmail: [2, 5, 4, 1], iron: [2, 6, 5, 2], golden: [2, 5, 3, 1], diamond: [3, 8, 6, 3], netherite: [3, 8, 6, 3], copper: [2, 4, 3, 1] };
const PIECE = { helmet: 0, chestplate: 1, leggings: 2, boots: 3 };
const MK_ARMOR = {"lua_ma:lua_ma_glorious_knight_helmet": 5, "lua_ma:lua_ma_glorious_knight_chestplate": 10, "lua_ma:lua_ma_glorious_knight_leggings": 8, "lua_ma:lua_ma_glorious_knight_boots": 5, "lua_ma:lua_ma_ceremonial_chestplate": 10, "lua_ma:lua_ma_ceremonial_leggings": 8, "lua_ma:lua_ma_ceremonial_chestplate_white": 10, "lua_ma:lua_ma_ceremonial_helmet": 5, "lua_ma:lua_ma_ceremonial_boots": 5, "lua_ma:lua_ma_ceremonial_chestplate_black": 10, "lua_ma:lua_ma_sentinel_boots": 4, "lua_ma:lua_ma_sentinel_chestplate": 9, "lua_ma:lua_ma_sentinel_leggings": 7, "lua_ma:lua_ma_sentinel_helmet": 4, "lua_ma:lua_ma_nubian_archer_boots": 1, "lua_ma:lua_ma_nubian_archer_chestplate": 6, "lua_ma:lua_ma_nubian_archer_helmet": 2, "lua_ma:lua_ma_nubian_archer_leggings": 5, "lua_ma:lua_ma_knight_leggings": 8, "lua_ma:lua_ma_knight_chestplate_black": 10, "lua_ma:lua_ma_knight_chestplate": 10, "lua_ma:lua_ma_knight_helmet": 5, "lua_ma:lua_ma_knight_chestplate_white": 10, "lua_ma:lua_ma_knight_boots": 5, "lua_ma:lua_ma_xiv_chestplate": 8, "lua_ma:lua_ma_xiv_helmet": 3, "lua_ma:lua_ma_xiv_chestplate_white": 8, "lua_ma:lua_ma_xiv_boots": 3, "lua_ma:lua_ma_xiv_leggings": 6, "lua_ma:lua_ma_xiv_chestplate_black": 8, "lua_ma:lua_ma_lancer_boots": 5, "lua_ma:lua_ma_lancer_chestplate_white": 10, "lua_ma:lua_ma_lancer_chestplate_black": 10, "lua_ma:lua_ma_lancer_chestplate": 10, "lua_ma:lua_ma_lancer_helmet": 5, "lua_ma:lua_ma_lancer_leggings": 8, "lua_ma:lua_ma_crusader_chestplate": 8, "lua_ma:lua_ma_crusader_boots": 3, "lua_ma:lua_ma_crusader_helmet": 3, "lua_ma:lua_ma_crusader_leggings": 6, "lua_ma:lua_ma_samurai_chestplate": 9, "lua_ma:lua_ma_samurai_helmet": 4, "lua_ma:lua_ma_samurai_leggings": 7, "lua_ma:lua_ma_samurai_boots": 4, "lua_ma:lua_ma_white_samurai_helmet": 4, "lua_ma:lua_ma_white_samurai_chestplate": 9, "lua_ma:lua_ma_white_samurai_boots": 4, "lua_ma:lua_ma_white_samurai_leggings": 7, "lua_ma:lua_ma_black_samurai_chestplate": 9, "lua_ma:lua_ma_black_samurai_boots": 4, "lua_ma:lua_ma_black_samurai_helmet": 4, "lua_ma:lua_ma_black_samurai_leggings": 7, "lua_ma:lua_ma_gilded_samurai_leggings": 7, "lua_ma:lua_ma_gilded_samurai_helmet": 4, "lua_ma:lua_ma_gilded_samurai_chestplate": 9, "lua_ma:lua_ma_gilded_samurai_boots": 4, "lua_ma:lua_ma_blue_samurai_boots": 4, "lua_ma:lua_ma_blue_samurai_chestplate": 9, "lua_ma:lua_ma_blue_samurai_leggings": 7, "lua_ma:lua_ma_blue_samurai_helmet": 4, "lua_ma:lua_ma_copper_warrior_chestplate": 7, "lua_ma:lua_ma_copper_warrior_leggings": 5, "lua_ma:lua_ma_copper_warrior_helmet": 3, "lua_ma:lua_ma_copper_warrior_boots": 3, "lua_ma:lua_ma_ainu_hunter_chestplate": 4, "lua_ma:lua_ma_ainu_hunter_helmet": 1, "lua_ma:lua_ma_ainu_hunter_boots": 1, "lua_ma:lua_ma_ainu_hunter_leggings": 3, "lua_ma:lua_ma_iron_man_boots": 4, "lua_ma:lua_ma_iron_man_leggings": 7, "lua_ma:lua_ma_iron_man_chestplate": 9, "lua_ma:lua_ma_iron_man_helmet": 4, "lua_ma:lua_ma_iron_man_chestplate_black": 9, "lua_ma:lua_ma_iron_man_chestplate_white": 9, "lua_ma:lua_ma_shogun_helmet": 5, "lua_ma:lua_ma_shogun_boots": 5, "lua_ma:lua_ma_shogun_chestplate": 10, "lua_ma:lua_ma_shogun_leggings": 8, "lua_ma:lua_ma_assassin_boots": 2, "lua_ma:lua_ma_assassin_helmet": 2, "lua_ma:lua_ma_assassin_chestplate": 5, "lua_ma:lua_ma_assassin_leggings": 4, "lua_ma:lua_ma_viking_raider_helmet": 3, "lua_ma:lua_ma_viking_raider_chestplate": 7, "lua_ma:lua_ma_viking_raider_leggings": 5, "lua_ma:lua_ma_viking_raider_boots": 3, "lua_ma:lua_ma_viking_leggings": 2, "lua_ma:lua_ma_viking_helmet": 2, "lua_ma:lua_ma_viking_chestplate": 5, "lua_ma:lua_ma_viking_boots": 2, "lua_ma:lua_ma_mongol_horseman_chestplate_black": 8, "lua_ma:lua_ma_mongol_horseman_chestplate_white": 8, "lua_ma:lua_ma_mongol_horseman_boots": 3, "lua_ma:lua_ma_mongol_horseman_chestplate": 8, "lua_ma:lua_ma_mongol_horseman_leggings": 6, "lua_ma:lua_ma_mongol_horseman_helmet": 3, "lua_ma:lua_ma_tibetan_chestplate": 7, "lua_ma:lua_ma_tibetan_boots": 2, "lua_ma:lua_ma_tibetan_leggings": 5, "lua_ma:lua_ma_tibetan_helmet": 3, "lua_ma:lua_ma_crusader_2_helmet": 3, "lua_ma:lua_ma_crusader_2_boots": 3, "lua_ma:lua_ma_crusader_2_leggings": 6, "lua_ma:lua_ma_crusader_2_chestplate_white": 8, "lua_ma:lua_ma_crusader_2_chestplate_black": 8, "lua_ma:lua_ma_crusader_2_chestplate": 8, "lua_ma:lua_ma_sassanid_cavalry_chestplate_black": 8, "lua_ma:lua_ma_sassanid_cavalry_boots": 3, "lua_ma:lua_ma_sassanid_cavalry_helmet": 3, "lua_ma:lua_ma_sassanid_cavalry_chestplate_white": 8, "lua_ma:lua_ma_sassanid_cavalry_chestplate": 8, "lua_ma:lua_ma_sassanid_cavalry_leggings": 7, "lua_ma:lua_ma_chivalry_boots": 3, "lua_ma:lua_ma_chivalry_chestplate": 8, "lua_ma:lua_ma_chivalry_helmet": 3, "lua_ma:lua_ma_chivalry_leggings": 6, "lua_ma:lua_ma_15_century_chestplate": 8, "lua_ma:lua_ma_15_century_chestplate_white": 8, "lua_ma:lua_ma_15_century_helmet": 3, "lua_ma:lua_ma_15_century_chestplate_black": 8, "lua_ma:lua_ma_15_century_leggings": 6, "lua_ma:lua_ma_15_century_boots": 3, "lua_ma:lua_ma_yamato_boots": 3, "lua_ma:lua_ma_yamato_chestplate": 9, "lua_ma:lua_ma_yamato_leggings": 7, "lua_ma:lua_ma_yamato_helmet": 3, "lua_ma:lua_ma_padded_chainmail_chestplate_black": 6, "lua_ma:lua_ma_padded_chainmail_leggings": 5, "lua_ma:lua_ma_padded_chainmail_chestplate": 6, "lua_ma:lua_ma_padded_chainmail_boots": 2, "lua_ma:lua_ma_padded_chainmail_helmet": 2, "lua_ma:lua_ma_padded_chainmail_chestplate_white": 6, "lua_ma:lua_ma_spartan_chestplate": 9, "lua_ma:lua_ma_spartan_leggings": 4, "lua_ma:lua_ma_spartan_helmet": 4, "lua_ma:lua_ma_spartan_boots": 4, "lua_ma:lua_ma_conquistador_chestplate": 8, "lua_ma:lua_ma_conquistador_leggings": 6, "lua_ma:lua_ma_conquistador_boots": 3, "lua_ma:lua_ma_conquistador_helmet": 3, "lua_ma:lua_ma_templar_knight_chestplate_black": 8, "lua_ma:lua_ma_templar_knight_helmet": 4, "lua_ma:lua_ma_templar_knight_leggings": 6, "lua_ma:lua_ma_templar_knight_chestplate_white": 8, "lua_ma:lua_ma_templar_knight_boots": 4, "lua_ma:lua_ma_templar_knight_chestplate": 8, "lua_ma:lua_ma_scratch_chestplate": 10, "lua_ma:lua_ma_scratch_leggings": 8, "lua_ma:lua_ma_scratch_chestplate_black": 10, "lua_ma:lua_ma_scratch_boots": 5, "lua_ma:lua_ma_scratch_helmet": 5, "lua_ma:lua_ma_scratch_chestplate_white": 10, "lua_ma:lua_ma_duck_chestplate": 10, "lua_ma:lua_ma_duck_helmet": 5, "lua_ma:lua_ma_duck_chestplate_white": 10, "lua_ma:lua_ma_duck_leggings": 8, "lua_ma:lua_ma_duck_boots": 5, "lua_ma:lua_ma_duck_chestplate_black": 10, "lua_ma:lua_ma_king_boots": 5, "lua_ma:lua_ma_king_helmet": 5, "lua_ma:lua_ma_king_leggings": 8, "lua_ma:lua_ma_king_chestplate": 10, "lua_ma:lua_ma_roman_legionary_chestplate": 8, "lua_ma:lua_ma_roman_legionary_helmet": 4, "lua_ma:lua_ma_roman_legionary_leggings": 4, "lua_ma:lua_ma_roman_legionary_chestplate_white": 8, "lua_ma:lua_ma_roman_legionary_boots": 1, "lua_ma:lua_ma_roman_legionary_chestplate_black": 8, "lua_ma:lua_ma_white_royal_boots": 5, "lua_ma:lua_ma_white_royal_helmet": 5, "lua_ma:lua_ma_white_royal_leggings": 8, "lua_ma:lua_ma_white_royal_chestplate": 10, "lua_ma:lua_ma_tall_dacian_boots": 2, "lua_ma:lua_ma_tall_dacian_leggings": 5, "lua_ma:lua_ma_tall_dacian_chestplate": 6, "lua_ma:lua_ma_tall_dacian_helmet": 3, "lua_ma:lua_ma_pawn_chestplate_black": 6, "lua_ma:lua_ma_pawn_helmet": 2, "lua_ma:lua_ma_pawn_chestplate": 6, "lua_ma:lua_ma_pawn_leggings": 5, "lua_ma:lua_ma_pawn_chestplate_white": 6, "lua_ma:lua_ma_pawn_boots": 2, "lua_ma:lua_ma_royalty_boots": 3, "lua_ma:lua_ma_royalty_leggings": 6, "lua_ma:lua_ma_royalty_chestplate_white": 8, "lua_ma:lua_ma_royalty_chestplate": 8, "lua_ma:lua_ma_royalty_chestplate_black": 8, "lua_ma:lua_ma_royalty_helmet": 3, "lua_ma:lua_ma_gothic_helmet": 5, "lua_ma:lua_ma_gothic_chestplate_black": 10, "lua_ma:lua_ma_gothic_leggings": 8, "lua_ma:lua_ma_gothic_chestplate": 10, "lua_ma:lua_ma_gothic_chestplate_white": 10, "lua_ma:lua_ma_gothic_boots": 5, "lua_ma:lua_ma_emperor_helmet": 2, "lua_ma:lua_ma_emperor_chestplate": 9, "lua_ma:lua_ma_emperor_boots": 4, "lua_ma:lua_ma_emperor_leggings": 7, "lua_ma:lua_ma_creed_helmet": 5, "lua_ma:lua_ma_creed_chestplate_white": 10, "lua_ma:lua_ma_creed_boots": 5, "lua_ma:lua_ma_creed_leggings": 8, "lua_ma:lua_ma_creed_chestplate_black": 10, "lua_ma:lua_ma_creed_chestplate": 10, "lua_ma:lua_ma_srvijaya_helmet": 3, "lua_ma:lua_ma_srvijaya_chestplate_black": 8, "lua_ma:lua_ma_srvijaya_chestplate": 8, "lua_ma:lua_ma_srvijaya_chestplate_white": 8, "lua_ma:lua_ma_srvijaya_boots": 2, "lua_ma:lua_ma_srvijaya_leggings": 3, "lua_ma:lua_ma_dark_royal_helmet": 5, "lua_ma:lua_ma_dark_royal_chestplate": 10, "lua_ma:lua_ma_dark_royal_boots": 5, "lua_ma:lua_ma_dark_royal_leggings": 8, "lua_ma:lua_ma_clan_leggings": 6, "lua_ma:lua_ma_clan_chestplate": 8, "lua_ma:lua_ma_clan_helmet": 3, "lua_ma:lua_ma_clan_boots": 3};
function armorPoints(p) {
  let sum = 0, eq; try { eq = p.getComponent("minecraft:equippable"); } catch (e) { return 0; }
  for (const slot of [EquipmentSlot.Head, EquipmentSlot.Chest, EquipmentSlot.Legs, EquipmentSlot.Feet]) {
    let id; try { id = eq.getEquipment(slot)?.typeId; } catch (e) {}
    if (!id) continue;
    if (id === "minecraft:turtle_helmet") { sum += 2; continue; }
    if (MK_ARMOR[id]) { sum += MK_ARMOR[id]; continue; }              // Medieval Knights armour
    const m = /^(?:minecraft|uc):([a-z]+)_(helmet|chestplate|leggings|boots)$/.exec(id);
    if (m && ARMOR[m[1]]) sum += ARMOR[m[1]][PIECE[m[2]]];
  }
  return Math.min(20, sum);
}
// shoulder camera: the HUD draws Minecraft's crosshair at one fixed spot (hpui.py); first person: Minecraft's own crosshair
function crossTok(p) { return camMode(p) === 2 && !noCross.has(p.id) ? "§c§h" : ""; }
function hpHud(p) {
  let c; try { c = p.getComponent("minecraft:health"); } catch (e) { return; }
  if (!c) return;
  const cur = Math.max(0, c.currentValue), max = c.effectiveMax, lv = Math.max(0, Math.min(40, Math.ceil(cur / max * 40 - 1e-9)));
  const ar = armorPoints(p);
  const m_ = msgs.get(p.id); let msg = "";
  if (m_) { if (system.currentTick < m_.until) msg = m_.t + "§r"; else msgs.delete(p.id); }
  // (v2.47.74, Tryoo: "show the other entities' dialogue right above the XP text, not on the screen") the talk you overhear goes to the
  // action bar (Minecraft's line just above the XP bar), sent again before it fades while the line lasts
  const ch_ = chats.get(p.id);
  if (ch_) {
    if (system.currentTick < ch_.until) {
      const la = abShown.get(p.id);
      if (!la || la.t !== ch_.t || system.currentTick - la.at > 40) { try { p.onScreenDisplay.setActionBar(ch_.t); } catch (e) {} abShown.set(p.id, { t: ch_.t, at: system.currentTick }); }
    } else chats.delete(p.id);
  }
  const text = msg + SILENT + "§p§" + Math.floor(lv / 10) + "§" + (lv % 10) + (ar > 0 ? "§v§" + Math.floor(ar / 10) + "§" + (ar % 10) : "")
    + crossTok(p);                            // custom camera on: the HUD draws Minecraft's own crosshair (the game hides it for any custom camera)
  const sub = Math.ceil(cur) + "/" + Math.round(max), key = text + "|" + sub, last = hpShown.get(p.id);
  if (last && last.k === key && system.currentTick - last.t < 100) return;
  hpShown.set(p.id, { k: key, t: system.currentTick });
  try { p.onScreenDisplay.setTitle(text, { fadeInDuration: 0, stayDuration: 1, fadeOutDuration: 0, subtitle: sub }); } catch (e) {}
}
// player health: 40 (v2.47.99, Tryoo: "make the player's default HP 40"; it was 80)
function hp80(p, fill) {
  try {
    const ef = p.getEffect("health_boost");
    if (ef && ef.amplifier !== 4) { p.removeEffect("health_boost"); }
    if (!ef || ef.amplifier !== 4) { p.addEffect("health_boost", 20000000, { amplifier: 4, showParticles: false }); fill = true; }
  } catch (e) {}
  if (fill) system.runTimeout(() => { try { p.getComponent("minecraft:health").resetToMaxValue(); } catch (e) {} }, 2);
}

// ------------------------------------------------------------------ weapon arts (right-click), driven by the move's hit list
function line(p, len, width) {
  let o, d; try { o = p.location; d = p.getViewDirection(); } catch (e) { return []; }
  const h = Math.hypot(d.x, d.z) || 1, fx = d.x / h, fz = d.z / h;
  return living(p, { x: o.x + fx * len / 2, y: o.y + 1, z: o.z + fz * len / 2 }, len / 2 + width).filter((t) => {
    const rx = t.location.x - o.x, rz = t.location.z - o.z, al = rx * fx + rz * fz;
    return al > -0.3 && al < len && Math.abs(rx * fz - rz * fx) < width;
  });
}
function rend(p, s, seq, dmg, kb, lift) {                // ground splits in a line forward
  const d = facing(p), b = { x: p.location.x, y: p.location.y, z: p.location.z }, hit = new Set();
  cmd(p, "camerashake add @s 0.55 0.45 positional");
  for (let k = 0; k < 7; k++) later(p, s, seq, 1 + k, () => {
    const c = { x: b.x + d.x * (1.6 + k), y: b.y + 0.3, z: b.z + d.z * (1.6 + k) };
    for (const t of living(p, c, k === 0 ? 2.6 : 1.8)) { if (hit.has(t.id)) continue; hit.add(t.id); strike(p, t, k === 0 ? dmg : Math.round(dmg * 0.65), kb, lift); addStun(p, held.get(p.id) || WEAPONS["uc:longsword"], t, 1.5); }
  });
}
function runHits(p, w, s, seq, hits) {
  for (const [tk, kind, dmg, kb, lift, fid, f1, f2] of hits) later(p, s, seq, tk, () => {
    if (playerStunned(p)) return;                        // (v2.47.27) stunned: nothing you swing lands
    if (kind === "push") { try { const v = p.getViewDirection(); p.applyKnockback({ x: v.x * kb, z: v.z * kb }, lift); } catch (e) {} return; }   // JJKA ds:knockback
    if (kind === "pfx" || kind === "tfx") {                // JJKA particles its commands fire: at you (forward, up) / on enemies around a point
      let v; try { v = p.getViewDirection(); } catch (e) { return; }
      const h = Math.hypot(v.x, v.z) || 1, o = p.location;
      if (kind === "pfx") { particle(p.dimension, fid, { x: o.x + v.x / h * f1, y: o.y + f2, z: o.z + v.z / h * f1 }); return; }
      for (const e of living(p, { x: o.x + v.x / h * f1, y: o.y + 1, z: o.z + v.z / h * f1 }, f2)) particle(p.dimension, fid, { x: e.location.x, y: e.location.y + 1, z: e.location.z });
      return;
    }
    if (kind === "dash") { const d = facing(p); try { p.applyKnockback({ x: d.x * kb, z: d.z * kb }, lift); } catch (e) {} sound(p, "item.trident.riptide_1", 1.5, 0.5); return; }
    if (kind === "rend") { rend(p, s, seq, dmg, kb, lift); return; }
    let zc = null; if (kind === "zone") { try { const v = p.getViewDirection(), h = Math.hypot(v.x, v.z) || 1; zc = { x: p.location.x + v.x / h * 2.2, y: p.location.y + 1, z: p.location.z + v.z / h * 2.2 }; } catch (e) { return; } }
    const ts = kind === "zone" ? living(p, zc, 2.4) : kind === "line" ? line(p, 7, 1.3) : kind === "ring" || kind === "ring5" ? living(p, { x: p.location.x, y: p.location.y + 1, z: p.location.z }, kind === "ring5" ? 5 : 4.2) : cone(p, w.reach + 0.3, 0.3);
    if (kind === "ring") fieryRing(p.dimension, p.location, 0.8);      // slam: Fiery Combat's shockwave and dust (v2.47.33, Tryoo: none round the katana's Intersection)
    for (const t of ts) { strike(p, t, dmg, kb, lift); addStun(p, w, t, 1.5); }
    sound(p, ts.length ? "game.player.attack.strong" : "game.player.attack.nodamage", PITCH[w.key] * 0.9);
    if (ts.length && kind === "line") cmd(p, "camerashake add @s 0.3 0.2 positional");
  });
}
// Crescent Arc (katana, crouch + right-click when nothing to finish): a full spinning cut around you.
function crescent(p, w, s, seq) {
  const hit = new Set();
  later(p, s, seq, 5, () => { const d = facing(p); try { p.applyKnockback({ x: d.x * 0.9, z: d.z * 0.9 }, 0.05); } catch (e) {} sound(p, "item.trident.riptide_1", 1.6, 0.6); });
  for (let i = 6; i <= 16; i++) later(p, s, seq, i, () => {
    if (i % 3 === 0) sound(p, "game.player.attack.nodamage", 1.4);
    for (const t of living(p, { x: p.location.x, y: p.location.y + 1, z: p.location.z }, 3.8)) {
      if (hit.has(t.id)) continue; hit.add(t.id); strike(p, t, 11, 0.6, 0.15); addStun(p, w, t, 1.5); sound(p, "game.player.attack.strong", 1.3);
    }
  });
}

// ------------------------------------------------------------------ crouch + right-click on a stunned enemy: the finisher
function lock(p, on) {
  for (const c of [InputPermissionCategory.Movement, InputPermissionCategory.Camera]) { try { p.inputPermissions.setPermissionCategory(c, !on); } catch (e) {} }
  if (!on) freeMove(p);
}
function finishing(id) { for (const r of execs.values()) if (r.t?.id === id) return true; return false; }
function endExec(p) {
  const r = execs.get(p.id); if (!r) return;
  execs.delete(p.id); lock(p, false);
  if (ok(r.t)) {                                         // (v2.47.27) they lived through it: they get up, and the stun is over
    unpose(r.t, "uc_fin");
    const x = stun.get(r.t.id); if (x) x.until = system.currentTick;
  }
  // (v2.47.41, Tryoo: "remove the cinematic view when the finisher's animation ends") your own camera back at once
  noCross.delete(p.id); try { cmd(p, "camera @s clear"); } catch (e) {} applyCam(p);
}
function target(p) {                                     // (v2.47.27, Tryoo) the nearest STUNNED enemy in front
  let fin = null, bf = 99;
  for (const t of cone(p, 4.5, 0.4)) {
    if (!stunned(t) || finishing(t.id)) continue;
    let hpv = 0; try { hpv = t.getComponent("minecraft:health").currentValue; } catch (e) { continue; }
    const dd = Math.hypot(t.location.x - p.location.x, t.location.z - p.location.z);
    if (hpv > 0 && dd < bf) { bf = dd; fin = t; }
  }
  return fin;
}
// (v2.47.27, Tryoo) every weapon's own finisher (fin_rig.py -> finishers.py): its blows, where it takes you round them, its camera, its sounds
const FINDATA = {"katana": {"name": "Iai Requiem", "len": 144, "dist": 1.5, "hits": [[25, 6, "thrust"], [57, 6, "cut"], [87, -1, "cut"]], "path": [[39, 180, 1.35, 9], [69, -90, 1.3, 9]], "cams": [[0, "ots"], [20, "push"], [38, "crane"], [51, "low_behind"], [68, "profile"], [81, "face_p"], [88, "push"], [102, "wide"]], "snd": [[16, "armor.equip_iron", 1.5], [38, "uc.whoosh.great", 1.3], [69, "uc.whoosh.great", 1.4], [126, "armor.equip_iron", 0.8]]}, "nodachi": {"name": "Heaven's Fall", "len": 120, "dist": 2.0, "hits": [[31, 6, "cut"], [66, -1, "cut"]], "path": [], "cams": [[0, "ots"], [24, "profile"], [40, "wide"], [53, "low"], [64, "push"], [78, "crane"]], "snd": [[51, "uc.whoosh.great", 0.8]]}, "longsword": {"name": "Iron Verdict", "len": 120, "dist": 1.6, "hits": [[26, 4, "blunt"], [44, 6, "thrust"], [81, -1, "cut"]], "path": [], "cams": [[0, "ots"], [22, "face_p"], [39, "profile"], [57, "low"], [72, "crane"], [82, "push"], [94, "wide"]], "snd": []}, "arming_sword": {"name": "Knight's Judgement", "len": 117, "dist": 1.4, "hits": [[22, 0, "shove"], [40, 6, "thrust"], [75, -1, "stab"]], "path": [[27, 75, 1.3, 9], [54, 0, 1.15, 10]], "cams": [[0, "ots"], [21, "profile"], [30, "crane"], [42, "push"], [56, "wide"], [69, "low"], [76, "face_p"], [93, "wide"]], "snd": [[27, "uc.whoosh.sword", 1.2], [54, "uc.whoosh.sword", 1.2]]}, "machete": {"name": "Butcher's Path", "len": 102, "dist": 1.3, "hits": [[20, 6, "cut"], [29, 6, "cut"], [38, 6, "cut"], [56, -1, "cut"]], "path": [], "cams": [[0, "profile"], [27, "push"], [40, "low"], [51, "crane"], [59, "push"], [72, "wide"]], "snd": []}, "hatchet": {"name": "Woodsman's Due", "len": 105, "dist": 1.35, "hits": [[26, 6, "cut"], [64, -1, "cut"]], "path": [[42, 90, 1.2, 10]], "cams": [[0, "ots"], [21, "low"], [36, "crane"], [54, "profile"], [64, "push"], [78, "wide"]], "snd": [[42, "uc.whoosh.great", 1.2]]}, "fang": {"name": "Twin Fang Requiem", "len": 108, "dist": 1.2, "hits": [[22, 6, "cut"], [37, 6, "cut"], [52, 6, "cut"], [70, -1, "stab"]], "path": [[25, 120, 1.2, 9], [40, 240, 1.2, 9], [56, 360, 1.15, 9]], "cams": [[0, "profile"], [24, "crane"], [39, "wide"], [54, "profile_l"], [63, "low"], [72, "push"], [87, "wide"]], "snd": [[25, "uc.whoosh.dagger", 1.3], [40, "uc.whoosh.dagger", 1.3], [56, "uc.whoosh.dagger", 1.2]]}, "kunai": {"name": "Shadow's End", "len": 90, "dist": 1.1, "hits": [[31, 6, "thrust"], [44, -1, "cut"]], "path": [[16, 180, 0.95, 6]], "cams": [[0, "ots"], [16, "wide"], [26, "face_p"], [40, "push"], [51, "low"], [63, "wide"]], "snd": [[16, "uc.whoosh.dagger", 1.6]]}, "rondel": {"name": "Mercy's Edge", "len": 99, "dist": 1.1, "hits": [[26, 0, "shove"], [45, 6, "stab"], [61, -1, "stab"]], "path": [], "cams": [[0, "ots"], [24, "profile"], [38, "low"], [46, "push"], [56, "face_p"], [63, "push"], [78, "wide"]], "snd": []}, "tanto": {"name": "Last Breath", "len": 90, "dist": 1.0, "hits": [[20, 6, "thrust"], [26, 6, "thrust"], [45, -1, "stab"]], "path": [[30, -90, 0.9, 9]], "cams": [[0, "push"], [28, "crane"], [40, "profile"], [46, "push"], [60, "wide"]], "snd": [[30, "uc.whoosh.dagger", 1.4]]}, "naginata": {"name": "Falling Petals", "len": 114, "dist": 2.2, "hits": [[28, 6, "cut"], [50, 6, "cut"], [74, -1, "cut"]], "path": [], "cams": [[0, "ots"], [22, "low"], [34, "wide"], [48, "profile"], [64, "crane"], [74, "push"], [87, "wide"]], "snd": []}, "yari": {"name": "Piercing Moon", "len": 114, "dist": 2.2, "hits": [[26, 6, "thrust"], [56, 6, "blunt"], [81, -1, "stab"]], "path": [], "cams": [[0, "ots"], [24, "profile"], [39, "low"], [54, "wide"], [72, "crane"], [82, "push"], [96, "wide"]], "snd": []}, "lance": {"name": "Lance of Ruin", "len": 111, "dist": 2.2, "hits": [[40, 6, "thrust"], [74, -1, "stab"]], "path": [[14, 0, 3.8, 10], [30, 0, 2.0, 9]], "cams": [[0, "wide"], [26, "low"], [40, "push"], [54, "profile"], [68, "crane"], [75, "push"], [90, "wide"]], "snd": [[30, "uc.whoosh.great", 0.9]]}};
const FIN_EASE = (x) => 0.5 - Math.cos(Math.PI * Math.min(1, Math.max(0, x))) / 2;
function finPos(r, tick) {                                 // where you are at this tick: moved round them on a circle, always facing them
  let ang = 0, dist = r.f.dist;
  for (const [t0, a, d, dur] of r.f.path || []) {
    if (tick >= t0 + dur) { ang = a; dist = d; continue; }
    if (tick > t0) { const k = FIN_EASE((tick - t0) / dur); ang += (a - ang) * k; dist += (d - dist) * k; }
    break;
  }
  const rad = ang * Math.PI / 180, c = Math.cos(rad), sn = Math.sin(rad);
  const dir = { x: r.d.x * c - r.d.z * sn, z: r.d.x * sn + r.d.z * c };
  return { x: r.spot.x - dir.x * dist, y: r.base.y, z: r.spot.z - dir.z * dist, ry: Math.atan2(-dir.x, dir.z) * 180 / Math.PI };
}
function finCam(p, r, shot, ease, tick) {
  const P = finPos(r, tick), V = r.spot, y = r.base.y;
  let ux = V.x - P.x, uz = V.z - P.z; const n = Math.hypot(ux, uz) || 1; ux /= n; uz /= n;
  const rx = -uz, rz = ux, mx = (P.x + V.x) / 2, mz = (P.z + V.z) / 2;
  const at = (x, h, z) => ({ x, y: y + h, z });
  const M = (f, s_, h) => at(mx + ux * f + rx * s_, h, mz + uz * f + rz * s_);
  let pos, look = at(mx, 1.15, mz);
  if (shot === "ots") { pos = at(P.x - ux * 2.0 + rx * 0.9, 1.8, P.z - uz * 2.0 + rz * 0.9); look = at(V.x, 1.3, V.z); }
  else if (shot === "push") pos = M(-0.2, 1.25, 1.45);
  else if (shot === "profile") pos = M(0, 2.6, 1.35);
  else if (shot === "profile_l") pos = M(0, -2.6, 1.35);
  else if (shot === "crane") { pos = M(-1.2, 2.0, 3.8); look = at(mx, 0.6, mz); }
  else if (shot === "low") { pos = M(0.2, 1.7, 0.35); look = at(mx, 1.2, mz); }
  else if (shot === "low_behind") { pos = M(-0.4, 1.5, 0.3); look = at(V.x, 0.6, V.z); }
  else if (shot === "face_p") { pos = at(V.x + ux * 1.7 + rx * 0.5, 1.75, V.z + uz * 1.7 + rz * 0.5); look = at(P.x, 1.55, P.z); }
  else { pos = M(-1.8, 3.4, 2.2); look = at(V.x, 0.8, V.z); }             // wide
  const f = (v) => v.toFixed(2);
  fpHead(p, false); noCross.add(p.id);
  cmd(p, `camera @s set minecraft:free ease ${ease.toFixed(2)} in_out_sine pos ${f(pos.x)} ${f(pos.y)} ${f(pos.z)} facing ${f(look.x)} ${f(look.y)} ${f(look.z)}`);
}
function finHit(p, r, dmg, kind, pitch) {                 // (v2.47.27, Tryoo) every blow a little damage; the last one a little more
  if (!ok(r.t)) return;
  if (kind === "shove") { sound(p, "game.player.attack.strong", 0.6, 0.8); return; }
  sound(p, kind === "blunt" ? "mob.irongolem.hit" : "game.player.attack.strong", kind === "blunt" ? 0.8 : pitch, kind === "blunt" ? 0.7 : 1);
  const last = dmg < 0, hurt = last ? r.dmgLast : r.dmgHit;
  if (dmg !== 0) strike(p, r.t, hurt, 0, 0, true);
  cmd(p, last ? "camerashake add @s 0.3 0.25 positional" : "camerashake add @s 0.12 0.12 positional");
}
function finRun(p, s, seq, r, F, pitch) {
  const cams = F.cams || [];
  cams.forEach(([tk, shot], i) => {
    const nx = i + 1 < cams.length ? cams[i + 1][0] : F.len, ease = i === 0 ? Math.max(1.0, Math.min(1.6, (nx - tk) / 20)) : Math.min(1.6, Math.max(0.4, (nx - tk) / 20));
    const go = () => finCam(p, r, shot, ease, tk + Math.round(ease * 20));
    if (tk <= 0) go(); else later(p, s, seq, tk, go);
  });
  for (const [tk, dmg, kind] of F.hits) later(p, s, seq, tk, () => finHit(p, r, dmg, kind, pitch));
  for (const [tk, id, pt] of F.snd || []) later(p, s, seq, tk, () => sound(p, id, pt, 0.9));
  sound(p, "mob.warden.heartbeat", 0.8, 1.0);
}
function finStart(p, best, F, now) {
  const d = facing(p), loc = p.location, D = F.dist || 1.6;
  const r = { p, t: best, d, mode: "fin", kind: "own", ry: p.getRotation().y, t0: now, f: F, base: { x: loc.x, y: loc.y, z: loc.z },
              spot: { x: loc.x + d.x * D, y: loc.y, z: loc.z + d.z * D } };
  execs.set(p.id, r); lock(p, true);
  const x = stun.get(best.id); if (x) x.until = Math.max(x.until, now + F.len + 2);     // held stunned for the whole finisher
  r.dmgHit = 3; r.dmgLast = 5;
  return r;
}
function execute(p, w, s, now, best) {
  const F = FINDATA[w.key] || w.finisher, seq = ++s.seq;
  s.busy = now + F.len; s.chainAt = s.busy; s.step = 0; s.queued = false; s.last = now;
  const r = finStart(p, best, F, now);
  const base = (w.m1 && w.m1[0] && w.m1[0].dmg) || 6; r.dmgHit = Math.max(2, Math.round(base * 0.35)); r.dmgLast = Math.max(4, Math.round(base * 0.7));
  try { best.playAnimation(`animation.uc.victim.fin.${w.key}`, { blendOutTime: 0.5, controller: "uc_fin" }); } catch (e) {}     // mobs can only be animated from script
  setVar(p, s, w.xid);
  finRun(p, s, seq, r, F, PITCH[w.key] || 1);
  later(p, s, seq, F.len, () => { endExec(p); setDrawn(p, s, true); });
}

// (v2.47.75, Tryoo: "when I use the axe I hear the axe attack sound") an axe used on a block (stripping a log, scraping copper) is
// Minecraft's own use - no swing and no swing sound; only when nothing solid is closer than the one you are fighting
function useOnBlock(p) {
  try {
    const bh = p.getBlockFromViewDirection({ maxDistance: 4.5, includeLiquidBlocks: false, includePassableBlocks: false }); if (!bh?.block) return false;
    const h = p.getHeadLocation(), l = bh.block.location, bd = Math.hypot(l.x + 0.5 - h.x, l.y + 0.5 - h.y, l.z + 0.5 - h.z);
    const eh = p.getEntitiesFromViewDirection({ maxDistance: 5.5 })[0];
    if (eh && eh.distance < bd) return false;
    const id = bh.block.typeId;                             // what an axe works on (strip, scrape, unwax) - or no one to fight in front
    return (/(_log|_wood|_stem|_hyphae|bamboo_block|copper)/.test(id) && !id.includes("stripped_")) || !cone(p, 4.5, 0.4).length;
  } catch (e) { return false; }
}
function onUse(p) {
  if (!ok(p)) return;
  const w = held.get(p.id);
  let sn0 = false; try { sn0 = p.isSneaking === true; } catch (e) {}
  if (!w) { if (!sn0 && lightSetOf(p, mainId(p)) === "axe" && !useOnBlock(p)) lightAttack(p, true); return; }     // (v2.47.66) an axe: use = its combo
  if (w.key === "hatchet" && !sn0 && useOnBlock(p)) return;
  if (w.key === "hatchet" && !sn0) { const s0 = S(p); if (system.currentTick < (s0.busy || 0) || s0.lastUse === system.currentTick) return; s0.lastUse = system.currentTick; onAttack(p, true); return; }
  const now = system.currentTick, s = S(p);
  if (now - s.lastUse < 4) return; s.lastUse = now;
  if (execs.has(p.id) || now < s.busy || playerStunned(p)) return;
  s.last = now;
  let sneaking = false; try { sneaking = p.isSneaking === true; } catch (e) {}
  if (s.dash) return;
  if (sneaking) {
    s.parry = null; s.parriedUntil = 0;
    const t = target(p);
    if (t) { if (!knowsSkill(p, w, "exec")) { masteryNeed(p); return; } execute(p, w, s, now, t); return; }
    if (!w.special2) { return; }
    if (!knowsSkill(p, w, "art")) { masteryNeed(p); return; }
    if (now < (s.sp2Cd || 0)) { cdChat(p, w.special2.name, s.sp2Cd - now); return; }
    s.sp2Cd = now + w.special2.cd; s.busy = now + w.special2.len; s.chainAt = s.busy; s.step = 0; s.queued = false;
    const seq = ++s.seq; setVar(p, s, w.sp2id);
    if (w.special2.hold) { try { p.inputPermissions.setPermissionCategory(InputPermissionCategory.Movement, false); } catch (e) {} s.holdUntil = now + w.special2.len; }   // stand still
    later(p, s, seq, w.special2.len, () => setDrawn(p, s, true));
    runHits(p, w, s, seq, w.special2.hits); return;
  }
  // (v2.47.4, Tryoo) right-click on its own: nothing - the weapons' right-click specials are gone (crouch + right-click stays)
}

// ------------------------------------------------------------------ Immersive Combat parry: crouch with the weapon out
// 20-tick windows that start again while you stay crouched; blocked in the first 2 ticks = perfect parry.
// Blocked: no damage, parry_done pose, sound, camera shake + zoom, knockback and stagger (stun) on the attacker.
// Perfect: reflect damage, weakness / slowness / blindness on the attacker (Immersive Combat's regeneration left out).
const PARRY_CD = 20, PARRY_WINDOW = 20, PERFECT_TICKS = 2, PARRIED_TICKS = 20, PARRY_KB = 1.5, PERFECT_KB = 2.0, PARRY_STAGGER = 10, PERFECT_STAGGER = 20, STAGGER_RATIO = 5;
const zoomRuns = new Map();
function zoom(p, ticks, fadeIn, fadeOut, fov) {
  const pend = zoomRuns.get(p.id); if (pend !== undefined) system.clearRun(pend);
  cmd(p, `camera @s fov_set ${fov} ${fadeIn} out_quad`);
  zoomRuns.set(p.id, system.runTimeout(() => { zoomRuns.delete(p.id); if (ok(p)) cmd(p, `camera @s fov_clear ${fadeOut} out_quad`); }, ticks));
}
function parryStart(p, w, s, now) { s.parry = { start: now, open: true }; s.parriedUntil = 0; setVar(p, s, w.paid); }
function parryEnd(p, w, s) { if (!s.parry) return; s.parry = null; s.parriedUntil = 0; s.parryCd = system.currentTick + PARRY_CD; const id = curId(p); if (id === w.paid || id === w.pdid) setVar(p, s, holdId(p, w)); }
function curId(p) { try { return p.getComponent("minecraft:equippable").getEquipment(EquipmentSlot.Mainhand)?.typeId; } catch (e) { return undefined; } }
function parryHit(p, a, dmg, perfect, cause) {
  const w = held.get(p.id), s = S(p); if (!w || !ok(p)) return;
  sound(p, perfect ? "uc.perfect_parry" : "uc.parry", 1, 1);
  cmd(p, `camerashake add @s ${perfect ? 0.8 : 0.5} 1 positional`);
  particle(p.dimension, perfect ? "uc:perfect_parry" : "uc:parry", p.location);
  try {                                                   // Fiery Combat's parry: a ring and metal sparks where the blades meet
    const v = p.getViewDirection(), h = p.getHeadLocation(), at = { x: h.x + v.x * 0.5, y: h.y - 0.25 + v.y * 0.5, z: h.z + v.z * 0.5 }, mv = new MolangVariableMap();
    mv.setVector3("variable.direction", { x: v.x, y: 0, z: v.z }); mv.setFloat("variable.speed", 1); mv.setFloat("variable.size", perfect ? 0.6 : 0.4);
    p.dimension.spawnParticle("uc:fiery_parry_ring", at, mv); p.dimension.spawnParticle("uc:fiery_metal_clash_spark", at);
  } catch (e) {}
  s.parriedUntil = system.currentTick + PARRIED_TICKS; setVar(p, s, w.pdid);
  zoom(p, 6, 0.1, 0.5, 60);
  if (!ok(a)) return;
  let mh = 20; try { mh = a.getComponent("minecraft:health")?.effectiveMax || 20; } catch (e) {}
  stunAdd(a, ((perfect ? PERFECT_STAGGER : PARRY_STAGGER) + dmg) / (mh * STAGGER_RATIO) * 100);
  if (perfect) {
    for (const [e, d, amp] of [["weakness", 60, 5], ["slowness", 60, 1], ["blindness", 20, 1]]) { try { a.addEffect(e, d, { amplifier: amp, showParticles: true }); } catch (er) {} }
    strike(p, a, Math.max(5, dmg), 0, 0, true);
  }
  let fam = []; try { fam = a.getComponent("minecraft:type_family")?.getTypeFamilies() ?? []; } catch (e) {}
  if (fam.includes("mob")) {
    const dx = a.location.x - p.location.x, dz = a.location.z - p.location.z, l = Math.hypot(dx, dz) || 1, k = perfect ? PERFECT_KB : PARRY_KB;
    try { a.applyKnockback({ x: dx / l * k, z: dz / l * k }, 0); } catch (e) {}
  }
}
function parryTick(p, w, s, now, sn) {
  // (v2.47.66, Tryoo: "the poses don't show") while you pose, a crouch tap is the next pose - it no longer raises the guard (which ended the pose)
  if (s.posing && !s.parry) { s.parryHeld = sn; return; }
  if (s.parriedUntil && now >= s.parriedUntil) {        // the blocked pose is over: guard down, cooldown
    s.parriedUntil = 0; parryEnd(p, w, s);
  }
  const press = sn && !s.parryHeld; s.parryHeld = sn;
  if (s.parry) {
    if (!sn) { if (!s.parriedUntil) parryEnd(p, w, s); return; }
    if (!s.parriedUntil && now >= s.parry.start + PARRY_WINDOW) parryEnd(p, w, s);    // one window per crouch: then the cooldown, no protection
    return;
  }
  if (!press || !s.drawn || now < s.busy || s.dash || execs.has(p.id)) return;
  if (now < (s.parryCd || 0)) { cdChat(p, "Parry", s.parryCd - now); return; }
  parryStart(p, w, s, now);
}

// ------------------------------------------------------------------ the double jump
// (v2.47.30, Tryoo) with one of our weapons it is Fiery Combat's dodge roll - forward, or back when you move back - and it rolls straight
// out of an M1 swing. The double jump has already lifted you, so the roll takes the jump's lift away at once and pulls you down to the
// ground (as JJKA does for its moves). Any other weapon rolls the same way; empty-handed, or holding anything that is not a weapon, it is
// the dash, forward or back.
const DASH_TAP = 10, DASH_DIST = 2, ROLL_LEN = 14, ROLL_PUSH = 1.5, ROLL_DOWN = -0.6;
const DODGE_CD = 40;                                      // (v2.47.33, Tryoo) 2 seconds between rolls / dashes
const SOFT = /grass|flower|fern|vine|sapling|bush|torch|snow_layer|carpet|button|lever|rail|sign|pressure_plate|dead_bush|seagrass|kelp|mushroom|tulip|orchid|allium|bluet|daisy|poppy|dandelion|lily|rose|peony|lilac|sugar_cane|wheat|carrots|potatoes|beetroot|sweet_berry/;
function moveDir(p) {
  let m; try { m = p.inputInfo.getMovementVector(); } catch (e) { return undefined; }
  const nx = Math.abs(m.x) >= 0.01 ? Math.sign(m.x) : 0, ny = Math.abs(m.y) >= 0.01 ? Math.sign(m.y) : 0;
  if (!nx && !ny) return undefined;
  if (ny === 1) return "f"; if (ny === -1) return "b"; if (nx === -1) return "l"; if (nx === 1) return "r"; return "b";
}
function dashVec(p, d) {
  const v = p.getViewDirection(); let x = v.x, z = v.z; const l = Math.hypot(x, z) || 1; x /= l; z /= l;
  if (d === "b") { x = -x; z = -z; } else if (d === "l") { [x, z] = [-z, x]; } else if (d === "r") { [x, z] = [z, -x]; }
  return { x, z };
}
function wallAhead(p, d, dist) {
  const h = p.getHeadLocation(), v = dashVec(p, d);
  for (let t = 0; t <= dist; t += 0.1) {
    let b; try { b = p.dimension.getBlock({ x: h.x + v.x * t, y: h.y - 1, z: h.z + v.z * t }); } catch (e) { continue; }
    if (!b || b.isAir || b.isLiquid || SOFT.test(b.typeId)) continue;
    return true;
  }
  return false;
}
function rollDir(p) { let m; try { m = p.inputInfo.getMovementVector(); } catch (e) { return "f"; } return m.y <= -0.3 ? "b" : "f"; }
function groundPull(p, s, seq, v, k) {                    // carried along the roll, the jump's lift taken away: straight down to the ground
  let air = false; try { air = !p.isOnGround; } catch (e) {}
  try { p.applyKnockback({ x: v.x * k, z: v.z * k }, air ? ROLL_DOWN : 0); } catch (e) {}
  for (let i = 1; i <= 5; i++) later(p, s, seq, i, () => {
    let a = false; try { a = !p.isOnGround; } catch (e) {}
    if (a) try { p.applyKnockback({ x: v.x * k * 0.8, z: v.z * k * 0.8 }, ROLL_DOWN); } catch (e) {}
  });
}
function rollSafe(p, now) { const R = rolls.get(p.id) ?? { until: 0, cd: 0, extra: false }; R.until = now + ROLL_SAFE; rolls.set(p.id, R); }   // Fiery's untouchable moment
function tryDash(p, w, s, now) {
  let wet = false, fly = false; try { wet = p.isInWater; fly = p.isFlying === true; } catch (e) {}
  if (wet || fly || s.dash || execs.has(p.id) || now < s.busy || !s.drawn || playerStunned(p) || now < (s.dodgeCd || 0)) return;
  const d = rollDir(p);
  if (wallAhead(p, d, 2)) return;
  if (s.parry) { s.parry = null; s.parriedUntil = 0; }
  if (s.holdUntil && !w.special2?.hold) { s.holdUntil = 0; freeMove(p); }   // the roll cancels the swing
  s.dodgeCd = now + DODGE_CD;
  s.dash = { start: now, end: now + ROLL_LEN }; s.step = 0; s.queued = false; s.chainAt = 0; s.endAt = now; const seq = ++s.seq;
  setVar(p, s, w.dash[d]);
  rollSafe(p, now);
  sound(p, "uc.dash", 1, 0.9);
  groundPull(p, s, seq, dashVec(p, d), ROLL_PUSH);
}
function dashTick(p, w, s, now) {
  let j = false; try { j = p.isJumping === true; } catch (e) {}
  if (j && !s.jumpPrev && !p.isSneaking) { s.jumps = (s.jumps || []).filter((t) => now - t <= DASH_TAP); s.jumps.push(now); if (s.jumps.length >= 2) { s.jumps = []; tryDash(p, w, s, now); } }
  s.jumpPrev = j;
  if (!s.dash) return;
  if (now >= s.dash.end || now > s.dash.start + 60) {
    s.dash = null; const id = curId(p); if (Object.values(w.dash).includes(id)) setVar(p, s, holdId(p, w));
  }
}
// without one of our weapons: the same double jump - a roll with any other weapon, the dash with anything else or nothing
const freeJ = new Map();
function freeJumpTick(p, now, j) {
  const f = freeJ.get(p.id) ?? { jumps: [], prev: false, until: 0 };
  if (!held.get(p.id) && j && !f.prev && !p.isSneaking) {
    f.jumps = f.jumps.filter((t) => now - t <= DASH_TAP); f.jumps.push(now);
    if (f.jumps.length >= 2) { f.jumps = []; freeDash(p, f, now); }
  }
  f.prev = j; freeJ.set(p.id, f);
}
function freeDash(p, f, now) {
  if (now < f.until || execs.has(p.id) || playerStunned(p)) return;
  let wet = false, fly = false; try { wet = p.isInWater; fly = p.isFlying === true; } catch (e) {}
  if (wet || fly) return;
  const id = mainId(p), weapon = !!(id && lightSetOf(p, id)), d = rollDir(p), v = dashVec(p, d);
  if (wallAhead(p, d, 2)) return;
  const s = S(p), seq = ++s.seq;
  if (s.holdUntil) { s.holdUntil = 0; freeMove(p); }
  if (weapon) {
    unpose(p);                                              // the swing in progress stops
    try { p.playAnimation("animation.uc.fiery.roll_head", { blendOutTime: 0.5, controller: "uc_roll_head" }); } catch (e) {}
    try { p.playAnimation(d === "b" ? "animation.uc.fiery.roll_backward" : "animation.uc.fiery.roll", { blendOutTime: 0.1, controller: "uc_roll" }); } catch (e) {}
    const L = lightS.get(p.id); if (L) { L.until = now + ROLL_LEN; L.i = 0; }
    rollSafe(p, now); f.until = now + DODGE_CD;
    sound(p, "uc.dash", 1, 0.9);
    groundPull(p, s, seq, v, ROLL_PUSH);
    return;
  }
  const dn = d === "b" ? "back" : "front";
  try { p.playAnimation(`animation.uc.step_${dn}_start`, { blendOutTime: 0.1, controller: "uc_udash", stopExpression: "query.anim_time >= 0.3" }); } catch (e) {}
  later(p, s, seq, 6, () => { try { p.playAnimation(`animation.uc.step_${dn}_done`, { blendOutTime: 0.2, controller: "uc_udash", stopExpression: "query.anim_time >= 0.45" }); } catch (e) {} });
  f.until = now + DODGE_CD;
  sound(p, "uc.dash", 1, 1);
  try { p.applyKnockback({ x: v.x * DASH_DIST, z: v.z * DASH_DIST }, 0); } catch (e) {}
}

// ------------------------------------------------------------------ NPC specials (knight / lancer / shogun): the script picks the moment and deals
// the damage; the JSON controller plays the move from the client-synced property uc:move
const aggro = new Map();                                   // mob id -> { pid, until }   (knights are neutral: only who hit them)
const npcS = new Map();
function faceTo(e, t) { try { e.teleport(e.location, { facingLocation: { x: t.location.x, y: e.location.y, z: t.location.z }, keepVelocity: true }); } catch (x) {} }
function dirTo(e, t) { const dx = t.location.x - e.location.x, dz = t.location.z - e.location.z, l = Math.hypot(dx, dz) || 1; return { x: dx / l, z: dz / l, d: l }; }
function hitPlayers(e, s, center, r, dmg, kb, lift, extra) {
  if (stunned(e) || finishing(e.id)) return;                // (v2.47.27) stunned or being finished: none of its blows land
  let ps = []; try { ps = e.dimension.getPlayers({ location: center, maxDistance: r }); } catch (x) {}
  for (const p of ps) {
    if (s.hit.has(p.id) || !fair(p)) continue; s.hit.add(p.id);
    let dm = dmg;
    if (e.typeId === "uc:shogun") {                         // (v2.47.50, Tryoo) the Shogun's giant blade: every cut hits hard - but never kills an armoured fighter in one
      dm = Math.round(dmg * 1.8);
      try {
        const eq = p.getComponent("minecraft:equippable"), hp = p.getComponent("minecraft:health");
        const armoured = ["Head", "Chest", "Legs", "Feet"].some((sl) => !!eq.getEquipment(EquipmentSlot[sl]));
        if (armoured && hp.currentValue > hp.effectiveMax * 0.35) dm = Math.min(dm, Math.max(1, Math.floor(hp.currentValue - 1)));
      } catch (x) {}
    }
    try { p.applyDamage(dm, { cause: "entityAttack", damagingEntity: e }); } catch (x) {}
    if (s.spec && s.spec.stun) playerStun(p, s.spec.stun, e);
    try { const v = dirTo(e, p); p.applyKnockback({ x: v.x * kb, z: v.z * kb }, lift); } catch (x) {}
    if (extra) extra(p);
  }
}
function fair(p) { let gm = ""; try { gm = String(p.getGameMode()).toLowerCase(); } catch (x) {} return gm !== "creative" && gm !== "spectator"; }
function ahead(e, s, k) { const v = s.dir; return { x: e.location.x + v.x * k, y: e.location.y + 1, z: e.location.z + v.z * k }; }
const NPCF = {"machete.a1": 1.818, "machete.a2": 1.818, "machete.a3": 1.364, "sword.a1": 1.6, "sword.a2": 1.6, "sword.a3": 1.6, "sword.s1": 0.522, "sword.s2": 0.762, "nodachi.a1": 1.538, "nodachi.a2": 1.538, "nodachi.a3": 1.538, "nodachi.s1": 0.75, "hatchet.a1": 1.424, "hatchet.a2": 1.402, "hatchet.a3": 1.341, "naginata.a1": 1.346, "naginata.a2": 1.458, "naginata.a3": 1.346, "naginata.s1": 0.7, "naginata.s2": 0.833, "yari.a1": 1.5, "yari.a2": 1.364, "yari.a3": 1.25, "yari.s1": 0.812, "kunai.a1": 1.667, "kunai.a2": 1.667, "kunai.s1": 0.917, "longbow.d1": 1.579, "longbow.d2": 1.579, "yumi.d1": 1.579, "yumi.d2": 1.579};          // edited NPC special animations: how much longer/shorter than the original (build.py)
const SPECIALS = {
  "uc:knight": [
    { move: 1, len: 24, f: 1.5 * (NPCF["sword.s1"] || 1), stun: 40, min: 2, max: 7, run(e, s, k, t) {              // Shield Rush
      if (k === 0) faceTo(e, t);
      if (k === 6) { s.dir = dirTo(e, t); try { e.applyKnockback({ x: s.dir.x * 2.2, z: s.dir.z * 2.2 }, 0.05); } catch (x) {} sound(e, "mob.irongolem.walk", 0.8, 1); }
      if (k >= 6 && k <= 16 && s.dir) hitPlayers(e, s, ahead(e, s, 0.9), 1.8, 6, 1.6, 0.3);
    } },
    { move: 2, len: 30, f: 1.4 * (NPCF["sword.s2"] || 1), stun: 60, min: 2.5, max: 6, run(e, s, k, t) {            // Crusader Leap
      if (k === 0) faceTo(e, t);
      if (k === 6) { s.dir = dirTo(e, t); try { e.applyKnockback({ x: s.dir.x * Math.min(1.4, s.dir.d * 0.28), z: s.dir.z * Math.min(1.4, s.dir.d * 0.28) }, 0.62); } catch (x) {} }
      if (k === 20) {
        hitPlayers(e, s, e.location, 3.2, 9, 0.8, 0.35);
                try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 8 })) cmd(p, "camerashake add @s 0.4 0.3 positional"); } catch (x) {}
      }
    } }],
  "uc:shogun": [
    { move: 1, len: 28, f: 1.43, stun: 45, min: 2, max: 8, run(e, s, k, t) {             // Iaido Flash
      if (k === 0) faceTo(e, t);
      if (k === 10) { s.dir = dirTo(e, t); try { e.applyKnockback({ x: s.dir.x * 3.2, z: s.dir.z * 3.2 }, 0.05); } catch (x) {} sound(e, "game.player.attack.strong", 1.4, 1); }
      if (k >= 10 && k <= 16 && s.dir) hitPlayers(e, s, ahead(e, s, 0.6), 1.7, 10, 0.6, 0.1, (p) => { try { p.addEffect("slowness", 40, { amplifier: 2, showParticles: false }); } catch (x) {} });
    } },
    { move: 2, len: 24, f: 1.5, min: 0, max: 3.5, run(e, s, k, t) {            // Crescent Moon
      if (k === 9 || k === 13) { s.hit = new Set(); hitPlayers(e, s, e.location, 3.6, 6, 0.7, 0.2); sound(e, "game.player.attack.strong", 1.2, 1); }
    } },
    { move: 3, len: 36, f: 1, stun: 10, min: 0, max: 3.5, run(e, s, k, t) {          // Thousand Cuts (boss)
      if (k === 0) faceTo(e, t);
      if (k >= 6 && k <= 26 && (k - 6) % 4 === 0) { s.dir = dirTo(e, t); s.hit = new Set(); hitPlayers(e, s, ahead(e, s, 1.4), 2.2, 4, 0.25, 0.05); sound(e, "game.player.attack.strong", 1.3 + Math.random() * 0.3, 0.9); }
    } },
    { move: 4, len: 48, f: 1, stun: 70, min: 3, max: 12, phase: 2, run(e, s, k, t) {  // Moonfall Leap (boss, phase 2)
      if (k === 0) { faceTo(e, t); s.dir = dirTo(e, t); }
      if (k === 8) { const st = Math.min(2.2, s.dir.d * 0.32); try { e.applyKnockback({ x: s.dir.x * st, z: s.dir.z * st }, 1.05); } catch (x) {} }
      if (k === 28) {
        hitPlayers(e, s, e.location, 5.0, 12, 1.2, 0.45);
        sound(e, "mob.irongolem.hit", 0.5, 1);
        try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 14 })) cmd(p, "camerashake add @s 0.7 0.5 positional"); } catch (x) {}
      }
    } },
    { move: 5, len: 32, f: 1, min: 0, max: 30, phase: 2, cd: 900, run(e, s, k, t) {      // War Cry: calls the clan (boss, phase 2)
      if (k === 6) { try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 24 })) cmd(p, "camerashake add @s 0.35 1.0 positional"); } catch (x) {} }
      if (k === 14) for (let i = 0; i < 2; i++) {
        const a = Math.random() * Math.PI * 2, at = { x: e.location.x + Math.cos(a) * 3, y: e.location.y, z: e.location.z + Math.sin(a) * 3 };
        try { e.dimension.spawnEntity(Math.random() < 0.5 ? "uc:samurai" : "uc:ashigaru", at); } catch (x) {}
      }
    } }],
  "uc:samurai": [
    { move: 1, len: 32, f: 1, stun: 35, min: 2, max: 7, run(e, s, k, t) {                 // Spear Lunge
      if (k === 0) faceTo(e, t);
      if (k === 10) { s.dir = dirTo(e, t); try { e.applyKnockback({ x: s.dir.x * 2.6, z: s.dir.z * 2.6 }, 0.05); } catch (x) {} sound(e, "game.player.attack.strong", 1.1, 1); }
      if (k >= 10 && k <= 16 && s.dir) hitPlayers(e, s, ahead(e, s, 1.0), 1.8, 8, 1.0, 0.15);
    } }],
  "uc:ninja": [
    { move: 1, len: 24, f: 1, stun: 30, min: 2, max: 10, run(e, s, k, t) {                // Shadow Step: vanish, appear behind, twin stab
      if (k === 0) { faceTo(e, t); try { e.addEffect("invisibility", 9, { amplifier: 0, showParticles: false }); } catch (x) {} sound(e, "mob.endermen.portal", 1.6, 0.7); }
      if (k === 8 && ok(t) && t !== e) {
        let v = { x: 0, z: 1 }; try { const d = t.getViewDirection(); const l = Math.hypot(d.x, d.z) || 1; v = { x: d.x / l, z: d.z / l }; } catch (x) {}
        const spot = { x: t.location.x - v.x * 1.6, y: t.location.y, z: t.location.z - v.z * 1.6 };
        let free = true; try { const b = e.dimension.getBlock(spot), b2 = e.dimension.getBlock({ x: spot.x, y: spot.y + 1, z: spot.z }); free = (!b || b.isAir || b.isLiquid) && (!b2 || b2.isAir); } catch (x) {}
        if (free) { try { e.teleport(spot, { facingLocation: t.location }); } catch (x) {} }
        s.dir = dirTo(e, t);
      }
      if (k >= 11 && k <= 14) hitPlayers(e, s, e.location, 2.2, 7, 0.5, 0.1, (p) => { try { p.addEffect("slowness", 30, { amplifier: 1, showParticles: false }); } catch (x) {} });
    } }],
  "uc:knight_lancer": [
    { move: 1, len: 40, f: 1.3, stun: 60, min: 4, max: 14, run(e, s, k, t) {             // Lance Charge (the horse charges)
      let h; try { h = e.getComponent("minecraft:riding")?.entityRidingOn; } catch (x) {}
      const m = h || e;
      if (k === 0) { faceTo(m, t); s.dir = dirTo(m, t); }
      if (k >= 4 && k <= 28 && k % 4 === 0) { try { m.applyKnockback({ x: s.dir.x * 1.1, z: s.dir.z * 1.1 }, 0.02); } catch (x) {} }
      if (k >= 4 && k <= 32) hitPlayers(e, s, ahead(m, s, 1.4), 2.2, 11, 1.8, 0.4);
    } }],
};
function npcTarget(e, now) {
  if (e.typeId === "uc:shogun" || e.typeId === "uc:kage") {
    let best, bd = 15;
    try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 15 })) {
      let gm = ""; try { gm = String(p.getGameMode()).toLowerCase(); } catch (x) {}
      if (gm === "creative" || gm === "spectator") continue;
      const d = dirTo(e, p).d; if (d < bd) { bd = d; best = p; } } } catch (x) {}
    return best;
  }
  const a = aggro.get(e.id); if (!a || a.until < now) return undefined;
  const p = world.getEntity(a.pid); return ok(p) && fair(p) ? p : undefined;
}
function npcTick(now) {
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    for (const type of Object.keys(SPECIALS)) {
      let list = []; try { list = p.dimension.getEntities({ type, location: p.location, maxDistance: 32 }); } catch (x) {}
      for (const e of list) {
        if (seen.has(e.id)) continue; seen.add(e.id);
        let s = npcS.get(e.id); if (!s) { s = { cd: now + 40 + Math.floor(Math.random() * 60), move: 0 }; npcS.set(e.id, s); }
        if (finishing(e.id)) continue;                        // being finished: no moves of its own
        if (s.move) {
          const k = Math.floor((now - s.t0) / s.spec.f), t = world.getEntity(s.tgt);     // the moves play slower than they were timed: same beats, stretched
          if (k !== s.lk) { s.lk = k; try { s.spec.run(e, s, k, ok(t) ? t : e); } catch (x) {} }
          if (k >= s.spec.len) {
            const nx = s.spec.next, tg = world.getEntity(s.tgt);
            s.move = 0; try { e.setProperty("uc:move", 0); } catch (x) {} s.cd = now + Math.floor((100 + Math.random() * 80) * (s.cdMul || 1));
            if (nx && ok(tg) && Math.random() < (s.phase2 ? 0.75 : 0.5)) {                     // (v2.47.51) a pattern: this move flows into the next
              const o2 = SPECIALS[type].find((o) => o.move === nx), d2 = dirTo(e, tg).d;
              if (o2 && d2 <= o2.max + 1) npcStart(e, o2, tg, now);
            }
          }
          continue;
        }
        if (now < s.cd || stunned(e)) continue;
        const t = npcTarget(e, now); if (!t || !fair(t)) continue;
        const d = dirTo(e, t).d;
        if (isMaster(type) && !s.phase2) {
          let fr = 1; try { const h = e.getComponent("minecraft:health"); fr = h.currentValue / h.effectiveMax; } catch (x) {}
          if (fr <= 0.5) {                                        // phase 2: faster, new moves, calls the clan at once
            s.phase2 = true; s.cdMul = 0.55; s.lastCry = -9999;
            try { e.addEffect("speed", 20000000, { amplifier: 0, showParticles: false }); e.addEffect("strength", 20000000, { amplifier: 0, showParticles: false }); } catch (x) {}
            try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 32 })) { cmd(p, "camerashake add @s 0.5 1.5 positional"); cmd(p, "camera @s fade time 0.1 0.2 0.5 color 90 0 0"); } } catch (x) {}
          }
        }
        const opts = SPECIALS[type].filter((o) => d >= o.min && d <= o.max && (!o.phase || s.phase2) && (!o.cd || now - (s.lastCry ?? -9999) >= o.cd) && (!o.cond || o.cond(e, t, s, now))); if (!opts.length) continue;
        const cry = opts.find((x) => x.cd), fin = opts.find((x) => x.cond);       // (v2.47.39) a finisher, when it is on, comes first
        const o = fin || (cry && s.phase2 && now - (s.lastCry ?? -9999) >= cry.cd ? cry : opts[Math.floor(Math.random() * opts.length)]);
        if (o.cd) s.lastCry = now;
        npcStart(e, o, t, now);
      }
    }
  }
  for (const id of npcS.keys()) if (!seen.has(id) && !world.getEntity(id)) npcS.delete(id);
}
// ------------------------------------------------------------------ (v2.47.27, Tryoo) they fight back like you: every fighter can parry a blow (weapon
// snapped into it - your posture takes the jolt) and dodge a swing (a hop back or aside, as your double-jump dash). Each kind its own chances.
// (v2.47.33, Tryoo) "the opponent rolls backward so my hit doesn't land - the samurai do nothing": the dodge is a roll backward (your Fiery roll),
// out of reach, with better chances for the quick fighters - and they answer every blow you throw: our weapons, other packs', a fist or a sword
const REACT = {   // [parry, roll] chance per blow / swing; cooldown between reactions (ticks)
  "uc:bandit": [0.12, 0.25, 45], "uc:knight": [0.35, 0.15, 40], "uc:knight_lancer": [0.2, 0.05, 50], "uc:knight_archer": [0.06, 0.35, 45],
  "uc:kingdom_warrior": [0.3, 0.15, 40], "uc:kingdom_commander": [0.35, 0.22, 35], "uc:shogun": [0.4, 0.4, 30], "uc:samurai": [0.3, 0.38, 32],
  "uc:ninja": [0.15, 0.55, 28], "uc:ashigaru": [0.06, 0.35, 45], "uc:assassin": [0.2, 0.5, 28],
  "uc:undead_soldier": [0.12, 0.08, 60], "uc:undead_spearman": [0.12, 0.08, 60], "uc:zombie_warrior": [0.18, 0.06, 50], "uc:plague_zombie": [0, 0.04, 80], "uc:ghoul": [0.05, 0.3, 45] };
for (const k of ["katana", "longsword", "arming_sword", "lance", "naginata", "yari", "fang", "rondel", "tanto"]) REACT[`uc:master_${k}`] = [0.45, 0.4, 26];   // (v2.47.50) masters parry and roll well
const reactCd = new Map(), dodging = new Map();
function canReact(e, now) {
  if (!ok(e) || !REACT[e.typeId] || stunned(e) || finishing(e.id)) return false;
  if ((reactCd.get(e.id) || 0) > now) return false;
  const ns = npcS.get(e.id); if (ns && ns.move) return false;          // in the middle of a move of its own
  try { if (e.getComponent("minecraft:riding")?.entityRidingOn) return false; } catch (x) {}
  return true;
}
function facingFoe(e, p) {
  try { const v = e.getViewDirection(), dx = p.location.x - e.location.x, dz = p.location.z - e.location.z, l = Math.hypot(dx, dz) || 1; return (v.x * dx + v.z * dz) / l > 0.3; } catch (x) { return false; }
}
function npcReact(p, t, rollToo) {                                    // the choice only (safe inside a before-event): "parry", "roll" or nothing
  const now = system.currentTick;
  if (!canReact(t, now) || !facingFoe(t, p)) return null;
  const R = REACT[t.typeId], r = Math.random();
  if (r < R[0]) { reactCd.set(t.id, now + R[2]); return "parry"; }
  if (rollToo && r < R[0] + R[1]) { reactCd.set(t.id, now + R[2]); dodging.set(t.id, now + 10); return "roll"; }
  return null;
}
function npcRoll(p, t) {                                              // a roll backward, away from you, low to the ground
  try { const dx = t.location.x - p.location.x, dz = t.location.z - p.location.z, l = Math.hypot(dx, dz) || 1; t.applyKnockback({ x: dx / l * 1.35, z: dz / l * 1.35 }, 0.12); } catch (x) {}
  try { t.playAnimation("animation.uc.npc.roll_backward", { blendOutTime: 0.15, controller: "uc_react", stopExpression: "query.anim_time >= 0.66" }); } catch (x) {}
  try { t.playAnimation("animation.uc.npc.roll_head", { blendOutTime: 0.3, controller: "uc_react_head", stopExpression: "query.anim_time >= 0.58" }); } catch (x) {}
  try { t.dimension.playSound("uc.dash", t.location, { pitch: 1.1, volume: 0.8 }); } catch (x) {}
}
function npcParry(p, t) {
  try { t.playAnimation("animation.uc.npc.parry", { blendOutTime: 0.2, controller: "uc_react", stopExpression: "query.anim_time >= 0.6" }); } catch (x) {}
  try { t.dimension.playSound("item.shield.block", t.location, { pitch: 1.2, volume: 1 }); t.dimension.playSound("random.anvil_land", t.location, { pitch: 1.8, volume: 0.35 }); } catch (x) {}
  cmd(p, "camerashake add @s 0.2 0.15 positional");
  try { const dx = p.location.x - t.location.x, dz = p.location.z - t.location.z, l = Math.hypot(dx, dz) || 1; p.applyKnockback({ x: dx / l * 0.5, z: dz / l * 0.5 }, 0.05); } catch (x) {}
  playerStun(p, 18, t);                                               // the jolt goes into your posture
  stunAdd(t, 6);                                                      // ... and a little into theirs: keep pressing and they break
  if (isMaster(t.typeId) && SPECIALS[t.typeId]) {                     // (v2.47.51) a master answers a parried blow at once: the counter
    const cs = SPECIALS[t.typeId].filter((o) => o.counter); const o = cs[Math.floor(Math.random() * cs.length)];
    if (o) system.runTimeout(() => { const s = npcS.get(t.id); if (ok(t) && ok(p) && !(s && s.move) && !stunned(t)) npcStart(t, o, p, system.currentTick); }, 6);
  }
}
function npcDefends(p, t) {
  if ((dodging.get(t.id) || 0) > system.currentTick) return true;     // already out of the way
  const k = npcReact(p, t, true); if (!k) return false;
  if (k === "parry") npcParry(p, t); else npcRoll(p, t);
  return true;
}
function npcDodgeSwing(p) {                                           // seen coming: they roll back before the blade lands
  const now = system.currentTick;
  for (const t of cone(p, 4.0, 0.45)) {
    if (!canReact(t, now) || !facingFoe(t, p)) continue;
    const R = REACT[t.typeId]; if (Math.random() >= R[1]) continue;
    reactCd.set(t.id, now + R[2]); dodging.set(t.id, now + 10);
    npcRoll(p, t);
  }
}
// ------------------------------------------------------------------ (v2.47.27, Tryoo) the bandits fight dirty: they jeer at you from a distance, throw a fistful
// of dirt in your eyes, and put a boot in your gut up close. The ninja: a kunai thrown from range, and the vanish - gone in smoke, there behind you.
const TRICK = { "uc:bandit": "bandit", "uc:ninja": "ninja" }, trickCd = new Map();
function nearestFoe(e, r) {
  let best = null, bd = r;
  try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: r })) { if (!fair(p) || execs.has(p.id)) continue; const d = Math.hypot(p.location.x - e.location.x, p.location.z - e.location.z); if (d < bd) { bd = d; best = p; } } } catch (x) {}
  return best ? [best, bd] : [null, 0];
}
function trick(e, now) {
  const kind = TRICK[e.typeId]; if (!kind || !canReact(e, now) || (trickCd.get(e.id) || 0) > now) return;
  const [p, d] = nearestFoe(e, 14); if (!p) return;
  let seen = false; try { seen = !!e.getEntitiesFromViewDirection({ maxDistance: 16 }).find((h) => h.entity?.id === p.id) || facingFoe(e, p); } catch (x) { seen = facingFoe(e, p); }
  if (!seen) return;
  const play = (a, len) => { try { e.playAnimation(a, { blendOutTime: 0.25, controller: "uc_react", stopExpression: `query.anim_time >= ${len}` }); } catch (x) {} };
  const at = (tk, fn) => system.runTimeout(() => { try { if (ok(e) && ok(p) && !stunned(e) && !finishing(e.id)) fn(); } catch (x) {} }, tk);
  if (kind === "bandit") {
    if (d < 2.4 && Math.random() < 0.35) {                                            // the kick
      trickCd.set(e.id, now + 120); reactCd.set(e.id, now + 16); faceTo(e, p); play("animation.uc.npc.bandit.kick", 0.7);
      at(6, () => { if (Math.hypot(p.location.x - e.location.x, p.location.z - e.location.z) > 3) return;
        const dx = p.location.x - e.location.x, dz = p.location.z - e.location.z, l = Math.hypot(dx, dz) || 1;
        try { p.applyDamage(2, { cause: "entityAttack", damagingEntity: e }); } catch (x) {}
        try { p.applyKnockback({ x: dx / l * 1.2, z: dz / l * 1.2 }, 0.2); } catch (x) {}
        playerStun(p, 25, e); sound(p, "game.player.attack.strong", 0.7, 1); });
    } else if (d >= 2.4 && d < 6 && Math.random() < 0.25) {                           // dirt in the eyes
      trickCd.set(e.id, now + 220); reactCd.set(e.id, now + 18); faceTo(e, p); play("animation.uc.npc.bandit.throw", 0.8);
      at(9, () => {
        try { e.dimension.playSound("dig.gravel", e.location, { pitch: 1.3, volume: 1 }); } catch (x) {}
        if (Math.hypot(p.location.x - e.location.x, p.location.z - e.location.z) > 7 || !facingFoe(e, p)) return;
        try { p.addEffect("blindness", 40, { amplifier: 0, showParticles: false }); p.addEffect("slowness", 30, { amplifier: 1, showParticles: false }); } catch (x) {}
      });
    } else if (d >= 6 && d < 12 && Math.random() < 0.2) {                             // the jeer
      trickCd.set(e.id, now + 300); play("animation.uc.npc.bandit.taunt", 1.4); faceTo(e, p);
      try { e.dimension.playSound("mob.vindicator.celebrate", e.location, { pitch: 0.9, volume: 1 }); } catch (x) {}
    }
  } else {
    if (d >= 5 && d < 13 && Math.random() < 0.3) {                                   // a kunai thrown
      trickCd.set(e.id, now + 160); reactCd.set(e.id, now + 12); faceTo(e, p); play("animation.uc.npc.ninja.throw", 0.55);
      at(5, () => {
        try {
          const h = e.getHeadLocation(), t = p.getHeadLocation(), dx = t.x - h.x, dy = t.y - 0.4 - h.y, dz = t.z - h.z, l = Math.hypot(dx, dy, dz) || 1;
          const a = e.dimension.spawnEntity("uc:thrown_kunai", { x: h.x + dx / l, y: h.y + dy / l, z: h.z + dz / l });     // (v2.47.28) thrown like a snowball, drawn as the kunai
          const pr = a.getComponent("minecraft:projectile"); if (pr) { pr.owner = e; pr.shoot({ x: dx / l * 1.9, y: dy / l * 1.9 + 0.08, z: dz / l * 1.9 }); }
          e.dimension.playSound("item.trident.throw", h, { pitch: 1.6, volume: 0.8 });
        } catch (x) {}
      });
    } else if (d >= 3 && d < 10 && Math.random() < 0.3) {                            // the vanish
      trickCd.set(e.id, now + 260); reactCd.set(e.id, now + 20); play("animation.uc.npc.ninja.vanish", 0.45);
      at(6, () => {
        const l0 = e.location;
        for (let i = 0; i < 6; i++) particle(e.dimension, "minecraft:large_explosion", { x: l0.x + (Math.random() - 0.5), y: l0.y + 0.4 + Math.random(), z: l0.z + (Math.random() - 0.5) });
        try { e.dimension.playSound("mob.phantom.swoop", l0, { pitch: 1.4, volume: 1 }); } catch (x) {}
        try { e.addEffect("invisibility", 12, { amplifier: 0, showParticles: false }); } catch (x) {}
      });
      at(14, () => {
        const v = facing(p), b = { x: p.location.x - v.x * 1.8, y: p.location.y, z: p.location.z - v.z * 1.8 };
        let free = true; try { for (const dy of [0, 1]) { const bl = p.dimension.getBlock({ x: Math.floor(b.x), y: Math.floor(b.y) + dy, z: Math.floor(b.z) }); if (bl && !bl.isAir && !bl.isLiquid) free = false; } } catch (x) {}
        if (!free) return;
        try { e.teleport(b, { facingLocation: p.location, keepVelocity: false }); } catch (x) {}
        particle(e.dimension, "minecraft:large_explosion", { x: b.x, y: b.y + 1, z: b.z });
        try { e.removeEffect("invisibility"); } catch (x) {}
      });
    }
  }
}
system.runInterval(() => {
  const now = system.currentTick, seen = new Set();
  for (const pl of world.getAllPlayers()) {
    for (const type of Object.keys(TRICK)) {
      let list = []; try { list = pl.dimension.getEntities({ type, location: pl.location, maxDistance: 20 }); } catch (x) {}
      for (const e of list) { if (seen.has(e.id)) continue; seen.add(e.id); trick(e, now); }
    }
  }
}, 10);
world.afterEvents.entityRemove.subscribe((e) => { reactCd.delete(e.removedEntityId); dodging.delete(e.removedEntityId); trickCd.delete(e.removedEntityId); });
// ------------------------------------------------------------------ (v2.47.98, Tryoo) "for the bandits: if they have low hp they blind the opponent and try to run":
// below a third of their health, once in a while: a fistful of dirt in the eyes of whoever fights them, a roll back, and they run (uc:flee_on:
// they keep clear of you and drop you as a target) for about ten seconds - then, their breath back, they may come at you again.
const FLEEERS = new Set(["uc:bandit", "fc:fc_bandit"]), fleeing = new Map(), fleeCd = new Map();
function npcParkour(e, anim, len, snd) {
  try { e.playAnimation(anim, { blendOutTime: 0.2, controller: "uc_parkour", stopExpression: `query.anim_time >= ${len}` }); } catch (x) {}
  if (snd) try { e.dimension.playSound(snd, e.location, { volume: 0.7 }); } catch (x) {}
}
function banditFlee(e, foe) {
  const now = system.currentTick;
  if (fleeing.has(e.id) || (fleeCd.get(e.id) || 0) > now || stunned(e) || finishing(e.id)) return;
  let h; try { h = e.getComponent("minecraft:health"); } catch (x) {} if (!h || h.currentValue <= 0 || h.currentValue > h.effectiveMax * 0.33) return;
  fleeing.set(e.id, now + 200); fleeCd.set(e.id, now + 600);
  faceTo(e, foe);
  try { e.playAnimation("animation.uc.npc.bandit.throw", { blendOutTime: 0.25, controller: "uc_react", stopExpression: "query.anim_time >= 0.8" }); } catch (x) {}
  system.runTimeout(() => {
    if (!ok(e)) return;
    try { e.dimension.playSound("dig.gravel", e.location, { pitch: 1.3, volume: 1 }); } catch (x) {}
    if (ok(foe) && Math.hypot(foe.location.x - e.location.x, foe.location.z - e.location.z) < 7) {
      try { foe.addEffect("blindness", 80, { amplifier: 0, showParticles: false }); foe.addEffect("slowness", 40, { amplifier: 1, showParticles: false }); } catch (x) {}
    }
    try { e.triggerEvent("uc:flee_on"); } catch (x) {}
    try { e.addEffect("speed", 200, { amplifier: 1, showParticles: false }); } catch (x) {}
    if (ok(foe)) { try { const dx = e.location.x - foe.location.x, dz = e.location.z - foe.location.z, l = Math.hypot(dx, dz) || 1; e.applyKnockback({ x: dx / l * 1.2, z: dz / l * 1.2 }, 0.15); } catch (x) {} }
    npcParkour(e, "animation.redliner.roll", 0.9, "roll");
  }, 9);
  system.runTimeout(() => { fleeing.delete(e.id); if (ok(e)) try { e.triggerEvent("uc:flee_off"); } catch (x) {} }, 200);
}
world.afterEvents.entityHurt.subscribe((ev) => {
  const e = ev.hurtEntity; if (!e || !FLEEERS.has(e.typeId)) return;
  const d = ev.damageSource?.damagingEntity; if (!d || !ok(d)) return;
  system.run(() => { if (ok(e) && ok(d)) banditFlee(e, d); });
});
// (v2.47.98, Tryoo: "some [of the parkour moves] to the bandits and assassins") RΣD//LINE's moves for them: a slide in at you when they close
// in on the run, a vault over a block in their way, a roll when they land from a fall (and the bandits' roll away when they flee).
const PK_NPC = ["uc:bandit", "uc:assassin"], pkCd = new Map(), pkAir = new Map();
function solidAt(dim, x, y, z) { try { const b = dim.getBlock({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) }); return !!b && !b.isAir && !b.isLiquid && !b.typeId.includes("carpet") && !b.typeId.includes("snow_layer"); } catch (x) { return false; } }
function npcParkourTick(e, now) {
  if (stunned(e) || finishing(e.id) || (dodging.get(e.id) || 0) > now) return;
  const ns = npcS.get(e.id); if (ns && ns.move) return;
  try { if (e.getComponent("minecraft:riding")?.entityRidingOn) return; } catch (x) {}
  let v; try { v = e.getVelocity(); } catch (x) { return; }
  let ground = false; try { ground = e.isOnGround; } catch (x) {}
  const fell = pkAir.get(e.id) || 0;
  if (!ground) { if (v.y < -0.55) pkAir.set(e.id, Math.max(fell, -v.y)); return; }
  pkAir.delete(e.id);
  if (fell > 0.7 && (pkCd.get(e.id) || 0) <= now) { pkCd.set(e.id, now + 30); npcParkour(e, "animation.redliner.roll", 0.9, "roll"); return; }   // a landing roll
  const sp = Math.hypot(v.x, v.z); if (sp < 0.09 || (pkCd.get(e.id) || 0) > now) return;
  const fx = v.x / sp, fz = v.z / sp, l = e.location;
  if (solidAt(e.dimension, l.x + fx * 0.9, l.y + 0.2, l.z + fz * 0.9) && !solidAt(e.dimension, l.x + fx * 0.9, l.y + 1.2, l.z + fz * 0.9)
      && !solidAt(e.dimension, l.x + fx * 0.9, l.y + 2.2, l.z + fz * 0.9) && !solidAt(e.dimension, l.x, l.y + 2.2, l.z) && Math.random() < 0.6) {   // a vault
    pkCd.set(e.id, now + 40);
    try { e.applyKnockback({ x: fx * 0.55, z: fz * 0.55 }, 0.5); } catch (x) {}
    npcParkour(e, "animation.redliner.vault", 0.6, "vault"); return;
  }
  if (fleeing.has(e.id)) return;
  const [p, d] = nearestFoe(e, 10);
  if (p && d > 3.5 && d < 8 && facingFoe(e, p) && sp > 0.14 && Math.random() < 0.15) {                                                   // a slide in
    pkCd.set(e.id, now + 160);
    try { e.applyKnockback({ x: fx * 1.15, z: fz * 1.15 }, 0.02); } catch (x) {}
    npcParkour(e, "animation.redliner.sliding", 0.8, "sliding");
  }
}
system.runInterval(() => {
  const now = system.currentTick, seen = new Set();
  for (const pl of world.getAllPlayers()) for (const type of PK_NPC) {
    let list = []; try { list = pl.dimension.getEntities({ type, location: pl.location, maxDistance: 24 }); } catch (x) {}
    for (const e of list) { if (seen.has(e.id)) continue; seen.add(e.id); npcParkourTick(e, now); }
  }
}, 4);
world.afterEvents.entityRemove.subscribe((e) => { fleeing.delete(e.removedEntityId); fleeCd.delete(e.removedEntityId); pkCd.delete(e.removedEntityId); pkAir.delete(e.removedEntityId); });

// ------------------------------------------------------------------ your posture: enemy hits fill it (by chance); full = 2.5 s staggered
const PSTUN = { "uc:bandit": [0.5, 22], "uc:knight": [0.6, 28], "uc:knight_lancer": [0.7, 40], "uc:shogun": [0.65, 34], "uc:samurai": [0.55, 26],
                "uc:ninja": [0.6, 22], "uc:knight_archer": [0.3, 14], "uc:ashigaru": [0.3, 14] };
const pstun = new Map();
function playerStunned(p) { const x = pstun.get(p.id); return !!x && x.until > system.currentTick; }
function playerStun(p, amount, src) {
  if (!ok(p) || !fair(p) || execs.has(p.id)) return;
  const now = system.currentTick; let x = pstun.get(p.id) || { v: 0, at: now, until: 0 };
  if (x.until > now) return;
  if (now - x.at > 100) x.v = 0;
  x.at = now; x.v += amount; pstun.set(p.id, x);
  if (x.v < 100) return;
  x.v = 0; x.until = now + 50;
  const s = S(p); s.queued = false; s.parry = null; s.parriedUntil = 0; s.step = 0; s.seq++; s.dash = null;
  // (v2.47.28, Tryoo) stunned: the weapon in hand becomes its stunned version - however often you press attack or use, nothing answers
  // (no swing, no move) until the stun is over
  const hw = held.get(p.id); if (hw && hw.stid) setVar(p, s, hw.stid);
  try { p.inputPermissions.setPermissionCategory(InputPermissionCategory.Movement, false); } catch (e) {}
  try { const l = p.location; x.pin = { x: l.x, y: l.y, z: l.z }; } catch (e) {}
  try { p.playAnimation("animation.uc.npc.stun.player", { blendOutTime: 0.3, controller: "uc_stun", stopExpression: "query.anim_time >= 2.5" }); } catch (e) {}
  cmd(p, "camerashake add @s 0.45 1.2 positional"); sound(p, "mob.irongolem.hit", 0.6, 1);
  system.runTimeout(() => { unpose(p, "uc_stun"); try { const s2 = S(p), w2 = held.get(p.id); if (w2 && curId(p) === w2.stid) setVar(p, s2, w2.id); } catch (e) {} try { if (ok(p) && !execs.has(p.id) && !S(p).holdUntil) freeMove(p); } catch (e) {} }, 50);
}
// (v2.47.39, Tryoo) "the shogun can do a finisher if the player is on low HP": Kaishaku - you are held, his Thousand Cuts, and the last cut ends
// you (a totem still saves you). On a player he has stunned it comes the same way; his plain blows on a stunned player land as crits.
const lowHp = (p) => { try { const h = p.getComponent("minecraft:health"); return h.currentValue <= h.effectiveMax * 0.25; } catch (x) { return false; } };
SPECIALS["uc:shogun"].unshift({ move: 6, len: 40, f: 1, min: 0, max: 3.2, cond: (e, t, s, now) => t.typeId === "minecraft:player" && now >= (s.finAt || 0) && (lowHp(t) || playerStunned(t)),
  run(e, s, k, t) {
    if (k === 0) {
      s.finAt = system.currentTick + 400; faceTo(e, t);
      try { const x = pstun.get(t.id) || { v: 0, at: system.currentTick, until: 0 }; x.v = 100; pstun.set(t.id, x); x.until = 0; playerStun(t, 0, e); } catch (x) {}
      cine(e, t, 3.5, 1.8, 40, [[20, -3.5, 1.4], [28, 2.5, 0.6]]); slowMo(e, 26, 34);
      sound(e, "mob.ravager.roar", 0.8, 1);
    }
    if (k === 8 || k === 16 || k === 24) { try { t.applyDamage(3, { cause: "entityAttack", damagingEntity: e }); } catch (x) {} sound(e, "game.player.attack.strong", 1.3, 1); cmd(t, "camerashake add @s 0.25 0.2 positional"); }
    if (k === 32) {
      let hp = 20; try { hp = t.getComponent("minecraft:health").currentValue; } catch (x) {}
      try { t.applyDamage(hp + 10, { cause: "entityAttack", damagingEntity: e }); } catch (x) {}
      cmd(t, "camerashake add @s 0.7 0.6 positional"); sound(e, "mob.irongolem.hit", 0.6, 1);
    }
  } });
// (v2.47.43, Tryoo: "keep their moves and use the new ones too") the Shogun's new Iaido Flash, Crescent Moon, Thousand Cuts, Moonfall Leap and
// War Cry (moves 7-11): the same blows as his old ones, the new animations, the big ones shot as a film in slow motion
{
  const old = SPECIALS["uc:shogun"].filter((o) => o.move >= 1 && o.move <= 5 && !o.cond);
  const CINE = { 1: (e, t) => { cine(e, t, 4, 1.4, 28, [[11, -3.5, 1.2]]); slowMo(e, 8, 14); }, 4: (e, t) => { cine(e, t, -4, 0.3, 48, [[10, -3, 0.2], [24, 5, 4]]); slowMo(e, 24, 32); } };
  for (const o of old) SPECIALS["uc:shogun"].push({ ...o, move: o.move + 6, run(e, s, k, t) { if (k === 0 && CINE[o.move]) CINE[o.move](e, t); o.run.call(this, e, s, k, t); } });
}
// (v2.47.6, Tryoo) the kingdom's squads fight like their kind: the warriors like the knights (sword and shield), the commander with his
// greatsword two-handed - the nodachi's Iaido Flash and Crescent Moon (not the shogun's boss moves)
SPECIALS["uc:kingdom_warrior"] = SPECIALS["uc:knight"]; SPECIALS["uc:kingdom_commander"] = SPECIALS["uc:shogun"].filter((o) => o.move <= 2);
STUN_ANIM["uc:kingdom_warrior"] = STUN_ANIM["uc:knight"]; STUN_ANIM["uc:kingdom_commander"] = STUN_ANIM["uc:samurai"];
PSTUN["uc:kingdom_warrior"] = PSTUN["uc:knight"]; PSTUN["uc:kingdom_commander"] = [0.65, 32];
// (v2.47.21, Tryoo) the undead: stunned like the bandits, their blows break your posture like theirs (the zombie warrior harder)
for (const [u, ps] of [["uc:undead_soldier", [0.45, 20]], ["uc:undead_spearman", [0.45, 20]], ["uc:zombie_warrior", [0.65, 34]], ["uc:plague_zombie", [0.35, 16]], ["uc:ghoul", [0.35, 14]]]) {
  STUN_ANIM[u] = STUN_ANIM["uc:bandit"]; PSTUN[u] = ps;
}
STUN_ANIM["uc:assassin"] = STUN_ANIM["uc:ninja"] || STUN_ANIM["uc:bandit"]; PSTUN["uc:assassin"] = PSTUN["uc:ninja"] || [0.5, 18];   // (v2.47.22) the Assassin fights like the ninja
world.afterEvents.entityHurt.subscribe((ev) => {
  try {
    const h = ev.hurtEntity, d = ev.damageSource?.damagingEntity ?? ev.damageSource?.damagingProjectile;
    if (!h || h.typeId !== "minecraft:player" || !d) return;
    const src = PSTUN[d.typeId] ? d.typeId : (ev.damageSource?.damagingEntity?.typeId);
    const c = PSTUN[src]; if (!c) return;
    if (Math.random() < c[0]) playerStun(h, c[1], ev.damageSource?.damagingEntity);
  } catch (e) {}
});
const KNIGHTS = new Set(["uc:knight", "uc:knight_lancer", "uc:knight_archer", "uc:warhorse", "uc:kingdom_commander", "uc:kingdom_warrior"]);
world.afterEvents.entityHurt.subscribe((ev) => {
  try {
    const h = ev.hurtEntity, d = ev.damageSource?.damagingEntity;
    if (!h || !d || d.typeId !== "minecraft:player" || !KNIGHTS.has(h.typeId)) return;
    const until = system.currentTick + 600;
    for (const k of h.dimension.getEntities({ location: h.location, maxDistance: 16 })) if (KNIGHTS.has(k.typeId)) aggro.set(k.id, { pid: d.id, until });
  } catch (e) {}
});

// ------------------------------------------------------------------ wiring
system.runInterval(() => {
  const now = system.currentTick;
  if (now % 2 === 0) for (const p of world.getAllPlayers()) { try { labelTick(p, now); } catch (e) {} }   // (v2.47.42, Tryoo) as before: every other tick
  if (now % 100 === 0) labelSweep();
  npcTick(now);
  stunHold(now);
  if (now % 100 === 0) for (const p of world.getAllPlayers()) hp80(p, false);
  if (now % 2 === 0) for (const p of world.getAllPlayers()) hpHud(p);
  for (const p of world.getAllPlayers()) {
    let w, id;
    try { const it = p.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand); id = it?.typeId; w = it ? WEAPONS[it.typeId] : undefined; } catch (e) {}
    const s = S(p);
    let slot = -1; try { slot = p.selectedSlotIndex; } catch (e) {}
    let mv = false; try { const v = p.getVelocity(); mv = Math.hypot(v.x, v.z) > 0.06; } catch (e) {}   // moving: nothing goes back in the sheath until you stop
    const out = isOut(w, id);
    if (s.tslot >= 0 && (slot !== s.tslot || (now > Math.max(s.busy, s.endAt || 0) + 2 && !(mv && out) && !s.parry && !s.dash))) fixSlot(p, s);
    if (now % 10 === 0) sweepHotbar(p, s, now, mv);
    if (slot !== s.slot) { s.slot = slot; s.step = 0; s.queued = false; s.chainAt = 0; s.busy = 0; s.seq++; endExec(p); if (s.holdUntil) s.holdUntil = now; s.parry = null; s.parriedUntil = 0; s.dash = null; }
    if (s.holdUntil && now >= s.holdUntil && !execs.has(p.id) && !playerStunned(p)) { s.holdUntil = 0; freeMove(p); }
    // a safety net: nothing holds you, yet walking is off - give it back
    if (now % 10 === 0 && !s.holdUntil && !execs.has(p.id) && !playerStunned(p)) { try { const L = InputPermissionCategory.LateralMovement; if (L !== undefined && !p.inputPermissions.isPermissionCategoryEnabled(L)) freeMove(p); } catch (e) {} }
    if (held.get(p.id) !== w) {                       // swapped to another weapon (or none): reset the combo
      if (w) held.set(p.id, w); else held.delete(p.id);
      if (w && w.nv && NOVICE[w.key]) { firstSight(p, w); markFound(p, w); }
      s.step = 0; s.queued = false; s.chainAt = 0; s.busy = 0; s.seq++; endExec(p); s.parry = null; s.parriedUntil = 0; s.dash = null;
    }
    if (!w) { if (camLift.get(p.id) && !execs.has(p.id)) { camLift.set(p.id, false); applyCam(p); } continue; }
    s.drawn = id !== w.sid && id !== w.drid && NVIDS[id]?.[2] !== "drid";
    syncHold(p);                                         // (v2.47.50) the version in hand always the one you know (no stale versions after a swap)
    let sn = false; try { sn = p.isSneaking === true; } catch (e) {}
    if (sn && !s.sneak) {                              // double-tap crouch: draw / sheathe
      s.sneakAt = now;                                    // (no double-crouch draw / sheathe: attacking draws, standing idle sheathes)
    }
    s.sneak = sn;
    const lift = sn && camMode(p) >= 1;
    if (!!camLift.get(p.id) !== lift && !execs.has(p.id)) { camLift.set(p.id, lift); applyCam(p); }
    dashTick(p, w, s, now);
    parryTick(p, w, s, now, sn && !s.posing);                  // (v2.47.62) holding a pose: the crouch is the next pose, not a parry
    if (s.drawn && !s.posing && (w.key !== "katana" || novice(p, w)) && !mv && now >= s.busy && now - s.last > AUTO_SHEATHE && !execs.has(p.id) && !s.parry && !s.dash) sheatheWeapon(p, w, s, now);
    if (s.queued && s.drawn && now >= s.chainAt && now >= s.busy) startM1(p, w, s, now);
  }
  for (const [id, r] of execs) {                      // finishers: you moved on the finisher's path round them, they held where they stand
    if (!ok(r.p)) { execs.delete(id); continue; }
    const q = finPos(r, system.currentTick - r.t0);
    let free = true;
    if (r.last && (Math.abs(q.x - r.last.x) > 0.01 || Math.abs(q.z - r.last.z) > 0.01)) {     // never into a wall: where it is solid, you stay
      try {
        for (const dy of [0, 1]) { const b = r.p.dimension.getBlock({ x: Math.floor(q.x), y: Math.floor(q.y) + dy, z: Math.floor(q.z) }); if (b && !b.isAir && !b.isLiquid && b.isSolid !== false) free = false; }
      } catch (e) {}
    }
    const at = free ? q : { ...r.last, ry: q.ry };
    r.last = at;
    try { r.p.teleport({ x: at.x, y: at.y, z: at.z }, { rotation: { x: 0, y: at.ry }, keepVelocity: false }); } catch (e) {}
    if (ok(r.t)) { try { r.t.teleport(r.spot, { rotation: { x: 0, y: r.ry - 180 }, keepVelocity: false }); } catch (e) {} }   // they face where you started
  }
}, 1);

// ------------------------------------------------------------------ Fiery Combat's dodge roll: Sneak + Jump, any weapon or none, rolls the way you
// are moving (back roll when moving back). 0.3 s untouchable (hits, arrows, falls); 2.5 s cooldown, and one more roll allowed inside it (then 5 s).
const ROLL_CD = 50, ROLL_SAFE = 6, rolls = new Map();
function rollVec(p) {
  let m; try { m = p.inputInfo.getMovementVector(); } catch (e) { m = { x: 0, y: 0 }; }
  const f = dashVec(p, "f"), l = dashVec(p, "l"), r = dashVec(p, "r");
  let fx = Math.abs(m.y) >= 0.01 ? Math.sign(m.y) : 0, sx = Math.abs(m.x) >= 0.01 ? Math.sign(m.x) : 0;
  if (!fx && !sx) fx = 1;                                  // standing still: forward
  const side = sx === -1 ? l : sx === 1 ? r : { x: 0, z: 0 };
  let x = f.x * fx + side.x, z = f.z * fx + side.z; const n = Math.hypot(x, z) || 1;
  return { x: x / n, z: z / n, back: fx < 0 };
}
function fieryRing(dim, at, size) {
  try { const mv = new MolangVariableMap(); mv.setColorRGBA("variable.color", { red: 1, green: 1, blue: 1, alpha: 0.8 }); mv.setVector3("variable.direction", { x: 1, y: 0, z: 1 });
        mv.setFloat("variable.speed", 1); mv.setFloat("variable.size", size); dim.spawnParticle("uc:fiery_ring", { x: at.x, y: at.y + 0.1, z: at.z }, mv); dim.spawnParticle("uc:fiery_medium_dust", at); } catch (e) {}
}
function tryRoll(p, now) {
  const R = rolls.get(p.id) ?? { until: 0, cd: 0, extra: false };
  if (execs.has(p.id) || playerStunned(p) || p.isInWater || !p.isOnGround) return;
  if (now < R.cd && !R.extra) { cdChat(p, "Roll", R.cd - now); return; }
  if (now < R.cd) { R.cd = now + ROLL_CD * 2; R.extra = false; } else { R.cd = now + ROLL_CD; R.extra = true; }
  R.until = now + ROLL_SAFE; rolls.set(p.id, R);
  const v = rollVec(p);
  try { p.playAnimation("animation.uc.fiery.roll_head", { blendOutTime: 0.5, controller: "uc_roll_head" }); } catch (e) {}
  try { p.playAnimation(v.back ? "animation.uc.fiery.roll_backward" : "animation.uc.fiery.roll", { blendOutTime: 0.1, controller: "uc_roll" }); } catch (e) {}
  try { p.applyKnockback({ x: v.x * 1.4, z: v.z * 1.4 }, 0.12); } catch (e) {}
  sound(p, "uc.dash", 1, 0.9);
}
const rollJump = new Map();
system.runInterval(() => {
  const now = system.currentTick;
  for (const p of world.getAllPlayers()) {
    let j = false; try { j = p.isJumping === true; } catch (e) {}
    if (j && !rollJump.get(p.id) && p.isSneaking) tryRoll(p, now);
    freeJumpTick(p, now, j);
    rollJump.set(p.id, j);
  }
}, 1);
// (v2.47.32, Tryoo) "our weapons are so strong: super rare to get from mob drops". Minecraft's own mobs that spawned wearing or holding
// our weapons or armour drop it as often as any gear they wear (about 1 in 12): of those drops only about 1 in 7 is kept
const deathsAt = [];
world.afterEvents.entityDie.subscribe((e) => {
  try { const d = e.deadEntity; if (!d || d.typeId === "minecraft:player" || d.typeId.startsWith("uc:")) return; deathsAt.push({ d: d.dimension.id, l: { ...d.location }, t: system.currentTick }); } catch (x) {}
});
world.afterEvents.entitySpawn.subscribe((e) => {
  const it = e.entity; if (!deathsAt.length) return;
  try {
    if (it?.typeId !== "minecraft:item") return;
    const st = it.getComponent("minecraft:item")?.itemStack; if (!st) return;
    if (!(WEAPONS[st.typeId] || BOWS.has(st.typeId) || st.hasTag("uc:armor"))) return;
    const now = system.currentTick, l = it.location;
    if (!deathsAt.some((d) => now - d.t <= 3 && d.d === it.dimension.id && Math.hypot(d.l.x - l.x, d.l.y - l.y, d.l.z - l.z) < 3)) return;
    if (Math.random() < 0.85) it.remove();
  } catch (x) {}
});
system.runInterval(() => { const now = system.currentTick; while (deathsAt.length && now - deathsAt[0].t > 6) deathsAt.shift(); }, 10);
// (v2.47.32, Tryoo) armour that comes in colours: hold a piece and use it on a cauldron of dyed water - if the piece exists in that colour it
// becomes that colour (its wear, enchantments and name kept; the water goes down a step), if not it stays as it is. Plain water: back to its
// first colour.
const DYE = {"lua_ma:lua_ma_ceremonial_chestplate":{"":"lua_ma:lua_ma_ceremonial_chestplate","white":"lua_ma:lua_ma_ceremonial_chestplate_white","black":"lua_ma:lua_ma_ceremonial_chestplate_black"},"lua_ma:lua_ma_ceremonial_chestplate_white":{"":"lua_ma:lua_ma_ceremonial_chestplate","white":"lua_ma:lua_ma_ceremonial_chestplate_white","black":"lua_ma:lua_ma_ceremonial_chestplate_black"},"lua_ma:lua_ma_ceremonial_chestplate_black":{"":"lua_ma:lua_ma_ceremonial_chestplate","white":"lua_ma:lua_ma_ceremonial_chestplate_white","black":"lua_ma:lua_ma_ceremonial_chestplate_black"},"lua_ma:lua_ma_knight_chestplate_black":{"black":"lua_ma:lua_ma_knight_chestplate_black","":"lua_ma:lua_ma_knight_chestplate","white":"lua_ma:lua_ma_knight_chestplate_white"},"lua_ma:lua_ma_knight_chestplate":{"black":"lua_ma:lua_ma_knight_chestplate_black","":"lua_ma:lua_ma_knight_chestplate","white":"lua_ma:lua_ma_knight_chestplate_white"},"lua_ma:lua_ma_knight_chestplate_white":{"black":"lua_ma:lua_ma_knight_chestplate_black","":"lua_ma:lua_ma_knight_chestplate","white":"lua_ma:lua_ma_knight_chestplate_white"},"lua_ma:lua_ma_xiv_chestplate":{"":"lua_ma:lua_ma_xiv_chestplate","white":"lua_ma:lua_ma_xiv_chestplate_white","black":"lua_ma:lua_ma_xiv_chestplate_black"},"lua_ma:lua_ma_xiv_chestplate_white":{"":"lua_ma:lua_ma_xiv_chestplate","white":"lua_ma:lua_ma_xiv_chestplate_white","black":"lua_ma:lua_ma_xiv_chestplate_black"},"lua_ma:lua_ma_xiv_chestplate_black":{"":"lua_ma:lua_ma_xiv_chestplate","white":"lua_ma:lua_ma_xiv_chestplate_white","black":"lua_ma:lua_ma_xiv_chestplate_black"},"lua_ma:lua_ma_lancer_chestplate_white":{"white":"lua_ma:lua_ma_lancer_chestplate_white","black":"lua_ma:lua_ma_lancer_chestplate_black","":"lua_ma:lua_ma_lancer_chestplate"},"lua_ma:lua_ma_lancer_chestplate_black":{"white":"lua_ma:lua_ma_lancer_chestplate_white","black":"lua_ma:lua_ma_lancer_chestplate_black","":"lua_ma:lua_ma_lancer_chestplate"},"lua_ma:lua_ma_lancer_chestplate":{"white":"lua_ma:lua_ma_lancer_chestplate_white","black":"lua_ma:lua_ma_lancer_chestplate_black","":"lua_ma:lua_ma_lancer_chestplate"},"lua_ma:lua_ma_iron_man_chestplate":{"":"lua_ma:lua_ma_iron_man_chestplate","black":"lua_ma:lua_ma_iron_man_chestplate_black","white":"lua_ma:lua_ma_iron_man_chestplate_white"},"lua_ma:lua_ma_iron_man_chestplate_black":{"":"lua_ma:lua_ma_iron_man_chestplate","black":"lua_ma:lua_ma_iron_man_chestplate_black","white":"lua_ma:lua_ma_iron_man_chestplate_white"},"lua_ma:lua_ma_iron_man_chestplate_white":{"":"lua_ma:lua_ma_iron_man_chestplate","black":"lua_ma:lua_ma_iron_man_chestplate_black","white":"lua_ma:lua_ma_iron_man_chestplate_white"},"lua_ma:lua_ma_mongol_horseman_chestplate_black":{"black":"lua_ma:lua_ma_mongol_horseman_chestplate_black","white":"lua_ma:lua_ma_mongol_horseman_chestplate_white","":"lua_ma:lua_ma_mongol_horseman_chestplate"},"lua_ma:lua_ma_mongol_horseman_chestplate_white":{"black":"lua_ma:lua_ma_mongol_horseman_chestplate_black","white":"lua_ma:lua_ma_mongol_horseman_chestplate_white","":"lua_ma:lua_ma_mongol_horseman_chestplate"},"lua_ma:lua_ma_mongol_horseman_chestplate":{"black":"lua_ma:lua_ma_mongol_horseman_chestplate_black","white":"lua_ma:lua_ma_mongol_horseman_chestplate_white","":"lua_ma:lua_ma_mongol_horseman_chestplate"},"lua_ma:lua_ma_crusader_2_chestplate_white":{"white":"lua_ma:lua_ma_crusader_2_chestplate_white","black":"lua_ma:lua_ma_crusader_2_chestplate_black","":"lua_ma:lua_ma_crusader_2_chestplate"},"lua_ma:lua_ma_crusader_2_chestplate_black":{"white":"lua_ma:lua_ma_crusader_2_chestplate_white","black":"lua_ma:lua_ma_crusader_2_chestplate_black","":"lua_ma:lua_ma_crusader_2_chestplate"},"lua_ma:lua_ma_crusader_2_chestplate":{"white":"lua_ma:lua_ma_crusader_2_chestplate_white","black":"lua_ma:lua_ma_crusader_2_chestplate_black","":"lua_ma:lua_ma_crusader_2_chestplate"},"lua_ma:lua_ma_sassanid_cavalry_chestplate_black":{"black":"lua_ma:lua_ma_sassanid_cavalry_chestplate_black","white":"lua_ma:lua_ma_sassanid_cavalry_chestplate_white","":"lua_ma:lua_ma_sassanid_cavalry_chestplate"},"lua_ma:lua_ma_sassanid_cavalry_chestplate_white":{"black":"lua_ma:lua_ma_sassanid_cavalry_chestplate_black","white":"lua_ma:lua_ma_sassanid_cavalry_chestplate_white","":"lua_ma:lua_ma_sassanid_cavalry_chestplate"},"lua_ma:lua_ma_sassanid_cavalry_chestplate":{"black":"lua_ma:lua_ma_sassanid_cavalry_chestplate_black","white":"lua_ma:lua_ma_sassanid_cavalry_chestplate_white","":"lua_ma:lua_ma_sassanid_cavalry_chestplate"},"lua_ma:lua_ma_15_century_chestplate":{"":"lua_ma:lua_ma_15_century_chestplate","white":"lua_ma:lua_ma_15_century_chestplate_white","black":"lua_ma:lua_ma_15_century_chestplate_black"},"lua_ma:lua_ma_15_century_chestplate_white":{"":"lua_ma:lua_ma_15_century_chestplate","white":"lua_ma:lua_ma_15_century_chestplate_white","black":"lua_ma:lua_ma_15_century_chestplate_black"},"lua_ma:lua_ma_15_century_chestplate_black":{"":"lua_ma:lua_ma_15_century_chestplate","white":"lua_ma:lua_ma_15_century_chestplate_white","black":"lua_ma:lua_ma_15_century_chestplate_black"},"lua_ma:lua_ma_padded_chainmail_chestplate_black":{"black":"lua_ma:lua_ma_padded_chainmail_chestplate_black","":"lua_ma:lua_ma_padded_chainmail_chestplate","white":"lua_ma:lua_ma_padded_chainmail_chestplate_white"},"lua_ma:lua_ma_padded_chainmail_chestplate":{"black":"lua_ma:lua_ma_padded_chainmail_chestplate_black","":"lua_ma:lua_ma_padded_chainmail_chestplate","white":"lua_ma:lua_ma_padded_chainmail_chestplate_white"},"lua_ma:lua_ma_padded_chainmail_chestplate_white":{"black":"lua_ma:lua_ma_padded_chainmail_chestplate_black","":"lua_ma:lua_ma_padded_chainmail_chestplate","white":"lua_ma:lua_ma_padded_chainmail_chestplate_white"},"lua_ma:lua_ma_templar_knight_chestplate_black":{"black":"lua_ma:lua_ma_templar_knight_chestplate_black","white":"lua_ma:lua_ma_templar_knight_chestplate_white","":"lua_ma:lua_ma_templar_knight_chestplate"},"lua_ma:lua_ma_templar_knight_chestplate_white":{"black":"lua_ma:lua_ma_templar_knight_chestplate_black","white":"lua_ma:lua_ma_templar_knight_chestplate_white","":"lua_ma:lua_ma_templar_knight_chestplate"},"lua_ma:lua_ma_templar_knight_chestplate":{"black":"lua_ma:lua_ma_templar_knight_chestplate_black","white":"lua_ma:lua_ma_templar_knight_chestplate_white","":"lua_ma:lua_ma_templar_knight_chestplate"},"lua_ma:lua_ma_scratch_chestplate":{"":"lua_ma:lua_ma_scratch_chestplate","black":"lua_ma:lua_ma_scratch_chestplate_black","white":"lua_ma:lua_ma_scratch_chestplate_white"},"lua_ma:lua_ma_scratch_chestplate_black":{"":"lua_ma:lua_ma_scratch_chestplate","black":"lua_ma:lua_ma_scratch_chestplate_black","white":"lua_ma:lua_ma_scratch_chestplate_white"},"lua_ma:lua_ma_scratch_chestplate_white":{"":"lua_ma:lua_ma_scratch_chestplate","black":"lua_ma:lua_ma_scratch_chestplate_black","white":"lua_ma:lua_ma_scratch_chestplate_white"},"lua_ma:lua_ma_duck_chestplate":{"":"lua_ma:lua_ma_duck_chestplate","white":"lua_ma:lua_ma_duck_chestplate_white","black":"lua_ma:lua_ma_duck_chestplate_black"},"lua_ma:lua_ma_duck_chestplate_white":{"":"lua_ma:lua_ma_duck_chestplate","white":"lua_ma:lua_ma_duck_chestplate_white","black":"lua_ma:lua_ma_duck_chestplate_black"},"lua_ma:lua_ma_duck_chestplate_black":{"":"lua_ma:lua_ma_duck_chestplate","white":"lua_ma:lua_ma_duck_chestplate_white","black":"lua_ma:lua_ma_duck_chestplate_black"},"lua_ma:lua_ma_roman_legionary_chestplate":{"":"lua_ma:lua_ma_roman_legionary_chestplate","white":"lua_ma:lua_ma_roman_legionary_chestplate_white","black":"lua_ma:lua_ma_roman_legionary_chestplate_black"},"lua_ma:lua_ma_roman_legionary_chestplate_white":{"":"lua_ma:lua_ma_roman_legionary_chestplate","white":"lua_ma:lua_ma_roman_legionary_chestplate_white","black":"lua_ma:lua_ma_roman_legionary_chestplate_black"},"lua_ma:lua_ma_roman_legionary_chestplate_black":{"":"lua_ma:lua_ma_roman_legionary_chestplate","white":"lua_ma:lua_ma_roman_legionary_chestplate_white","black":"lua_ma:lua_ma_roman_legionary_chestplate_black"},"lua_ma:lua_ma_pawn_chestplate_black":{"black":"lua_ma:lua_ma_pawn_chestplate_black","":"lua_ma:lua_ma_pawn_chestplate","white":"lua_ma:lua_ma_pawn_chestplate_white"},"lua_ma:lua_ma_pawn_chestplate":{"black":"lua_ma:lua_ma_pawn_chestplate_black","":"lua_ma:lua_ma_pawn_chestplate","white":"lua_ma:lua_ma_pawn_chestplate_white"},"lua_ma:lua_ma_pawn_chestplate_white":{"black":"lua_ma:lua_ma_pawn_chestplate_black","":"lua_ma:lua_ma_pawn_chestplate","white":"lua_ma:lua_ma_pawn_chestplate_white"},"lua_ma:lua_ma_royalty_chestplate_white":{"white":"lua_ma:lua_ma_royalty_chestplate_white","":"lua_ma:lua_ma_royalty_chestplate","black":"lua_ma:lua_ma_royalty_chestplate_black"},"lua_ma:lua_ma_royalty_chestplate":{"white":"lua_ma:lua_ma_royalty_chestplate_white","":"lua_ma:lua_ma_royalty_chestplate","black":"lua_ma:lua_ma_royalty_chestplate_black"},"lua_ma:lua_ma_royalty_chestplate_black":{"white":"lua_ma:lua_ma_royalty_chestplate_white","":"lua_ma:lua_ma_royalty_chestplate","black":"lua_ma:lua_ma_royalty_chestplate_black"},"lua_ma:lua_ma_gothic_chestplate_black":{"black":"lua_ma:lua_ma_gothic_chestplate_black","":"lua_ma:lua_ma_gothic_chestplate","white":"lua_ma:lua_ma_gothic_chestplate_white"},"lua_ma:lua_ma_gothic_chestplate":{"black":"lua_ma:lua_ma_gothic_chestplate_black","":"lua_ma:lua_ma_gothic_chestplate","white":"lua_ma:lua_ma_gothic_chestplate_white"},"lua_ma:lua_ma_gothic_chestplate_white":{"black":"lua_ma:lua_ma_gothic_chestplate_black","":"lua_ma:lua_ma_gothic_chestplate","white":"lua_ma:lua_ma_gothic_chestplate_white"},"lua_ma:lua_ma_creed_chestplate_white":{"white":"lua_ma:lua_ma_creed_chestplate_white","black":"lua_ma:lua_ma_creed_chestplate_black","":"lua_ma:lua_ma_creed_chestplate"},"lua_ma:lua_ma_creed_chestplate_black":{"white":"lua_ma:lua_ma_creed_chestplate_white","black":"lua_ma:lua_ma_creed_chestplate_black","":"lua_ma:lua_ma_creed_chestplate"},"lua_ma:lua_ma_creed_chestplate":{"white":"lua_ma:lua_ma_creed_chestplate_white","black":"lua_ma:lua_ma_creed_chestplate_black","":"lua_ma:lua_ma_creed_chestplate"},"lua_ma:lua_ma_srvijaya_chestplate_black":{"black":"lua_ma:lua_ma_srvijaya_chestplate_black","":"lua_ma:lua_ma_srvijaya_chestplate","white":"lua_ma:lua_ma_srvijaya_chestplate_white"},"lua_ma:lua_ma_srvijaya_chestplate":{"black":"lua_ma:lua_ma_srvijaya_chestplate_black","":"lua_ma:lua_ma_srvijaya_chestplate","white":"lua_ma:lua_ma_srvijaya_chestplate_white"},"lua_ma:lua_ma_srvijaya_chestplate_white":{"black":"lua_ma:lua_ma_srvijaya_chestplate_black","":"lua_ma:lua_ma_srvijaya_chestplate","white":"lua_ma:lua_ma_srvijaya_chestplate_white"},"knights:daimyo_samurai_armour_blue":{"blue":"knights:daimyo_samurai_armour_blue","red":"knights:daimyo_samurai_armour_red","white":"knights:daimyo_samurai_armour_white","black":"knights:daimyo_samurai_armour_black"},"knights:daimyo_samurai_armour_red":{"blue":"knights:daimyo_samurai_armour_blue","red":"knights:daimyo_samurai_armour_red","white":"knights:daimyo_samurai_armour_white","black":"knights:daimyo_samurai_armour_black"},"knights:daimyo_samurai_armour_white":{"blue":"knights:daimyo_samurai_armour_blue","red":"knights:daimyo_samurai_armour_red","white":"knights:daimyo_samurai_armour_white","black":"knights:daimyo_samurai_armour_black"},"knights:daimyo_samurai_armour_black":{"blue":"knights:daimyo_samurai_armour_blue","red":"knights:daimyo_samurai_armour_red","white":"knights:daimyo_samurai_armour_white","black":"knights:daimyo_samurai_armour_black"},"knights:samurai_armour_red":{"red":"knights:samurai_armour_red","black":"knights:samurai_armour_black"},"knights:samurai_armour_black":{"red":"knights:samurai_armour_red","black":"knights:samurai_armour_black"},"knights:kabuto_black":{"black":"knights:kabuto_black","red":"knights:kabuto_red"},"knights:kabuto_red":{"black":"knights:kabuto_black","red":"knights:kabuto_red"},"knights:heavy_ashigaru_armour_red":{"red":"knights:heavy_ashigaru_armour_red","black":"knights:heavy_ashigaru_armour_black"},"knights:heavy_ashigaru_armour_black":{"red":"knights:heavy_ashigaru_armour_red","black":"knights:heavy_ashigaru_armour_black"},"knights:light_ashigaru_armour_red":{"red":"knights:light_ashigaru_armour_red","black":"knights:light_ashigaru_armour_black"},"knights:light_ashigaru_armour_black":{"red":"knights:light_ashigaru_armour_red","black":"knights:light_ashigaru_armour_black"},"knights:ashigaru_armour_red":{"red":"knights:ashigaru_armour_red","black":"knights:ashigaru_armour_black"},"knights:ashigaru_armour_black":{"red":"knights:ashigaru_armour_red","black":"knights:ashigaru_armour_black"},"knights:ashigaru_leggings_red":{"red":"knights:ashigaru_leggings_red","black":"knights:ashigaru_leggings_black"},"knights:ashigaru_leggings_black":{"red":"knights:ashigaru_leggings_red","black":"knights:ashigaru_leggings_black"},"knights:samurai_leggings_black":{"black":"knights:samurai_leggings_black","red":"knights:samurai_leggings_red"},"knights:samurai_leggings_red":{"black":"knights:samurai_leggings_black","red":"knights:samurai_leggings_red"},"uc:knight_helmet":{"red":"uc:knight_helmet","white":"uc:templar_helmet"},"uc:templar_helmet":{"red":"uc:knight_helmet","white":"uc:templar_helmet"},"uc:knight_chestplate":{"red":"uc:knight_chestplate","white":"uc:templar_chestplate"},"uc:templar_chestplate":{"red":"uc:knight_chestplate","white":"uc:templar_chestplate"},"uc:knight_leggings":{"red":"uc:knight_leggings","white":"uc:templar_leggings"},"uc:templar_leggings":{"red":"uc:knight_leggings","white":"uc:templar_leggings"},"uc:knight_boots":{"red":"uc:knight_boots","white":"uc:templar_boots"},"uc:templar_boots":{"red":"uc:knight_boots","white":"uc:templar_boots"}};
const DYE_RGB = { white: [249, 255, 254], orange: [249, 128, 29], magenta: [199, 78, 189], light_blue: [58, 179, 218], yellow: [254, 216, 61], lime: [128, 199, 31],
  pink: [243, 139, 170], gray: [71, 79, 82], light_gray: [157, 157, 151], cyan: [22, 156, 156], purple: [137, 50, 184], blue: [60, 68, 170], brown: [131, 84, 50],
  green: [94, 124, 22], red: [176, 46, 38], black: [29, 29, 33] };
world.beforeEvents.playerInteractWithBlock.subscribe((e) => {
  const st = e.itemStack; if (!st || !DYE[st.typeId] || e.block?.typeId !== "minecraft:cauldron") return;
  e.cancel = true; if (!e.isFirstEvent) return;
  const p = e.player, b = e.block; system.run(() => dyeArmour(p, b));
});
function dyeArmour(p, b) {
  let fc; try { fc = b.getComponent("minecraft:fluid_container"); } catch (x) { return; }
  if (!fc || fc.fillLevel <= 0) return;
  try { if (String(fc.getFluidType()).toLowerCase() !== "water") return; } catch (x) {}
  let col = "";
  try {
    const c = fc.fluidColor, rgb = [c.red * 255, c.green * 255, c.blue * 255]; let best = 1e9;
    for (const [n, v] of Object.entries(DYE_RGB)) { const d = Math.hypot(rgb[0] - v[0], rgb[1] - v[1], rgb[2] - v[2]); if (d < best) { best = d; col = n; } }
    if (best > 40) col = "";                                    // plain water (or a mix no dye makes)
  } catch (x) { col = ""; }
  const eq = p.getComponent("minecraft:equippable"), st = eq?.getEquipment(EquipmentSlot.Mainhand); if (!st || !DYE[st.typeId]) return;
  const to = DYE[st.typeId][col]; if (!to || to === st.typeId) return;
  let n; try { n = new ItemStack(to, 1); } catch (x) { return; }
  try { const a = st.getComponent("minecraft:durability"), b2 = n.getComponent("minecraft:durability"); if (a && b2) b2.damage = Math.min(a.damage, b2.maxDurability - 1); } catch (x) {}
  try { const a = st.getComponent("minecraft:enchantable"), b2 = n.getComponent("minecraft:enchantable"); if (a && b2) b2.addEnchantments(a.getEnchantments()); } catch (x) {}
  try { if (st.nameTag) n.nameTag = st.nameTag; n.setLore(st.getLore()); } catch (x) {}
  try { eq.setEquipment(EquipmentSlot.Mainhand, n); } catch (x) { return; }
  try { fc.fillLevel = Math.max(0, fc.fillLevel - 1); } catch (x) {}
  sound(p, "cauldron.dyearmor", 1, 1);
}
// (v2.47.28, Tryoo) stunned: nothing you press does anything - no item used, nothing tapped, nothing broken - until the stun is over
world.beforeEvents.itemUse.subscribe((e) => { try { if (e.source && playerStunned(e.source)) e.cancel = true; } catch (x) {} });
world.beforeEvents.playerInteractWithBlock.subscribe((e) => { try { if (playerStunned(e.player)) e.cancel = true; } catch (x) {} });
world.beforeEvents.playerInteractWithEntity.subscribe((e) => { try { if (playerStunned(e.player)) e.cancel = true; } catch (x) {} });
world.beforeEvents.playerBreakBlock.subscribe((e) => { try { if (playerStunned(e.player)) e.cancel = true; } catch (x) {} });
// A tap on a mob also deals a plain vanilla hit; cancel it so only our moves deal damage. Executing players can't be hurt.
world.beforeEvents.entityHurt.subscribe((ev) => {
  try {
    const h = ev.hurtEntity; if (!h) return;
    if (execs.has(h.id)) { ev.cancel = true; return; }
    const sd = ev.damageSource?.damagingEntity;                            // (v2.47.87) comrades at sparring: the blow lands, no blood
    if (sd && sparOf(h) && sparOf(h) === sparOf(sd)) { ev.cancel = true; system.run(() => { try { h.dimension.playSound("item.shield.block", h.location, { volume: 0.5, pitch: 1.3 }); } catch (x) {} }); return; }
    const rl = rolls.get(h.id), cz = ev.damageSource?.cause;
    if (rl && system.currentTick <= rl.until && (cz === "entityAttack" || cz === "projectile" || cz === "fall")) { ev.cancel = true; return; }   // mid-roll
    const d = ev.damageSource?.damagingEntity;
    if (d && d.typeId === "minecraft:player" && REACT[h.typeId] && cz === "entityAttack" && (scriptHit.get(h.id) || 0) < system.currentTick && !execs.has(d.id)) {
      if ((dodging.get(h.id) || 0) > system.currentTick) { ev.cancel = true; return; }
      const k = npcReact(d, h, true);
      if (k) { ev.cancel = true; system.run(() => { if (k === "parry") npcParry(d, h); else npcRoll(d, h); }); return; }
    }
    if (d && stunned(d)) { ev.cancel = true; return; }
    if (d && d.typeId === "minecraft:player" && playerStunned(d)) { ev.cancel = true; return; }      // (v2.47.27) a stunned player deals no damage
    // (v2.47.66) a Minecraft sword fights with its combo now: its own tap no longer hurts too (the swing's blow does, when it lands)
    if (d && d.typeId === "minecraft:player" && cz === "entityAttack" && (scriptHit.get(h.id) || 0) < system.currentTick && SNS.swords.includes(mainId(d)) && lightMastered(d, lightSetOf(d, mainId(d)))) { ev.cancel = true; return; }
    // (v2.47.93, Tryoo: "the wooden ones too: the weapon's attack lands after the animation - now it counts on each tap") the tap itself
    // hurts nothing with our weapons, the wooden ones and the other packs' weapons that swing with a set: the blow lands when the swing does
    if (d && d.typeId === "minecraft:player" && cz === "entityAttack" && (scriptHit.get(h.id) || 0) < system.currentTick && swingsOwnBlow(d)) { ev.cancel = true; return; }
    if (d && d.typeId === "uc:shogun" && h.typeId === "minecraft:player" && playerStunned(h) && cz === "entityAttack") {   // (v2.47.39) the shogun's crit
      ev.damage = ev.damage * 1.75;
      system.run(() => { try { particle(h.dimension, "minecraft:critical_hit_emitter", { x: h.location.x, y: h.location.y + 1, z: h.location.z }); sound(h, "game.player.attack.strong", 0.8, 1); } catch (x) {} });
    }
    if (d && h.typeId === "minecraft:player") {          // parry
      const ps = state.get(h.id), now = system.currentTick;
      if (ps && ps.parry && ps.parry.open && !ps.parriedUntil && now <= ps.parry.start + PARRY_WINDOW) {
        ev.cancel = true; ps.parry.open = false;
        const perfect = now - ps.parry.start <= PERFECT_TICKS, dmg = ev.damage;
        system.run(() => { try { parryHit(h, d, dmg, perfect); } catch (e) {} });
        return;
      }
    }
    // (v2.47.104, Tryoo: "with a sword swung Minecraft's way, 80% of the hits are blocked by something unseen") only a weapon that swings our
    // moves waits for its own blow: a Minecraft sword or axe not yet learned (Minecraft's own swing) lands with its own tap, like Minecraft's
    if (ev.damageSource?.cause === "entityAttack" && d && d.typeId === "minecraft:player" && (held.has(d.id) || (lightSetOf(d, mainId(d)) && lightMastered(d, lightSetOf(d, mainId(d)))))) {
      if (system.currentTick <= (scriptHit.get(h.id) || -1)) { clashCheck(ev); return; }
      ev.cancel = true; return;
    }
    // (v2.47.53, Tryoo: "the machete with Minecraft's sword swing: less damage - and the same for Minecraft's own weapons") a weapon swung
    // Minecraft's way (no moves of ours) hits for half
    if (cz === "entityAttack" && d && d.typeId === "minecraft:player" && VANILLA_W(mainId(d))) ev.damage = Math.max(1, ev.damage * 0.5);
    clashCheck(ev);
  } catch (e) {}
});
function VANILLA_W(id) { return !!id && (id === "uc:machete" || id === "minecraft:trident" || /^minecraft:[a-z_]+_(sword|axe)$/.test(id)); }

world.afterEvents.entityHitEntity.subscribe((e) => { try { if (e.damagingEntity?.typeId === "minecraft:player") onAttack(e.damagingEntity); } catch (x) {} });
world.afterEvents.entityHitEntity.subscribe((e) => {          // (v2.47.60) a wooden practice blow that lands: a little XP for the real weapon
  try {
    const p = e.damagingEntity; if (p?.typeId !== "minecraft:player") return;
    const id = mainId(p); if (!id || !id.startsWith("uc:wooden_")) return;
    const w = Object.values(WEAPONS).find((x) => x.key === id.slice(10) && x.nv); if (!w) return;
    const d = sk(p, w.key); if (d.st >= 1 && d.st <= 2 && Math.random() < 0.5) gainMastery(p, w, 1);
  } catch (x) {}
});
// (v2.47.14, Tryoo) the knight rides the horse, the horse doesn't ride the knight: a ridden warhorse has no will of its own (its entity file); the
// rider steers it - at his enemy (whoever attacked the knights, the monsters he fights) at a gallop until he is in reach, otherwise a walk
// round the place now and then, the horse always facing where it goes
const horseWalk = new Map();
function riderFoe(r, h, now) {
  const a = aggro.get(r.id); if (a && a.until > now) { const p = world.getEntity(a.pid); if (ok(p) && fair(p)) return p; }
  let best, bd = 16;
  try { for (const m of h.dimension.getEntities({ location: h.location, maxDistance: 16, families: ["monster"], excludeFamilies: ["creeper"] })) {
    const d = dirTo(h, m).d; if (d < bd) { bd = d; best = m; } } } catch (x) {}
  return best;
}
const lancers = new Map();
function lanceS(r) { let L = lancers.get(r.id); if (!L) { L = { arm: "lance", swingAt: 0, seq: 0 }; lancers.set(r.id, L); } return L; }
function horseTick(now) {
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = [...p.dimension.getEntities({ type: "uc:warhorse", location: p.location, maxDistance: 64 }), ...p.dimension.getEntities({ type: "uc:samurai_steed", location: p.location, maxDistance: 64 })]; } catch (x) {}
    for (const h of list) {
      if (seen.has(h.id)) continue; seen.add(h.id);
      let r; try { r = h.getComponent("minecraft:rideable")?.getRiders()?.[0]; } catch (x) {}
      if (!r || !r.isValid || (r.typeId !== "uc:knight_lancer" && r.typeId !== "uc:mounted_samurai") || stunned(r)) continue;
      const foe = riderFoe(r, h, now); let to, sp;
      if (foe && r.typeId === "uc:mounted_samurai") {             // (v2.47.51) the mounted samurai rides in and cuts from the saddle
        const d = dirTo(h, foe), L = lanceS(r);
        if (d.d < 3.8 && now >= L.swingAt) {
          L.swingAt = now + 20;
          try { r.playAnimation("animation.uc.life.sword_swing", { blendOutTime: 0.15, controller: "uc_lsw", stopExpression: "q.anim_time >= 0.55" }); } catch (x) {}
          later(r, L, L.seq, 6, () => { if (ok(foe) && dirTo(r, foe).d < 4.2) { try { foe.applyDamage(8, { cause: "entityAttack", damagingEntity: r }); } catch (x) {} try { r.dimension.playSound("game.player.attack.strong", r.location); } catch (x) {} } });
        }
        if (d.d < 2.6) { faceTo(h, foe); continue; }
        to = foe.location; sp = d.d > 7 ? 0.16 : 0.09;
        const dx = to.x - h.location.x, dz = to.z - h.location.z, l = Math.hypot(dx, dz) || 1;
        try { h.setRotation({ x: 0, y: Math.atan2(-dx, dz) * 180 / Math.PI }); } catch (x) {}
        try { const v = h.getVelocity(); if (Math.hypot(v.x, v.z) < sp * 4) h.applyImpulse({ x: dx / l * sp, y: 0, z: dz / l * sp }); } catch (x) {}
        continue;
      }
      // (v2.47.38, Tryoo: "the rider chases the shogun but never attacks, and only charges") from afar the lance and a charge; close, the
      // Steel Sword drawn and swung - at any foe, not only at you
      if (foe) {
        const d = dirTo(h, foe), L = lanceS(r);
        if (d.d < 4.5) {
          if (L.arm !== "sword") { L.arm = "sword"; try { r.triggerEvent("uc:w_sword"); } catch (x) {} }
          faceTo(h, foe); horseWalk.delete(h.id);
          if (now >= L.swingAt && d.d < 3.6) {
            L.swingAt = now + 22;
            try { r.playAnimation("animation.uc.life.sword_swing", { blendOutTime: 0.15, controller: "uc_lsw", stopExpression: "q.anim_time >= 0.55" }); } catch (x) {}
            later(r, L, L.seq, 6, () => { if (ok(foe) && dirTo(r, foe).d < 4.2) { try { foe.applyDamage(8, { cause: "entityAttack", damagingEntity: r }); } catch (x) {} try { r.dimension.playSound("game.player.attack.strong", r.location); } catch (x) {} } });
          }
          if (d.d < 2.4) continue;
          to = foe.location; sp = 0.05;
        } else {
          if (L.arm !== "lance") { L.arm = "lance"; try { r.triggerEvent("uc:w_lance"); } catch (x) {} }
          to = foe.location; sp = d.d > 7 ? 0.2 : 0.11;                       // a gallop from afar: the charge
          if (d.d < 6.5 && d.d > 4.5 && now >= (L.lanceAt || 0) && !foe.typeId.startsWith("minecraft:player")) {
            L.lanceAt = now + 40; try { foe.applyDamage(11, { cause: "entityAttack", damagingEntity: r }); foe.applyKnockback({ x: d.x, z: d.z }, 0.35); } catch (x) {}
          }
        }
      }
      else {
        let w = horseWalk.get(h.id);
        if (!w || now > w.until) {
          w = Math.random() < 0.35 ? { to: { x: h.location.x + (Math.random() - 0.5) * 20, y: h.location.y, z: h.location.z + (Math.random() - 0.5) * 20 }, until: now + 100 } : { to: null, until: now + 80 };
          horseWalk.set(h.id, w);
        }
        if (!w.to) continue;
        to = w.to; sp = 0.045;
      }
      const dx = to.x - h.location.x, dz = to.z - h.location.z, l = Math.hypot(dx, dz);
      if (l < 1.5) { if (!foe) horseWalk.set(h.id, { to: null, until: now + 80 }); continue; }
      try { h.setRotation({ x: 0, y: Math.atan2(-dx, dz) * 180 / Math.PI }); } catch (x) {}
      try { const v = h.getVelocity(); if (Math.hypot(v.x, v.z) < sp * 4) h.applyImpulse({ x: dx / l * sp, y: 0, z: dz / l * sp }); } catch (x) {}
    }
  }
}
system.runInterval(() => horseTick(system.currentTick), 2);
// (v2.47.13, Tryoo) Immersive Combat's idle poses (its code, light_moves.py has its animations): tap sneak while standing still to step through
// the 12 poses of your weapon's type (its pose sound); a 13th tap goes back to the weapon's usual stance. With our own weapons the crouch is
// the parry, so there the tap counts while the weapon is sheathed. The pose plays while you stand idle, and stops as you move, crouch or attack.
const POSESET = {"katana": "katana", "nodachi": "odachi", "longsword": "greatsword", "arming_sword": "sword", "machete": "saber", "hatchet": "axe", "naginata": "spear", "lance": "spear", "yari": "spear", "fang": "dual_blade", "kunai": "daggers", "rondel": "daggers", "tanto": "daggers", "halberd": "halberd", "axe": "axe", "mace": "mace", "heavy_hammer": "heavy_hammer", "sword": "sword", "long_sword": "long_sword", "rapier": "rapier", "staff": "staff", "sword_and_shield": "sword_and_shield", "gaunlet": "gaunlet"};
const idlePose = new Map(), posePlaying = new Map();
// (v2.47.62, Tryoo: "when the weapon is sheathed and I crouch to change the pose, first it shows the draw, then that pose; if I walk or attack
// it goes to the weapon's own idle, and the pose resets completely") with our weapons: standing still, sheathed, a crouch tap draws the
// weapon and then takes the first pose; while you hold a pose each crouch tap is the next one (12, then round again) - not a parry. Walking,
// attacking, rolling, swapping or sheathing ends it: the weapon's own stance comes back and the next time starts again at the first pose.
function poseEnd(p, s) {
  if (!s.posing && !idlePose.get(p.id)) return;
  s.posing = false; idlePose.delete(p.id);
  if (posePlaying.has(p.id)) { posePlaying.delete(p.id); unpose(p, "uc_icrpose"); }
}
function poseTick(p, now) {
  let id; try { id = p.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand)?.typeId; } catch (e) { return; }
  const w = id ? WEAPONS[id] : undefined, lset = id ? lightSetOf(p, id) : undefined, set = POSESET[w ? w.key : lset];
  const s = S(p);
  let sn = false, mv = false, gr = true;
  try { sn = p.isSneaking === true; gr = p.isOnGround; const v = p.getVelocity(); mv = Math.hypot(v.x, v.z) > 0.03 || Math.abs(v.y) > 0.1; } catch (e) {}
  const ls = lightS.get(p.id), busy = (w && now < Math.max(s.busy || 0, s.endAt || 0)) || (ls && now < ls.until) || execs.has(p.id);
  const was = s.poseSneak || false; s.poseSneak = sn; const tap = sn && !was;
  const who = w ? w.key : id;                                                              // a weapon's own versions (sheathed, drawn ...) are the same weapon
  if (s.poseItem !== who) poseEnd(p, s);
  s.poseItem = who;
  if (!set) { poseEnd(p, s); return; }
  if (w) {
    if (s.posing && (mv || s.last !== s.poseLast || s.parry || s.dash || (!s.drawn && now >= (s.busy || 0)))) { poseEnd(p, s); return; }
    if (tap && !mv && gr) {
      if (!s.posing && !s.drawn && !busy && stageOf(p, w) >= 1 && !s.parry && !s.dash) {     // sheathed: draw, then the first pose
        drawWeapon(p, w, s, now, false); s.posing = true; s.poseLast = s.last; idlePose.set(p.id, 1); posePlaying.delete(p.id);
        sound(p, "uc.icr_pose", 1, 1);
      } else if (s.posing && s.drawn && !busy) {                                             // posing: the next pose
        idlePose.set(p.id, (idlePose.get(p.id) || 0) % 12 + 1); posePlaying.delete(p.id); sound(p, "uc.icr_pose", 1, 1);
      }
    }
  } else {                                                                                 // other weapons (no sheath): a tap is the next pose
    if (mv || (ls && now < ls.until)) { poseEnd(p, s); return; }
    if (tap && gr && !busy) { idlePose.set(p.id, (idlePose.get(p.id) || 0) % 12 + 1); posePlaying.delete(p.id); sound(p, "uc.icr_pose", 1, 1); }
  }
  const k = idlePose.get(p.id) || 0;
  const idle = !mv && gr && !sn && !busy && (!w || s.drawn);
  if (!idle || !k) { if (sn) posePlaying.delete(p.id); return; }
  const key = set + ":" + k + ":" + id;
  if (posePlaying.get(p.id) === key) return;
  posePlaying.set(p.id, key);
  try { p.playAnimation(`animation.uc.icr_idle.${set}.${k}`, { controller: "uc_icrpose", blendOutTime: 0.25,
        stopExpression: `q.ground_speed > 0.4 || q.is_sneaking || v.attack_time > 0 || q.is_using_item || !q.is_item_name_any('slot.weapon.mainhand', 0, '${id}')` }); } catch (e) {}
}
system.runInterval(() => { const now = system.currentTick; for (const p of world.getAllPlayers()) poseTick(p, now); }, 2);
// (v2.47.13, Tryoo) Immersive Combat's weapon clash (its code): two fighters striking each other within 5 ticks clash - the second blow is
// stopped, the parry ring sounds, and the heavier blow wins: its striker deals the difference (x1.2) and staggers the other
const recentHits = new Map(), CLASH_WINDOW_TICKS = 5;
function clashCheck(ev) {
  const h = ev.hurtEntity, a = ev.damageSource?.damagingEntity;
  if (!a || !h || ev.damageSource.cause !== "entityAttack") return;
  const now = system.currentTick, prev = recentHits.get(h.id);
  if (prev && prev.target === a.id && now - prev.tick <= CLASH_WINDOW_TICKS) {
    ev.cancel = true; recentHits.delete(h.id);
    const first = prev.damage, second = ev.damage;
    system.run(() => { try { sound(a, "uc.parry", 1, 1); particle(a.dimension, "uc:parry", { x: (a.location.x + h.location.x) / 2, y: a.location.y + 1.2, z: (a.location.z + h.location.z) / 2 }); } catch (e) {} });
    if (first === second) return;
    const loser = first > second ? a : h, bonus = Math.abs(first - second) * 1.2;
    system.run(() => { try { if (!loser.isValid) return; loser.applyDamage(bonus, { cause: "override" }); if (loser.typeId !== "minecraft:player") stunAdd(loser, Math.round(bonus * 2)); } catch (e) {} });
    return;
  }
  recentHits.set(a.id, { target: h.id, damage: ev.damage, tick: now });
}
// (v2.47.13, Tryoo) a soldier who finds an enemy calls the soldiers near him: they come to the fight (uc:alert_* - their entity files)
const FACTION = { "uc:knight": "k", "uc:knight_lancer": "k", "uc:knight_archer": "k", "uc:kingdom_commander": "k", "uc:kingdom_warrior": "k",
                  "uc:bandit": "b", "uc:shogun": "s", "uc:samurai": "s", "uc:ninja": "s", "uc:ashigaru": "s",
                  "uc:assassin": "k", "uc:town_guard": "k", "uc:royal_guard": "k", "uc:royal_knight": "k", "uc:prince_tutor": "k", "uc:undead_soldier": "u", "uc:undead_spearman": "u", "uc:zombie_warrior": "u", "uc:plague_zombie": "u", "uc:ghoul": "u" };
const alerted = new Map();
function callAllies(e, foe) {
  try {
    const f = FACTION[e?.typeId]; if (!f || !foe || !foe.isValid || FACTION[foe.typeId] === f) return;
    if (foe.typeId === "minecraft:player") { try { if (String(foe.getGameMode()).toLowerCase() === "creative") return; } catch (x) {} }
    const now = system.currentTick, ev = foe.typeId === "minecraft:player" ? "uc:alert_player" : "uc:alert_mob";
    for (const a of e.dimension.getEntities({ location: e.location, maxDistance: 24, excludeTypes: ["minecraft:item"] })) {
      if (a.id === e.id || FACTION[a.typeId] !== f || (alerted.get(a.id) || 0) > now) continue;
      alerted.set(a.id, now + 300);
      try { a.triggerEvent(ev); } catch (x) { continue; }
      system.runTimeout(() => { try { if (a.isValid) a.triggerEvent("uc:alert_off"); } catch (x) {} alerted.delete(a.id); }, 300);
    }
  } catch (x) {}
}
// (v2.47.92, Tryoo: "why are the guards not attacking the bandit") a guard held at his post (a pose, the court's stillness) or at his work
// did not stir for an outlaw in the castle: now every soldier within 20 of a bandit or a monster in the kingdom drops what he is at and goes
// for it, seen or not (the alarm passes off after 15 s, as a call to arms does)
const KWATCH = ["bandit", "monster", "illager", "barbarian", "nomad"];
system.runInterval(() => {
  const now = system.currentTick, done = new Set();
  for (const p of world.getAllPlayers()) {
    if (!inCastle(p.location)) continue;
    let foes = [];
    for (const f of KWATCH) { try { foes.push(...p.dimension.getEntities({ location: p.location, maxDistance: 56, families: [f] })); } catch (x) {} }
    for (const foe of foes) {
      if (done.has(foe.id)) continue; done.add(foe.id);
      try { if (foe.matches({ families: ["kingdom"] }) || foe.matches({ families: ["creeper"] }) || !inCastle(foe.location)) continue; } catch (x) { continue; }
      for (const g of kMil(foe.dimension, foe.location, 20)) {
        if ((alerted.get(g.id) || 0) > now || sparOf(g)) continue;
        try { if (g.target) continue; } catch (x) {}
        alerted.set(g.id, now + 300);
        try { g.removeEffect("slowness"); g.triggerEvent("uc:alert_mob"); } catch (x) { continue; }
        system.runTimeout(() => { try { if (g.isValid) g.triggerEvent("uc:alert_off"); } catch (x) {} alerted.delete(g.id); }, 300);
      }
    }
  }
}, 20);
world.afterEvents.entityHurt.subscribe((e) => { const d = e.damageSource?.damagingEntity; if (d && FACTION[e.hurtEntity?.typeId] && !(sparOf(d) && sparOf(d) === sparOf(e.hurtEntity))) callAllies(e.hurtEntity, d); });
world.afterEvents.entityHitEntity.subscribe((e) => { if (FACTION[e.damagingEntity?.typeId] && !(sparOf(e.damagingEntity) && sparOf(e.damagingEntity) === sparOf(e.hitEntity))) callAllies(e.damagingEntity, e.hitEntity); });
// (v2.47.9, Tryoo) the NPCs' swings carry them forward too, by their weapon's weight (riders and archers' arrows aside)
const NPC_STEP = { "uc:bandit": 0.45, "uc:knight": 0.5, "uc:kingdom_warrior": 0.5, "uc:kingdom_commander": 0.6, "uc:shogun": 0.6, "uc:samurai": 0.55,
                   "uc:ninja": 0.5, "uc:knight_archer": 0.35, "uc:ashigaru": 0.35,
                   "uc:assassin": 0.5, "uc:undead_soldier": 0.4, "uc:undead_spearman": 0.4, "uc:zombie_warrior": 0.55, "uc:plague_zombie": 0.35, "uc:ghoul": 0.45 };
world.afterEvents.entityHitEntity.subscribe((e) => {
  try {
    const m = e.damagingEntity, k = m && NPC_STEP[m.typeId]; if (!k) return;
    if (m.getComponent("minecraft:riding")?.entityRidingOn) return;
    const t = e.hitEntity, dx = t.location.x - m.location.x, dz = t.location.z - m.location.z, d = Math.hypot(dx, dz);
    if (d < 0.01 || d < 1.1) return;                                 // already pressed against it
    m.applyKnockback({ x: dx / d * k, z: dz / d * k }, 0);
  } catch (x) {}
});
world.afterEvents.entityHitBlock.subscribe((e) => { try { if (e.damagingEntity?.typeId === "minecraft:player") onAttack(e.damagingEntity); } catch (x) {} });
try { world.afterEvents.playerSwingStart?.subscribe?.((e) => { try { if (e.swingSource === undefined || e.swingSource === "Attack") onAttack(e.player); } catch (x) {} }); } catch (e) {}
world.afterEvents.itemUse.subscribe((e) => { try { onUse(e.source); } catch (x) {} });
world.afterEvents.itemStartUse.subscribe((e) => { try { onUse(e.source); } catch (x) {} });
world.afterEvents.playerSpawn.subscribe((e) => { try { lock(e.player, false); applyCam(e.player); hp80(e.player, true); const pl = e.player; system.runTimeout(() => applyCam(pl), 40); } catch (x) {} });
// ------------------------------------------------------------------ camera: true first person (resource pack) or over-the-right-shoulder third person.
// Double-tap crouch switches between them; your choice is remembered. After a cinematic the camera returns to it.
const CAM = new Map();
// View Settings item. Minecraft Default, or the Custom Camera: its first person (your body, camera in your head) and its third person
// (over the right shoulder) are one mode - tap the item to switch between them, crouch + tap for the menu.
// (Add-ons can't see Minecraft's own perspective button, so the item does that switch.)
// (v2.47.99, Tryoo: "remove the custom first / third person camera from our addon") Minecraft's own camera only; after one of our
// cinematics (or the push-ups' side view) the camera simply goes back to it
function camMode(p) { return 0; }
function applyCam(p) { if (!ok(p) || pushS.has(p.id)) return; noCross.delete(p.id); }
function fpHead(p, on) {}
const camLift = new Map();
// (v2.47.92, Tryoo: "the guards are inside each other when they spawn") the ones a marker brought (a squad, a guard by another) are set
// apart, each on a free standing place beside the first, none in a wall
function freeStand(dim, x, y, z) {
  try {
    const f = dim.getBlock({ x, y, z }), h = dim.getBlock({ x, y: y + 1, z }), u = dim.getBlock({ x, y: y - 1, z });
    return !!f && !!h && !!u && (f.isAir || f.typeId.endsWith("carpet")) && h.isAir && !u.isAir && !u.isLiquid;
  } catch (x) { return false; }
}
function spreadOut(dim, at) {
  let near = [];
  try { near = dim.getEntities({ location: at, maxDistance: 1.4, families: ["humanoid"] }).filter((e) => e.typeId !== "minecraft:player" && !e.getComponent("minecraft:riding")?.entityRidingOn); } catch (x) { return; }
  if (near.length < 2) return;
  const bx = Math.floor(at.x), by = Math.floor(at.y), bz = Math.floor(at.z), taken = new Set([`${bx},${bz}`]);
  const ring = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1], [2, 0], [-2, 0], [0, 2], [0, -2], [2, 1], [-2, -1], [1, 2], [-1, -2]];
  for (const e of near.slice(1)) {
    for (const [dx, dz] of ring) {
      const k = `${bx + dx},${bz + dz}`; if (taken.has(k)) continue;
      let y = null; for (const dy of [0, 1, -1]) if (freeStand(dim, bx + dx, by + dy, bz + dz)) { y = by + dy; break; }
      if (y === null) continue;
      taken.add(k); try { e.teleport({ x: bx + dx + 0.5, y, z: bz + dz + 0.5 }); } catch (x) {} break;
    }
  }
}
// structures: invisible one-time markers spawn their people when the chunk is loaded (natural spawning never happens next to you)
system.beforeEvents.startup.subscribe((ev) => {
  const VANILLA = { villager: "minecraft:villager_v2" };
  const go = (e) => {
    const b = e.block, k = b.typeId.slice("uc:spawn_".length), at = { x: b.location.x + 0.5, y: b.location.y, z: b.location.z + 0.5 }, dim = e.dimension ?? b.dimension;
    if (k === "fallen" || k === "fallen_cave") { const l = b.location; try { b.setType("minecraft:air"); } catch (x) {} layFallen(dim, l, k === "fallen_cave"); return; }
    if (k.startsWith("ground_")) { const l = b.location; try { b.setType("minecraft:dirt"); } catch (x) {} bedIn(dim, l.x, l.y + 1, l.z, Number(k.slice(7))); return; }
    if (k === "kingdom_a" || k === "kingdom_b") { const l = b.location; try { b.setType("minecraft:air"); } catch (x) {} kingdomMark(dim, k.slice(-1), l); return; }
    if (k === "jail" || k === "jail_exit") { const l = b.location; try { b.setType("minecraft:air"); } catch (x) {} jailNote(dim, l, k === "jail_exit"); return; }   // (v2.47.70) the kingdom's lock-up
    try { b.setType("minecraft:air"); } catch (x) {}
    system.runTimeout(() => spreadOut(dim, at), 4);          // (v2.47.92) no two of them standing in each other
    if (k === "squad") { musterSquad(dim, at); return; }   // (v2.47.6) a kingdom squad: a commander and his three warriors
    if (k === "vault_guard" || k === "prison_guard" || k === "drill_sword" || k === "drill_archer" || k === "stable_horse" || k === "drill_post" || k === "medic") { castleMan(dim, at, k); return; }   // (v2.47.85/87)
    if (SHOP_TITLES[k]) {                                  // a shopkeeper: one entity, its trade and look set by event
      try { const m = dim.spawnEntity("uc:shopkeeper", at); m.triggerEvent("uc:as_" + k); m.nameTag = SHOP_TITLES[k]; } catch (x) {}
      return;
    }
    try { const m = dim.spawnEntity(VANILLA[k] ?? "uc:" + k, at); m.addTag("uc_placed"); keep(m); if (POSTK.has(k)) postGuard(m); } catch (x) {}
  };
  try { ev.blockComponentRegistry.registerCustomComponent("uc:spawner", { onTick: go, onRandomTick: go }); } catch (x) {}
  try { ev.blockComponentRegistry.registerCustomComponent("uc:corpse", { onTick: (e) => corpseTick(e) }); } catch (x) {}
  // (v2.47.39, Tryoo) the crops (crops.py): grow a stage now and then; bone meal pushes one or two stages; off the farmland they pop
  const grow = (b, n) => { try { const g = b.permutation.getState("uc:growth"); if (g >= 3) return false; b.setPermutation(b.permutation.withState("uc:growth", Math.min(3, g + n))); return true; } catch (x) { return false; } };
  try { ev.blockComponentRegistry.registerCustomComponent("uc:crop", {
    onRandomTick: (e) => { try { const below = e.block.below(); if (below && below.typeId !== "minecraft:farmland") { e.dimension.runCommand(`setblock ${e.block.location.x} ${e.block.location.y} ${e.block.location.z} air destroy`); return; } } catch (x) {} if (Math.random() < 0.3) grow(e.block, 1); },
    onPlayerInteract: (e) => {
      const p = e.player; let inv, it; try { inv = p.getComponent("minecraft:inventory").container; it = inv.getItem(p.selectedSlotIndex); } catch (x) { return; }
      if (it?.typeId !== "minecraft:bone_meal" || !grow(e.block, 1 + Math.floor(Math.random() * 2))) return;
      try { const l = e.block.location; e.dimension.spawnParticle("minecraft:crop_growth_emitter", { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }); } catch (x) {}
      try { let gm = String(p.getGameMode()).toLowerCase(); if (gm !== "creative") { if (it.amount > 1) { it.amount -= 1; inv.setItem(p.selectedSlotIndex, it); } else inv.setItem(p.selectedSlotIndex); } } catch (x) {}
    } }); } catch (x) {}
  try { ev.blockComponentRegistry.registerCustomComponent("uc:site", { onTick: (e) => siteTick(e) }); } catch (x) {}
  try { ev.blockComponentRegistry.registerCustomComponent("uc:mse_cmd", { onTick: (e) => mseTick(e) }); } catch (x) {}
  try {                                                    // sleeping mat: rest on it to make it your spawn point
    ev.blockComponentRegistry.registerCustomComponent("uc:sleeping_mat", { onPlayerInteract: (e) => {
      const p = e.player, l = e.block.location; if (!p) return;
      try { p.setSpawnPoint({ dimension: e.block.dimension, x: l.x + 0.5, y: l.y + 0.2, z: l.z + 0.5 }); p.sendMessage("§7You rest on the sleeping mat. §fSpawn point set."); } catch (x) {}
    } });
  } catch (x) {}
  try { ev.blockComponentRegistry.registerCustomComponent("uc:throne_seat", { onPlayerInteract: (e) => throneSit(e.player, e.block) }); } catch (x) {}   // (v2.47.72) use the throne to sit on it
  try { ev.blockComponentRegistry.registerCustomComponent("uc:table", { onPlayerInteract: (e) => tableCloth(e.player, e.block) }); } catch (x) {}   // (v2.47.84) a carpet lays a cloth on it
  try { ev.blockComponentRegistry.registerCustomComponent("uc:rack", { onTick: (e) => rackStock(e.block) }); } catch (x) {}   // (v2.47.85) the castle's racks: their weapons
  try { ev.blockComponentRegistry.registerCustomComponent("uc:rack2", { onTick: (e) => rkStock(e.block) }); } catch (x) {}  // (v2.47.111) the castle's sword racks
});
world.afterEvents.playerLeave.subscribe((e) => { CAM.delete(e.playerId); });
// the Medieval Structures Add-On's chest loot counts on this scoreboard (mse_import.py)
world.afterEvents.worldLoad?.subscribe?.(() => { system.run(() => { try { if (!world.scoreboard.getObjective("cc_mse25_rnd_chest")) world.scoreboard.addObjective("cc_mse25_rnd_chest"); } catch (e) {} }); });
// ------------------------------------------------------------------ (v2.47.84, Tryoo) the big pieces: the red banner (3 x 4) and the katana racks
// (3 x 2) - you place one, the rest of it is laid round it (each part its slice of the model); break any part and the whole goes (one drops)
const BIG = {"uc:banner_stand": [[0, 0], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1], [-1, 2], [0, 2], [1, 2], [-1, 3], [0, 3], [1, 3]], "uc:katana_rack": [[0, 0]], "uc:katana_rack_wall": [[0, 0]]};
const RIGHT = { north: [1, 0], west: [0, -1], south: [-1, 0], east: [0, 1] };      // a block's own +x in the world, by the way it faces
function bigCells(id, face, at, part) {
  const P = BIG[id], r = RIGHT[face] ?? [1, 0], [c0, r0] = P[part] ?? [0, 0];
  return P.map(([c, rw], i) => ({ i, x: at.x + (c - c0) * r[0], y: at.y + (rw - r0), z: at.z + (c - c0) * r[1] }));
}
world.afterEvents.playerPlaceBlock.subscribe((e) => {
  const b = e.block, id = b?.typeId; if (!BIG[id]) return;
  let face = "north"; try { face = b.permutation.getState("minecraft:cardinal_direction") || "north"; } catch (x) {}
  const cells = bigCells(id, face, b.location, 0), dim = b.dimension;
  const free = cells.every((c) => { if (c.i === 0) return true; try { const q = dim.getBlock(c); return !!q && (q.isAir || q.isLiquid || q.typeId === "minecraft:short_grass" || q.typeId === "minecraft:tall_grass" || q.typeId === "minecraft:snow_layer"); } catch (x) { return false; } });
  if (!free) {
    try { b.setType("minecraft:air"); } catch (x) {}
    try { if (String(e.player.getGameMode()).toLowerCase() !== "creative") e.player.getComponent("minecraft:inventory").container.addItem(new ItemStack(id, 1)); } catch (x) {}
    try { e.player.sendMessage(`§7Not enough room here: it needs ${Math.max(...BIG[id].map((q) => q[0])) - Math.min(...BIG[id].map((q) => q[0])) + 1} wide and ${Math.max(...BIG[id].map((q) => q[1])) + 1} tall.`); } catch (x) {}
    return;
  }
  for (const c of cells) { if (c.i === 0) continue; try { dim.getBlock(c)?.setPermutation(BlockPermutation.resolve(id, { "uc:part": c.i, "minecraft:cardinal_direction": face })); } catch (x) {} }
  if (RACKS[id]) { try { b.setPermutation(b.permutation.withState("uc:stocked", true)); } catch (x) {} }   // yours comes empty
});
world.afterEvents.playerBreakBlock.subscribe((e) => {
  const pm = e.brokenBlockPermutation, id = pm?.type?.id; if (!BIG[id]) return;
  let face = "north", part = 0; try { face = pm.getState("minecraft:cardinal_direction") || "north"; part = pm.getState("uc:part") ?? 0; } catch (x) {}
  const l = e.block.location, P = BIG[id], r = RIGHT[face] ?? [1, 0], [c0, r0] = P[part] ?? [0, 0];
  const at = { x: l.x - c0 * r[0], y: l.y - r0, z: l.z - c0 * r[1] };       // part 0 sits at column 0, row 0
  if (RACKS[id]) rackEmpty(e.dimension, { at, face, id });
  for (const c of bigCells(id, face, at, 0)) {
    if (c.x === l.x && c.y === l.y && c.z === l.z) continue;
    try { const q = e.dimension.getBlock(c); if (q?.typeId === id) q.setType("minecraft:air"); } catch (x) {}
  }
  if (part !== 0) {                                                         // the part you broke drops nothing: the banner / rack itself comes back
    try { if (String(e.player.getGameMode()).toLowerCase() !== "creative") e.dimension.spawnItem(new ItemStack(id, 1), { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }); } catch (x) {}
  }
});
// ------------------------------------------------------------------ (v2.47.84, Tryoo: "the tables not connected, so many legs - only the corners")
// tables side by side join (uc:n / uc:e / uc:s / uc:w): set when one is placed or broken next to them (the kingdom's are set when it is built)
const TSIDE = [["uc:n", 0, -1], ["uc:e", 1, 0], ["uc:s", 0, 1], ["uc:w", -1, 0]];
function tableJoin(dim, l) {
  let b; try { b = dim.getBlock(l); } catch (x) { return; }
  if (b?.typeId !== "uc:table") return;
  let pm = b.permutation;
  for (const [k, dx, dz] of TSIDE) { let n = false; try { n = dim.getBlock({ x: l.x + dx, y: l.y, z: l.z + dz })?.typeId === "uc:table"; } catch (x) {} try { pm = pm.withState(k, n); } catch (x) {} }
  try { b.setPermutation(pm); } catch (x) {}
}
function tablesRound(dim, l) { tableJoin(dim, l); for (const [, dx, dz] of TSIDE) tableJoin(dim, { x: l.x + dx, y: l.y, z: l.z + dz }); }
world.afterEvents.playerPlaceBlock.subscribe((e) => { if (e.block?.typeId === "uc:table") tablesRound(e.block.dimension, e.block.location); });
world.afterEvents.playerBreakBlock.subscribe((e) => {
  const pm = e.brokenBlockPermutation; if (pm?.type?.id !== "uc:table") return;
  tablesRound(e.dimension, e.block.location);
  const c = clothOf(pm);
  if (c > 0) { try { if (String(e.player.getGameMode()).toLowerCase() !== "creative") e.dimension.spawnItem(new ItemStack(`minecraft:${WOOLC[c - 1]}_carpet`, 1), { x: e.block.location.x + 0.5, y: e.block.location.y + 0.8, z: e.block.location.z + 0.5 }); } catch (x) {} }
});
// (Tryoo: "the red carpet on the tables not showing") use a carpet on a table: a cloth of its colour; shears take it off
// the cloth: uc:clothed says one is laid, uc:cloth (0-15) its colour; here 0 = none, 1-16 = colour + 1
function clothOf(pm) { try { return pm.getState("uc:clothed") ? (pm.getState("uc:cloth") ?? 0) + 1 : 0; } catch (x) { return 0; } }
function withCloth(pm, c) { return c > 0 ? pm.withState("uc:clothed", true).withState("uc:cloth", c - 1) : pm.withState("uc:clothed", false); }
const WOOLC = ["white", "orange", "magenta", "light_blue", "yellow", "lime", "pink", "gray", "light_gray", "cyan", "purple", "blue", "brown", "green", "red", "black"];
function tableCloth(p, b) {
  if (!p || !b) return;
  let inv, it, slot; try { inv = p.getComponent("minecraft:inventory").container; slot = p.selectedSlotIndex; it = inv.getItem(slot); } catch (x) { return; }
  const id = it?.typeId ?? "", cur = clothOf(b.permutation);
  const cr = String(p.getGameMode()).toLowerCase() === "creative";
  if (id.endsWith("_carpet")) {
    const c = WOOLC.indexOf(id.slice(10, -7)) + 1; if (c <= 0 || c === cur) return;
    try { b.setPermutation(withCloth(b.permutation, c)); } catch (x) { return; }
    try { b.dimension.playSound("dig.cloth", b.location, { volume: 0.8 }); } catch (x) {}
    if (!cr) { try { if (it.amount > 1) { it.amount -= 1; inv.setItem(slot, it); } else inv.setItem(slot); } catch (x) {} }
    if (cur > 0 && !cr) { try { b.dimension.spawnItem(new ItemStack(`minecraft:${WOOLC[cur - 1]}_carpet`, 1), { x: b.location.x + 0.5, y: b.location.y + 1.1, z: b.location.z + 0.5 }); } catch (x) {} }
    return;
  }
  if (id === "minecraft:shears" && cur > 0) {
    try { b.setPermutation(withCloth(b.permutation, 0)); } catch (x) { return; }
    try { b.dimension.playSound("mob.sheep.shear", b.location, { volume: 0.7 }); } catch (x) {}
    if (!cr) { try { b.dimension.spawnItem(new ItemStack(`minecraft:${WOOLC[cur - 1]}_carpet`, 1), { x: b.location.x + 0.5, y: b.location.y + 1.1, z: b.location.z + 0.5 }); } catch (x) {} }
  }
}
// ------------------------------------------------------------------ (v2.47.85, Tryoo: "add real weapons on the weapon rack - I can take or
// place the weapons, in the slot I want: use to put it, use to take it out") six slots along the rack; each weapon stood in it by an unseen
// holder (castle_life.py) carrying the very item. Use a weapon on the slot you point at to stand it there; use the slot, or the weapon, to take
// it back. The castle's racks are stocked once, when first loaded; a rack you place comes empty; break a rack and its weapons fall out.
// (v2.47.92, Tryoo: "the weapon rack: when I put the weapons in, show it at once - now it shows as an entity that turns and then sits there, I
// don't want that turning; the racks inside the warriors' house: different soldiers' and warriors' weapons in them - ours, the bow, vanilla,
// the RPG weapons, even other addons' weapons; and make a katana and odachi rack, a different rack for those two") the holder is born already
// facing the rack (no turn) with the weapon in its hand the same tick; a castle rack is stocked with a mix of weapons; uc:katana_rack (bigblocks.py)
// stands katanas and odachis (nodachi) only, four of them, in their own lacquered stand
// (v2.47.93, Tryoo: "this is the katana rack [a photo: a black lacquered stand, a katana lying across it] - and make it for the wall too,
// without the stand, and the same for the weapon rack") the katana rack lays its one blade across its two arms (lay); on the wall: the same
// arms on the wall, the blade a little nearer the wall (back, in blocks); the weapon rack on the wall stands its six as the floor one does
// (v2.47.111, Tryoo: "remove the weapon rack completely, all its code - and don't change the katana rack") only the katana racks here, as they
// were in v2.47.109; the new racks (sword, bow, spear, shield) are further down
const RACK_K = { slots: [0], lay: true, ok: (it) => bladeOfJapan(it), hint: "§7Only a katana or an odachi lies on this rack." };
const RACKS = { "uc:katana_rack": RACK_K, "uc:katana_rack_wall": { ...RACK_K, back: 0.12 } };
const JP = /(katana|odachi|nodachi|tachi|uchigatana|wakizashi)/;
function bladeOfJapan(it) {
  if (!it) return false; const w = WEAPONS[it.typeId];
  if (w) return w.key === "katana" || w.key === "nodachi";
  return JP.test(it.typeId) && !/(spawn_egg|sheath|scabbard)/.test(it.typeId);
}
let RACK_POOL = null;
function rackPools() {
  if (RACK_POOL) return RACK_POOL;
  const ours = new Set(), jp = new Set();
  for (const w of Object.values(WEAPONS)) {
    if (!w?.id || /wood|training|practice/.test(w.id)) continue;
    const jpw = w.key === "katana" || w.key === "nodachi";
    let real = false; try { real = !!ItemTypes.get(w.id); } catch (x) {}
    if (!real) continue;
    if (jpw) jp.add(w.id); else ours.add(w.id);       // (v2.47.94, Tryoo: no katana or odachi in the kingdom's weapon racks)
  }
  let all = []; try { all = ItemTypes.getAll().map((q) => q.id); } catch (x) {}
  const ARMS = /(sword|blade|katana|odachi|axe|spear|lance|halberd|mace|hammer|dagger|knife|bow|scythe|glaive|saber|sabre|rapier|club|pike|trident|claymore|cleaver|naginata|yari|flail|warhammer|falchion|scimitar|cutlass|estoc|zweihander|longsword|greatsword)/;
  const NOT = /(spawn_egg|_block|_ore|ingot|pickaxe|template|upgrade|helmet|chestplate|leggings|boots|string|arrow|scroll|book|shard|fragment|nugget|_ms_|_atk|_iai|_dash|drawing|sheathing|_exec|_n\d|_spawn|banner|sign|bowl|elbow|rainbow|axolotl|plank|log|wood|stair|slab|fence|door|bucket|_hilt|_handle|_head|_part|_mold|_cast|_frame|_icon|_display)/;
  for (const id of all) {
    if (id.startsWith("minecraft:") || ours.has(id) || !ARMS.test(id) || NOT.test(id)) continue;
    if (id.startsWith("uc:") && !WEAPONS[id]) continue;                 // our own in-between items stay out
    if (WEAPONS[id]) continue;
    if (JP.test(id)) jp.add(id);
  }
  RACK_POOL = { jp: [...jp] };
  return RACK_POOL;
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function rackPick(used) {
  const P = rackPools();
  for (let n = 0; n < 12; n++) { const q = pick(P.jp); if (q && !used.has(q)) { used.add(q); return q; } }
  return "uc:katana";
}
function rackOf(b) {
  let face = "north", part = 0; try { face = b.permutation.getState("minecraft:cardinal_direction") || "north"; part = b.permutation.getState("uc:part") ?? 0; } catch (x) {}
  const id = b.typeId, P = BIG[id], r = RIGHT[face] ?? [1, 0], [c0, r0] = P[part] ?? [0, 0], l = b.location;
  return { at: { x: l.x - c0 * r[0], y: l.y - r0, z: l.z - c0 * r[1] }, face, col: c0, id };
}
function rackSlots(o) { return (RACKS[o.id] ?? RACK_K).slots; }
const RACK_BACK = { north: [0, 1], south: [0, -1], west: [1, 0], east: [-1, 0] };     // the rack's back (the way it faces, turned round)
function rackPos(o, i) {
  const r = RIGHT[o.face] ?? [1, 0], u = rackSlots(o)[i] / 16, bk = (RACKS[o.id]?.back ?? 0), b = RACK_BACK[o.face] ?? [0, 0];
  return { x: o.at.x + 0.5 + r[0] * u + b[0] * bk, y: o.at.y, z: o.at.z + 0.5 + r[1] * u + b[1] * bk };
}
function rackHolder(dim, o, i) { try { return dim.getEntities({ type: "uc:rack_weapon", location: rackPos(o, i), maxDistance: 0.3 })[0]; } catch (x) { return undefined; } }
const RACK_YAW = { south: 0, west: 90, north: 180, east: -90 };
function rackShow(id) { const w = WEAPONS[id]; return w ? (w.atkid || w.id) : id; }
const RACKW = {"uc:dual_blades": 2, "uc:hatchet": 3, "uc:katana": 4, "uc:katana_atk": 4, "uc:katana_crimson": 5, "uc:katana_crimson_atk": 5, "uc:katana_golden": 6, "uc:katana_golden_atk": 6, "uc:katana_obsidian": 7, "uc:katana_obsidian_atk": 7, "uc:kunai": 8, "uc:lance": 9, "uc:longsword": 10, "uc:naginata": 11, "uc:nodachi": 12, "uc:nodachi_crimson": 13, "uc:nodachi_golden": 14, "uc:nodachi_obsidian": 15, "uc:rondel": 16, "uc:steel_sword": 17, "uc:tanto": 18, "uc:kite_shield": 19, "uc:machete": 20, "uc:quarterstaff": 21, "uc:yari": 22};
const RACKWL = {"uc:dual_blades": 23, "uc:hatchet": 3, "uc:katana": 24, "uc:katana_atk": 24, "uc:katana_crimson": 25, "uc:katana_crimson_atk": 25, "uc:katana_golden": 26, "uc:katana_golden_atk": 26, "uc:katana_obsidian": 27, "uc:katana_obsidian_atk": 27, "uc:kunai": 8, "uc:lance": 9, "uc:longsword": 10, "uc:naginata": 11, "uc:nodachi": 28, "uc:nodachi_crimson": 29, "uc:nodachi_golden": 30, "uc:nodachi_obsidian": 31, "uc:rondel": 16, "uc:steel_sword": 17, "uc:tanto": 18, "uc:kite_shield": 19, "uc:machete": 20, "uc:quarterstaff": 21, "uc:yari": 22};                                               // lying on the katana racks: a katana in its saya                                                // our weapons' own models on the holder (castle_life.py)
function rackPut(dim, o, i, it) {
  const yaw = RACK_YAW[o.face] ?? 0, show = rackShow(it.typeId), lay = !!RACKS[o.id]?.lay, M = lay ? RACKWL : RACKW, wi = M[show] ?? M[it.typeId] ?? 0; let h;
  try { h = dim.spawnEntity("uc:rack_weapon", rackPos(o, i), { initialRotation: yaw, spawnEvent: `uc:w${wi}${lay ? "_l" : ""}` }); }
  catch (x) { try { h = dim.spawnEntity("uc:rack_weapon", rackPos(o, i)); h.setRotation({ x: 0, y: yaw }); h.setProperty("uc:w", wi); h.setProperty("uc:lay", lay); } catch (y) { return false; } }
  try { h.addTag("uc_placed"); h.getComponent("minecraft:inventory").container.setItem(0, it); } catch (x) { try { h.remove(); } catch (y) {} return false; }
  if (wi) return true;                                                    // our weapon: its own model shows, from the first frame
  const hand = () => { try { if (h.isValid) h.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 ${show}`); } catch (x) {} };
  hand(); system.run(hand);                                              // any other: in its hand at once (once more next tick, should the first be early)
  return true;
}
world.afterEvents.entityLoad.subscribe((e) => {                         // a rack weapon from before: its own model now, not the unseen held one
  const h = e.entity; try { if (h?.typeId !== "uc:rack_weapon") return; } catch (x) { return; }
  try {
    const it = h.getComponent("minecraft:inventory").container.getItem(0);
    if (!h.getProperty("uc:lay")) { try { if (it) h.dimension.spawnItem(it, h.location); h.remove(); } catch (x) {} return; }   // (v2.47.111) from the old weapon rack (gone): it falls out
    if (!it) return;
    const wi = RACKW[rackShow(it.typeId)] ?? RACKW[it.typeId] ?? 0;
    if (wi && h.getProperty("uc:w") !== wi) { h.setProperty("uc:w", wi); h.runCommand("replaceitem entity @s slot.weapon.mainhand 0 air"); }
  } catch (x) {}
});
function rackTake(p, h) {
  try {
    const it = h.getComponent("minecraft:inventory").container.getItem(0);
    if (it) { const left = p.getComponent("minecraft:inventory").container.addItem(it); if (left) p.dimension.spawnItem(left, p.location); }
    p.dimension.playSound("armor.equip_iron", h.location, { volume: 0.6, pitch: 1.2 }); h.remove();
  } catch (x) {}
}
function rackEmpty(dim, o) {
  if (!o.id) o.id = "uc:katana_rack";
  for (let i = 0; i < rackSlots(o).length; i++) {
    const h = rackHolder(dim, o, i); if (!h) continue;
    try { const it = h.getComponent("minecraft:inventory").container.getItem(0); if (it) dim.spawnItem(it, rackPos(o, i)); h.remove(); } catch (x) {}
  }
}
function rackStock(b) {
  try { if ((b.permutation.getState("uc:part") ?? 0) !== 0 || b.permutation.getState("uc:stocked")) return; } catch (x) { return; }
  const o = rackOf(b), dim = b.dimension, used = new Set();
  try { b.setPermutation(b.permutation.withState("uc:stocked", true)); } catch (x) { return; }
  for (let i = 0; i < rackSlots(o).length; i++) {
    if (rackHolder(dim, o, i)) continue;
    let it; try { it = new ItemStack(rackPick(used), 1); } catch (x) { try { it = new ItemStack("uc:katana", 1); } catch (y) { continue; } }
    rackPut(dim, o, i, it);
  }
}
world.beforeEvents.playerInteractWithBlock.subscribe((ev) => {
  const b = ev.block, R = RACKS[b?.typeId]; if (!R) return;
  ev.cancel = true; if (ev.isFirstEvent === false) return;
  const p = ev.player, fl = ev.faceLocation;
  system.run(() => {
    try {
      const o = rackOf(b), S = R.slots;
      const bl = b.location, rel = Math.abs(fl.x) <= 1.001 && Math.abs(fl.y) <= 1.001 && Math.abs(fl.z) <= 1.001;
      const P = rel ? { x: bl.x + fl.x, z: bl.z + fl.z } : { x: fl.x, z: fl.z };          // the very point you touched, in the world
      // (v2.47.109, Tryoo: "where I click the slot, the weapon goes in that slot") the slot whose weapon spot is nearest the very point you
      // touched (the weapon models are centred on their spot since v2.47.107, so it shows right there)
      let i = 0, best = 1e9;
      for (let k = 0; k < S.length; k++) { const q = rackPos(o, k), d = Math.hypot(q.x - P.x, q.z - P.z); if (d < best) { best = d; i = k; } }
      const inv = p.getComponent("minecraft:inventory").container, slot = p.selectedSlotIndex, it = inv.getItem(slot), h = rackHolder(b.dimension, o, i);
      if (h) { rackTake(p, h); return; }
      if (!R.ok(it)) { say(p, R.hint, 40); return; }
      const one = rackItem(it.clone()); one.amount = 1;
      if (!rackPut(b.dimension, o, i, one)) return;
      if (it.amount > 1) { it.amount -= 1; inv.setItem(slot, it); } else inv.setItem(slot);
      b.dimension.playSound("armor.equip_iron", rackPos(o, i), { volume: 0.6, pitch: 0.9 });
    } catch (x) {}
  });
});
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  if (ev.target?.typeId !== "uc:rack_weapon") return;
  ev.cancel = true; const p = ev.player, h = ev.target;
  system.run(() => rackTake(p, h));
});
// ------------------------------------------------------------------ (v2.47.111, Tryoo: "build a weapon rack properly from scratch - a proper view
// of every one of our and the vanilla weapons on the racks" [his pictures: a sword rack, a bow rack, a shield rack, a sword stand]) four racks, each
// weapon shown in a model of its own, posed for its rack (built from the weapon's own model or its sprite, at the size it is in the hand): the sword rack (1 wide, 2 tall) hangs 2 swords, daggers, axes and maces by the guard / the head, no katanas (the katana rack); the bow
// rack (on the wall, 2 tall) lays 3 bows or crossbows; the spear stand (2 tall) stands 2 long ones (spears, lances, polearms, staffs, the trident);
// the shield rack (2 wide) leans 2 shields. Use the slot you point at to put the weapon in your hand there, use it (or punch the weapon) to take it.
// The castle's sword racks get two weapons each, once; a rack you place comes empty; break a rack and its weapons fall out.
const RK = {
  "uc:sword_rack": { kind: "sword", ok: ["sword", "axe"], cells: [[0, 0], [0, 1]], slots: [[-4, 0, 2.0], [4, 0, 3.2]], stock: true,
    hint: "§7Swords, daggers, axes and maces hang on this rack." },
  "uc:bow_rack": { kind: "bow", ok: ["bow"], cells: [[0, 0], [0, 1]], slots: [[0, 7, -4], [0, 17, -4], [0, 27, -4]],
    hint: "§7Bows and crossbows lie on this rack." },
  "uc:spear_stand": { kind: "spear", ok: ["spear"], cells: [[0, 0], [0, 1]], slots: [[-4, 0, -0.9], [4, 0, 0.9]],
    hint: "§7Spears, lances, halberds and the other long weapons stand here." },
  "uc:shield_rack": { kind: "shield", ok: ["shield"], cells: [[0, 0], [1, 0]], slots: [[0, 0, 0], [16, 0, 0]], hint: "§7Shields lean on this rack." }
};                                                                     // slots: [to the right, up, to the front] in pixels from the rack's middle
const RK_F = { north: [0, -1], south: [0, 1], west: [-1, 0], east: [1, 0] };          // the way a rack faces (its front)
function rkVR(face) { const f = RK_F[face] ?? [0, -1]; return [f[1], -f[0]]; }        // the right hand of one facing the rack's front
function rkOf(b) {
  let face = "north", part = 0; try { face = b.permutation.getState("minecraft:cardinal_direction") || "north"; part = b.permutation.getState("uc:part") ?? 0; } catch (x) {}
  const [c, r] = RK[b.typeId].cells[part] ?? [0, 0], v = rkVR(face), l = b.location;
  return { id: b.typeId, face, at: { x: l.x - c * v[0], y: l.y - r, z: l.z - c * v[1] } };       // at: its first cell
}
function rkCells(o) { const v = rkVR(o.face); return RK[o.id].cells.map(([c, r], i) => ({ i, x: o.at.x + c * v[0], y: o.at.y + r, z: o.at.z + c * v[1] })); }
function rkPos(o, i) {
  const [r, u, f] = RK[o.id].slots[i], v = rkVR(o.face), F = RK_F[o.face] ?? [0, -1];
  return { x: o.at.x + 0.5 + (r * v[0] + f * F[0]) / 16, y: o.at.y + u / 16, z: o.at.z + 0.5 + (r * v[1] + f * F[1]) / 16 };
}
function rkHolder(dim, o, i) { try { return dim.getEntities({ type: "uc:rack_show", location: rkPos(o, i), maxDistance: 0.15 })[0]; } catch (x) { return undefined; } }
// each weapon: [its model, its kind, the side its head sticks out to (1 right, -1 left, 0 both)]
const SHOW = {
  "fc:ancient_brass_spear": [1,"spear",0], "fc:ancient_sword": [2,"sword",0], "fc:ancient_war_axe": [3,"axe",-1], "fc:brass_war_axe": [4,"axe",-1],
  "fc:necromancer_scythe": [5,"spear",1], "fc:silver_axe": [6,"axe",-1], "fc:silver_sword": [7,"sword",0], "fiery_combat:copper_rapier": [8,"sword",0],
  "fiery_combat:diamond_rapier": [9,"sword",0], "fiery_combat:golden_rapier": [10,"sword",0], "fiery_combat:iron_rapier": [11,"sword",0],
  "fiery_combat:netherite_rapier": [12,"sword",0], "fiery_combat:stone_rapier": [13,"sword",0], "fiery_combat:wooden_rapier": [14,"sword",0],
  "knights:steel_yari": [15,"spear",1], "lua_ma:ainu_hunter_obsidian_knife": [16,"sword",0], "lua_ma:arming_sword": [17,"sword",0],
  "lua_ma:bearded_axe": [18,"axe",-1], "lua_ma:claymore": [19,"sword",0], "lua_ma:club": [20,"axe",0], "lua_ma:dacian_blade": [21,"sword",0],
  "lua_ma:dagger": [22,"sword",0], "lua_ma:diamond_arming_sword": [23,"sword",0], "lua_ma:diamond_bearded_axe": [24,"axe",-1],
  "lua_ma:diamond_claymore": [25,"sword",0], "lua_ma:diamond_dacian_blade": [26,"sword",0], "lua_ma:diamond_dagger": [27,"sword",0],
  "lua_ma:diamond_gladius": [28,"sword",0], "lua_ma:diamond_greatsword": [29,"sword",0], "lua_ma:diamond_halberd": [30,"spear",-1],
  "lua_ma:diamond_heavy_axe": [31,"axe",0], "lua_ma:diamond_heavy_war_hammer": [32,"axe",0], "lua_ma:diamond_kriss_dagger": [33,"sword",0],
  "lua_ma:diamond_lance": [34,"spear",0], "lua_ma:diamond_lochaber_axe": [35,"spear",-1], "lua_ma:diamond_mongol_scimitar": [36,"sword",0],
  "lua_ma:diamond_morningstar": [37,"axe",-1], "lua_ma:diamond_pitchfork": [38,"spear",0], "lua_ma:diamond_poleaxe": [39,"spear",-1],
  "lua_ma:diamond_ranseur": [40,"spear",0], "lua_ma:diamond_sai": [41,"sword",0], "lua_ma:diamond_sassanid_cavalry_scimitar": [42,"sword",0],
  "lua_ma:diamond_shortsword": [43,"sword",0], "lua_ma:diamond_spear": [44,"spear",0], "lua_ma:diamond_templar_longsword": [45,"sword",0],
  "lua_ma:diamond_tibetan_spiked_axe": [46,"axe",-1], "lua_ma:diamond_tsurugi_blade": [47,"sword",0],
  "lua_ma:diamond_viking_raider_axe": [48,"axe",-1], "lua_ma:diamond_zweihander": [49,"sword",0], "lua_ma:gladius": [50,"sword",0],
  "lua_ma:greatsword": [51,"sword",0], "lua_ma:halberd": [52,"spear",-1], "lua_ma:heavy_axe": [53,"axe",0], "lua_ma:heavy_war_hammer": [54,"axe",0],
  "lua_ma:kriss_dagger": [55,"sword",0], "lua_ma:lance": [56,"spear",0], "lua_ma:lochaber_axe": [57,"spear",-1], "lua_ma:long_bow": [58,"bow",0],
  "lua_ma:maori_taiaha": [59,"spear",0], "lua_ma:mongol_scimitar": [60,"sword",0], "lua_ma:morningstar": [61,"axe",-1],
  "lua_ma:netherite_arming_sword": [62,"sword",0], "lua_ma:netherite_bearded_axe": [63,"axe",-1], "lua_ma:netherite_claymore": [64,"sword",0],
  "lua_ma:netherite_dacian_blade": [65,"sword",0], "lua_ma:netherite_dagger": [66,"sword",0], "lua_ma:netherite_gladius": [67,"sword",0],
  "lua_ma:netherite_greatsword": [68,"sword",0], "lua_ma:netherite_halberd": [69,"spear",-1], "lua_ma:netherite_heavy_axe": [70,"axe",0],
  "lua_ma:netherite_heavy_war_hammer": [71,"axe",0], "lua_ma:netherite_kriss_dagger": [72,"sword",0], "lua_ma:netherite_lance": [73,"spear",0],
  "lua_ma:netherite_lochaber_axe": [74,"spear",-1], "lua_ma:netherite_mongol_scimitar": [75,"sword",0], "lua_ma:netherite_morningstar": [76,"axe",-1],
  "lua_ma:netherite_pitchfork": [77,"spear",0], "lua_ma:netherite_poleaxe": [78,"spear",-1], "lua_ma:netherite_ranseur": [79,"spear",0],
  "lua_ma:netherite_sai": [80,"sword",0], "lua_ma:netherite_sassanid_cavalry_scimitar": [81,"sword",0], "lua_ma:netherite_shortsword": [82,"sword",0],
  "lua_ma:netherite_spear": [83,"spear",0], "lua_ma:netherite_templar_longsword": [84,"sword",0], "lua_ma:netherite_tibetan_spiked_axe": [85,"axe",-1],
  "lua_ma:netherite_tsurugi_blade": [86,"sword",0], "lua_ma:netherite_viking_raider_axe": [87,"axe",-1], "lua_ma:netherite_zweihander": [88,"sword",0],
  "lua_ma:nubian_recurve_bow": [89,"bow",0], "lua_ma:pitchfork": [90,"spear",0], "lua_ma:poleaxe": [91,"spear",-1], "lua_ma:ranseur": [92,"spear",0],
  "lua_ma:sai": [93,"sword",0], "lua_ma:sassanid_cavalry_scimitar": [94,"sword",0], "lua_ma:shortsword": [95,"sword",0],
  "lua_ma:spear": [96,"spear",0], "lua_ma:templar_longsword": [97,"sword",0], "lua_ma:tibetan_spiked_axe": [98,"axe",-1],
  "lua_ma:tsurugi_blade": [99,"sword",0], "lua_ma:viking_raider_axe": [100,"axe",-1], "lua_ma:zweihander": [101,"sword",0],
  "minecraft:bow": [147,"bow",0], "minecraft:copper_axe": [134,"axe",-1], "minecraft:copper_spear": [142,"spear",0],
  "minecraft:copper_sword": [127,"sword",0], "minecraft:crossbow": [148,"bow",0], "minecraft:diamond_axe": [137,"axe",-1],
  "minecraft:diamond_spear": [145,"spear",0], "minecraft:diamond_sword": [130,"sword",0], "minecraft:golden_axe": [136,"axe",-1],
  "minecraft:golden_spear": [144,"spear",0], "minecraft:golden_sword": [129,"sword",0], "minecraft:iron_axe": [135,"axe",-1],
  "minecraft:iron_spear": [143,"spear",0], "minecraft:iron_sword": [128,"sword",0], "minecraft:mace": [139,"axe",0],
  "minecraft:netherite_axe": [138,"axe",-1], "minecraft:netherite_spear": [146,"spear",0], "minecraft:netherite_sword": [131,"sword",0],
  "minecraft:shield": [150,"shield",0], "minecraft:stone_axe": [133,"axe",-1], "minecraft:stone_spear": [141,"spear",0],
  "minecraft:stone_sword": [126,"sword",0], "minecraft:trident": [149,"spear",0], "minecraft:wooden_axe": [132,"axe",-1],
  "minecraft:wooden_spear": [140,"spear",0], "minecraft:wooden_sword": [125,"sword",0], "uc:dual_blades": [102,"sword",0],
  "uc:hatchet": [103,"axe",-1], "uc:kite_shield": [104,"shield",0], "uc:kunai": [105,"sword",0], "uc:lance": [106,"spear",-1],
  "uc:longbow": [107,"bow",0], "uc:longsword": [108,"sword",0], "uc:machete": [109,"sword",0], "uc:naginata": [110,"spear",1],
  "uc:quarterstaff": [111,"spear",0], "uc:rondel": [112,"sword",0], "uc:steel_sword": [113,"sword",0], "uc:tanto": [114,"sword",0],
  "uc:wooden_arming_sword": [115,"sword",0], "uc:wooden_fang": [116,"sword",0], "uc:wooden_kunai": [117,"sword",0], "uc:wooden_lance": [118,"spear",0],
  "uc:wooden_longsword": [119,"sword",0], "uc:wooden_naginata": [120,"spear",1], "uc:wooden_rondel": [121,"sword",0],
  "uc:wooden_tanto": [122,"sword",0], "uc:wooden_yari": [123,"spear",0], "uc:yari": [124,"spear",0]
};
// (v2.47.112, Tryoo: "not all the swords go on the rack, not all the long weapons") a weapon of ours is held as one of its versions (sheathed,
// drawn, a beginner's, the master's...): any of them goes on a rack as the weapon itself
function showOf(id) { return SHOW[id] ?? (WEAPONS[id] && SHOW[WEAPONS[id].id]) ?? SHOW[String(id).replace(/_(n\d|parry|parried)$/, "")]; }
// (v2.47.112) the display models were remade: a weapon already on a rack takes its new model when it loads
function rkRefresh(h) { try { if (h?.typeId !== "uc:rack_show") return; const it = h.getComponent("minecraft:inventory").container.getItem(0), s = it && showOf(it.typeId); if (s && h.getProperty("uc:m") !== s[0]) h.setProperty("uc:m", s[0]); } catch (x) {} }
world.afterEvents.entityLoad.subscribe((e) => rkRefresh(e.entity));
system.runTimeout(() => { for (const d of ["overworld", "nether", "the_end"]) { try { for (const h of world.getDimension(d).getEntities({ type: "uc:rack_show" })) rkRefresh(h); } catch (x) {} } }, 40);
function rackItem(it) { const w = WEAPONS[it.typeId]; return w && it.typeId !== w.id ? remake(it, w.id) : it; }
function rkPut(dim, o, i, it) {
  const s = showOf(it.typeId); if (!s) return false;
  const R = RK[o.id], r = R.slots[i][0]; let yaw = RACK_YAW[o.face] ?? 0;
  if ((s[1] === "axe" || s[1] === "spear") && s[2] && s[2] !== (r < 0 ? -1 : 1)) yaw += 180;    // its head looks out, away from the other slot
  let h;
  try { h = dim.spawnEntity("uc:rack_show", rkPos(o, i), { initialRotation: yaw, spawnEvent: `uc:k_${R.kind}` }); }
  catch (x) { try { h = dim.spawnEntity("uc:rack_show", rkPos(o, i)); h.setRotation({ x: 0, y: yaw }); h.triggerEvent(`uc:k_${R.kind}`); } catch (y) { return false; } }
  try { h.setProperty("uc:m", s[0]); h.getComponent("minecraft:inventory").container.setItem(0, it); } catch (x) { try { h.remove(); } catch (y) {} return false; }
  return true;
}
function rkTake(p, h) {
  try {
    if (!h?.isValid) return;
    const it = h.getComponent("minecraft:inventory").container.getItem(0);
    if (it) { const left = p.getComponent("minecraft:inventory").container.addItem(it); if (left) p.dimension.spawnItem(left, p.location); }
    p.dimension.playSound("armor.equip_iron", h.location, { volume: 0.6, pitch: 1.2 }); h.remove();
  } catch (x) {}
}
function rkEmpty(dim, o) {
  for (let i = 0; i < RK[o.id].slots.length; i++) {
    const h = rkHolder(dim, o, i); if (!h) continue;
    try { const it = h.getComponent("minecraft:inventory").container.getItem(0); if (it) dim.spawnItem(it, h.location); h.remove(); } catch (x) {}
  }
}
let RK_POOL = null;
function rkPool() {                                                    // the castle's sword racks: ours and vanilla, whatever hangs on one
  if (!RK_POOL) RK_POOL = Object.keys(SHOW).filter((id) => (SHOW[id][1] === "sword" || SHOW[id][1] === "axe") && !/wood|training|practice/.test(id) && (() => { try { return !!ItemTypes.get(id); } catch (x) { return false; } })());
  return RK_POOL;
}
function rkStock(b) {
  try { if ((b.permutation.getState("uc:part") ?? 0) !== 0 || b.permutation.getState("uc:stocked")) return; } catch (x) { return; }
  const o = rkOf(b), dim = b.dimension, P = rkPool(), used = new Set();
  try { b.setPermutation(b.permutation.withState("uc:stocked", true)); } catch (x) { return; }
  for (let i = 0; i < RK[o.id].slots.length; i++) {
    if (rkHolder(dim, o, i) || !P.length) continue;
    let id = pick(P); for (let n = 0; n < 8 && used.has(id); n++) id = pick(P); used.add(id);
    try { rkPut(dim, o, i, new ItemStack(id, 1)); } catch (x) {}
  }
}
world.afterEvents.playerPlaceBlock.subscribe((e) => {                  // its other cell is laid with it (no room: you keep the rack)
  const b = e.block, R = RK[b?.typeId]; if (!R) return;
  let face = "north"; try { face = b.permutation.getState("minecraft:cardinal_direction") || "north"; } catch (x) {}
  const dim = b.dimension, o = { id: b.typeId, face, at: b.location }, cells = rkCells(o);
  const free = cells.every((c) => { if (c.i === 0) return true; try { const q = dim.getBlock(c); return !!q && (q.isAir || q.isLiquid || q.typeId === "minecraft:short_grass" || q.typeId === "minecraft:tall_grass" || q.typeId === "minecraft:snow_layer"); } catch (x) { return false; } });
  if (!free) {
    try { b.setType("minecraft:air"); } catch (x) {}
    try { if (String(e.player.getGameMode()).toLowerCase() !== "creative") e.player.getComponent("minecraft:inventory").container.addItem(new ItemStack(o.id, 1)); } catch (x) {}
    try { e.player.sendMessage(R.cells[1][0] ? "§7Not enough room here: it needs 2 blocks side by side (the second to your left as you face it)." : "§7Not enough room here: it needs 2 blocks, one above the other."); } catch (x) {}
    return;
  }
  for (const c of cells) { if (c.i === 0) continue; try { dim.getBlock(c)?.setPermutation(BlockPermutation.resolve(o.id, { "uc:part": c.i, "minecraft:cardinal_direction": face })); } catch (x) {} }
  if (R.stock) { try { b.setPermutation(b.permutation.withState("uc:stocked", true)); } catch (x) {} }   // yours comes empty
});
world.afterEvents.playerBreakBlock.subscribe((e) => {
  const pm = e.brokenBlockPermutation, id = pm?.type?.id, R = RK[id]; if (!R) return;
  let face = "north", part = 0; try { face = pm.getState("minecraft:cardinal_direction") || "north"; part = pm.getState("uc:part") ?? 0; } catch (x) {}
  const l = e.block.location, [c, r] = R.cells[part] ?? [0, 0], v = rkVR(face), o = { id, face, at: { x: l.x - c * v[0], y: l.y - r, z: l.z - c * v[1] } };
  rkEmpty(e.dimension, o);
  for (const q of rkCells(o)) {
    if (q.x === l.x && q.y === l.y && q.z === l.z) continue;
    try { const k = e.dimension.getBlock(q); if (k?.typeId === id) k.setType("minecraft:air"); } catch (x) {}
  }
  if (part !== 0) { try { if (String(e.player.getGameMode()).toLowerCase() !== "creative") e.dimension.spawnItem(new ItemStack(id, 1), { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }); } catch (x) {} }
});
world.beforeEvents.playerInteractWithBlock.subscribe((ev) => {
  const b = ev.block, R = RK[b?.typeId]; if (!R) return;
  ev.cancel = true; if (ev.isFirstEvent === false) return;
  const p = ev.player, fl = ev.faceLocation;
  system.run(() => {
    try {
      const o = rkOf(b), bl = b.location, rel = Math.abs(fl.x) <= 1.001 && Math.abs(fl.y) <= 1.001 && Math.abs(fl.z) <= 1.001;
      const P = rel ? { x: bl.x + fl.x, y: bl.y + fl.y, z: bl.z + fl.z } : fl;                  // the very point you touched, in the world
      let i = 0, best = 1e9;                                           // its slot: the nearest (the bow rack's: by height)
      for (let k = 0; k < R.slots.length; k++) {
        const q = rkPos(o, k), d = R.kind === "bow" ? Math.abs(q.y + 0.15 - P.y) : Math.hypot(q.x - P.x, q.z - P.z);
        if (d < best) { best = d; i = k; }
      }
      const inv = p.getComponent("minecraft:inventory").container, slot = p.selectedSlotIndex, it = inv.getItem(slot), h = rkHolder(b.dimension, o, i);
      if (h) { rkTake(p, h); return; }
      const s = it ? showOf(it.typeId) : undefined;
      if (!s || !R.ok.includes(s[1])) { say(p, it && R.kind === "sword" && bladeOfJapan(it) ? "§7A katana lies on the katana rack." : R.hint, 40); return; }
      const one = rackItem(it.clone()); one.amount = 1;
      if (!rkPut(b.dimension, o, i, one)) return;
      if (it.amount > 1) { it.amount -= 1; inv.setItem(slot, it); } else inv.setItem(slot);
      b.dimension.playSound("armor.equip_iron", rkPos(o, i), { volume: 0.6, pitch: 0.9 });
    } catch (x) {}
  });
});
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  if (ev.target?.typeId !== "uc:rack_show") return;
  ev.cancel = true; const p = ev.player, h = ev.target;
  system.run(() => rkTake(p, h));
});
// sleeping mat: two blocks long like a bed - you place the foot, the head lays itself one block ahead; break either half and both go
const MAT_D = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0] };
world.afterEvents.playerPlaceBlock.subscribe((e) => {
  const b = e.block; if (b.typeId !== "uc:sleeping_mat") return;
  let f = "north"; try { f = b.permutation.getState("minecraft:cardinal_direction"); } catch (x) {}
  const [dx, dz] = MAT_D[f] ?? [0, -1], h = b.dimension.getBlock({ x: b.location.x + dx, y: b.location.y, z: b.location.z + dz });
  if (h && (h.isAir || h.typeId === "minecraft:short_grass" || h.typeId === "minecraft:snow_layer")) {
    try { h.setPermutation(BlockPermutation.resolve("uc:sleeping_mat", { "uc:part": "head", "minecraft:cardinal_direction": f })); return; } catch (x) {}
  }
  try { b.setType("minecraft:air"); } catch (x) {}                       // no room for the head: you keep the mat
  try { if (e.player.getGameMode() !== "Creative" && e.player.getGameMode() !== "creative") e.player.getComponent("minecraft:inventory").container.addItem(new ItemStack("uc:sleeping_mat", 1)); } catch (x) {}
});
world.afterEvents.playerBreakBlock.subscribe((e) => {
  const pm = e.brokenBlockPermutation; if (pm?.type?.id !== "uc:sleeping_mat") return;
  let f = "north", part = "foot"; try { f = pm.getState("minecraft:cardinal_direction"); part = pm.getState("uc:part"); } catch (x) {}
  const [dx, dz] = MAT_D[f] ?? [0, -1], s = part === "head" ? -1 : 1;
  try { const o = e.dimension.getBlock({ x: e.block.location.x + dx * s, y: e.block.location.y, z: e.block.location.z + dz * s }); if (o?.typeId === "uc:sleeping_mat") o.setType("minecraft:air"); } catch (x) {}
});



// ------------------------------------------------------------------ the fallen: dead soldiers where they fell; half of them rise when you come close
const FALLEN_VAR = [["skeleton", "knight", ["helmet", "chestplate", "leggings", "boots"]], ["skeleton", "templar", ["helmet", "chestplate"]], ["zombie", null, []], ["skeleton", "knight", ["helmet", "chestplate", "boots"]], ["skeleton", "shogun", ["helmet", "chestplate", "leggings"]], ["zombie", "templar", ["helmet"]]];
const DEBRIS = ["uc:arrows_stuck", "uc:arrows_stuck", "uc:planted_sword", "uc:broken_shield", "minecraft:skeleton_skull", "minecraft:bone_block", "minecraft:web"];
const DIRS = ["north", "south", "east", "west"];
function floorAt(dim, x, y, z) {                            // an air block with solid ground under it, near this height
  for (let dy = 2; dy >= -3; dy--) {
    try { const b = dim.getBlock({ x, y: y + dy, z }), u = dim.getBlock({ x, y: y + dy - 1, z }); if (b && u && b.isAir && !u.isAir && !u.isLiquid && u.typeId !== "minecraft:web") return b; } catch (e) {}
  }
  return undefined;
}
function layFallen(dim, l, cave) {
  const n = cave ? 1 + Math.floor(Math.random() * 3) : 1;
  for (let i = 0; i < n; i++) {
    const b = i === 0 ? (() => { try { return dim.getBlock(l); } catch (e) { return undefined; } })() : floorAt(dim, l.x + Math.floor(Math.random() * 7) - 3, l.y, l.z + Math.floor(Math.random() * 7) - 3);
    if (b) layCorpse(b, Math.floor(Math.random() * FALLEN_VAR.length), Math.random() < 0.5);
  }
  if (!cave) return;
  for (let i = 0; i < 6; i++) {                              // their arrows, swords and shields around them
    const b = floorAt(dim, l.x + Math.floor(Math.random() * 9) - 4, l.y, l.z + Math.floor(Math.random() * 9) - 4); if (!b) continue;
    const t = DEBRIS[Math.floor(Math.random() * DEBRIS.length)];
    try { b.setPermutation(BlockPermutation.resolve(t, t.startsWith("uc:") ? { "minecraft:cardinal_direction": DIRS[Math.floor(Math.random() * 4)] } : t === "minecraft:bone_block" ? { pillar_axis: "x" } : {})); } catch (e) { try { b.setType(t); } catch (x) {} }
  }
}
const RISE_ARMOR = { knight: ["iron_helmet", "iron_chestplate", "iron_leggings", "iron_boots"], templar: ["chainmail_helmet", "chainmail_chestplate", "chainmail_leggings", "chainmail_boots"],
                     shogun: ["golden_helmet", "golden_chestplate", "golden_leggings", "golden_boots"] };
const SLOT = { helmet: ["slot.armor.head", 0], chestplate: ["slot.armor.chest", 1], leggings: ["slot.armor.legs", 2], boots: ["slot.armor.feet", 3] };
const CORPSE_IDS = ["uc:fallen_knight", "uc:slumped_templar", "uc:fallen_soldier", "uc:kneeling_knight", "uc:fallen_shogun", "uc:slumped_crusader"];                          // one block per pose (war.py)
function layCorpse(b, look, wake) {                        // a dead soldier is a block (uc:corpse): which one, does he rise, which way he lies
  try { b.setPermutation(BlockPermutation.resolve(CORPSE_IDS[Math.min(look, CORPSE_IDS.length - 1)], { "uc:wake": wake, "minecraft:cardinal_direction": DIRS[Math.floor(Math.random() * 4)] })); } catch (e) {}
}
function riseFallen(dim, at, v) {                          // he rises: a skeleton / zombie in the armour he died in
  const [look, set, pieces] = FALLEN_VAR[Math.min(v, FALLEN_VAR.length - 1)];
  let m; try { m = dim.spawnEntity(look === "zombie" ? "minecraft:zombie" : "minecraft:skeleton", at); } catch (e) { return; }
  for (const pc of pieces) { try { m.runCommand(`replaceitem entity @s ${SLOT[pc][0]} 0 ${RISE_ARMOR[set ?? "knight"][SLOT[pc][1]]}`); } catch (e) {} }
  if (look === "zombie") { try { m.runCommand("replaceitem entity @s slot.weapon.mainhand 0 iron_sword"); } catch (e) {} }
  try { dim.playSound(look === "zombie" ? "mob.zombie.unfect" : "mob.skeleton.say", at, { pitch: 0.6, volume: 1 }); dim.spawnParticle("minecraft:large_explosion", { x: at.x, y: at.y + 0.3, z: at.z }); } catch (e) {}
}
function corpseTick(e) {
  const b = e.block; let wake = false, v = 0;
  if (b.typeId === "uc:corpse") {                          // a v2.39.2 corpse: becomes the block of its pose
    try { const pm = b.permutation; b.setPermutation(BlockPermutation.resolve(CORPSE_IDS[pm.getState("uc:look")] ?? CORPSE_IDS[0], { "uc:wake": pm.getState("uc:wake"), "minecraft:cardinal_direction": pm.getState("minecraft:cardinal_direction") })); } catch (x) {}
    return;
  }
  try { wake = b.permutation.getState("uc:wake"); v = Math.max(0, CORPSE_IDS.indexOf(b.typeId)); } catch (x) { return; }
  if (!wake) return;
  const dim = e.dimension ?? b.dimension, at = { x: b.location.x + 0.5, y: b.location.y, z: b.location.z + 0.5 };
  let near = false; try { near = dim.getPlayers({ location: at, maxDistance: 5 }).some((p) => fair(p)); } catch (x) {}
  if (!near) return;
  try { b.setType("minecraft:air"); } catch (x) { return; }
  riseFallen(dim, at, v);
}
// ------------------------------------------------------------------ structure sites: world generation marks a spot, the script decides.
// Built only on open, level ground (no hillside, no mountain, no lake) and never near another structure - the same kind much further.
// (v2.47.29) the sites come from the game's own structure generation now (jigsaw.py); only a castle the Kingdom Map marked is raised here
const SITES = {"bandit_camp": {"size": [37, 29, 37], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "samurai_shrine": {"size": [39, 25, 39], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "knight_outpost": {"size": [41, 29, 41], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "shogun_temple": {"size": [49, 37, 49], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "bonfire_ruins": {"size": [29, 23, 29], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "ruined_watchtower": {"size": [23, 33, 23], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "battlefield": {"size": [41, 21, 41], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "castle": {"size": [53, 39, 53], "flat": 5, "sep_same": 765, "sep_any": 300, "sink": 7}, "master_katana_dojo": {"size": [41, 23, 44], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_naginata_dojo": {"size": [41, 23, 44], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_yari_yard": {"size": [41, 23, 44], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_fang_grove": {"size": [41, 23, 44], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_tanto_house": {"size": [41, 23, 44], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_longsword_hall": {"size": [48, 43, 54], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_arming_sword_hall": {"size": [48, 37, 54], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_lance_tiltyard": {"size": [48, 37, 54], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "master_rondel_den": {"size": [48, 57, 54], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 7}, "tfl_bandit_camp": {"size": [34, 14, 31], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 4}, "war_ground": {"size": [38, 19, 38], "flat": 3, "sep_same": 544, "sep_any": 180, "sink": 4, "vars": ["war_ground_1", "war_ground_2", "war_ground_3", "war_ground_4", "war_ground_5", "war_ground_6"]}};
const TREES = ["minecraft:acacia_leaves", "minecraft:acacia_log", "minecraft:acacia_wood", "minecraft:azalea_leaves", "minecraft:bee_nest", "minecraft:birch_leaves", "minecraft:birch_log", "minecraft:birch_wood", "minecraft:cherry_leaves", "minecraft:cherry_log", "minecraft:cherry_wood", "minecraft:dark_oak_leaves", "minecraft:dark_oak_log", "minecraft:dark_oak_wood", "minecraft:jungle_leaves", "minecraft:jungle_log", "minecraft:jungle_wood", "minecraft:mangrove_leaves", "minecraft:mangrove_log", "minecraft:mangrove_roots", "minecraft:mangrove_wood", "minecraft:oak_leaves", "minecraft:oak_log", "minecraft:oak_wood", "minecraft:orange_poplar_leaves", "minecraft:pale_oak_leaves", "minecraft:pale_oak_log", "minecraft:pale_oak_wood", "minecraft:poplar_log", "minecraft:poplar_wood", "minecraft:red_poplar_leaves", "minecraft:spruce_leaves", "minecraft:spruce_log", "minecraft:spruce_wood", "minecraft:vine", "minecraft:yellow_poplar_leaves"];
const SKIP_TOP = /leaves|_log|_wood|stem|vine|grass|fern|flower|bush|sapling|mushroom|snow_layer|tulip|daisy|orchid|allium|bluet|poppy|dandelion|cornflower|lily|rose|peony|lilac|sunflower|cactus|bamboo|sugar_cane|torchflower|pitcher|carpet|leaf_litter|petals|web|azalea|shrub|cushion|nest|propagule|roots|air/;
function siteGround(dim, x, z) {                            // the real ground: below trees, plants and snow
  let b; try { b = dim.getTopmostBlock({ x, z }); } catch (e) { return undefined; }
  if (!b) return undefined;
  try {                                                      // (v2.47.19) the land can unload under it: never an error
    for (let i = 0; i < 48 && b; i++) {
      const t = b.typeId;
      if (t.includes("water") || t.includes("lava") || t === "minecraft:ice") return { y: b.location.y, water: true };
      if (!SKIP_TOP.test(t)) return { y: b.location.y, water: false };
      b = b.below();
    }
  } catch (e) {}
  return undefined;
}
// Medieval Structures' chest and spawn markers (were command blocks): with a player within 100 blocks, its function runs here - from the
// script, so nothing is printed in chat (mse_import.py)
const MSE_FN = ["cc/mse25/chests/rnd_fishing_docks", "cc/mse25/chests/rnd_bandit_camp", "cc/mse25/chests/rnd_cobbler", "cc/mse25/spawn/villagers/spawn_cleric", "cc/mse25/chests/rnd_blacksmith", "cc/mse25/chests/rnd_library", "cc/mse25/chests/rnd_potions", "cc/mse25/chests/rnd_valuables", "cc/mse25/chests/rnd_nature", "cc/mse25/chests/rnd_mines", "cc/mse25/spawn/spawn_bee", "cc/mse25/chests/rnd_metal", "cc/mse25/chests/rnd_mob", "cc/mse25/spawn/villagers/spawn_toolsmith", "cc/mse25/spawn/villagers/spawn_farmer", "cc/mse25/spawn/villagers/spawn_librarian", "cc/mse25/chests/rnd_farmers_barn", "cc/mse25/chests/rnd_food", "cc/mse25/chests/rnd_healers_cottage", "cc/mse25/spawn/villagers/spawn_butcher", "cc/mse25/spawn/villagers/spawn_armorer", "cc/mse25/chests/rnd_tools", "cc/mse25/chests/rnd_fletcher", "cc/mse25/spawn/villagers/spawn_fisherman", "cc/mse25/spawn/villagers/spawn_mason", "cc/mse25/chests/rnd_hunters_cabin", "cc/mse25/spawn/villagers/spawn_shepherd", "cc/mse25/spawn/villagers/spawn_weaponsmith", "cc/mse25/spawn/villagers/spawn_leatherworker", "cc/mse25/chests/rnd_tailor", "cc/mse25/chests/rnd_towers", "cc/mse25/chests/rnd_crypt", "cc/mse25/chests/rnd_wood", "cc/mse25/chests/rnd_stone", "cc/mse25/chests/rnd_misc2", "cc/mse25/spawn/villagers/spawn_fletcher", "cc/mse25/spawn/villagers/spawn_cartographer", "cc/mse25/chests/rnd_butcher", "cc/mse25/chests/rnd_baker", "cc/mse25/spawn/spawn_horse", "cc/mse25/spawn/spawn_pillager", "cc/mse25/chests/rnd_misc1", "cc/mse25/chests/rnd_mason", "cc/mse25/spawn/spawn_donkey", "cc/mse25/spawn/spawn_witch"];
function mseTick(e) {
  const b = e.block, dim = e.dimension ?? b.dimension, o = b.location;
  let near = []; try { near = dim.getPlayers({ location: { x: o.x + 0.5, y: o.y + 0.5, z: o.z + 0.5 }, maxDistance: 100 }); } catch (x) { return; }
  if (!near.length) return;
  const st = b.permutation; const i = (st.getState("uc:fa") ?? 0) + 16 * (st.getState("uc:fb") ?? 0), fn = MSE_FN[i];
  try { b.setType("minecraft:air"); } catch (x) {}
  if (fn) try { dim.runCommand(`execute positioned ${o.x + 0.5} ${o.y} ${o.z + 0.5} run function ${fn}`); } catch (x) {}
}
function siteList() { try { return JSON.parse(world.getDynamicProperty("uc:sites") ?? "[]"); } catch (e) { return []; } }
function siteTick(e) {
  const b = e.block, name = b.typeId.slice(8), S = SITES[name], dim = e.dimension ?? b.dimension, o = b.location;
  const drop = () => { try { b.setType("minecraft:air"); } catch (x) {} };
  if (!S) { drop(); return; }
  const forced = forceSite.has(`${o.x},${o.z}`);                      // (v2.47.22) a castle the Kingdom Map promised: it stands
  const N = S.size[0], D = S.size[2];
  for (const [cx, cz] of [[-6, -6], [N + 5, -6], [-6, D + 5], [N + 5, D + 5]]) { try { if (!dim.isChunkLoaded({ x: o.x + cx, y: o.y, z: o.z + cz })) return; } catch (x) { return; } }   // wait till the land is loaded
  const list = siteList();
  for (const [n, x, z] of list) {
    const d = Math.hypot(x - (o.x + N / 2), z - (o.z + D / 2));
    if (!forced && d < (n === name ? S.sep_same : Math.max(S.sep_any, SITES[n]?.sep_any ?? 0))) { drop(); return; }
  }
  const inner = [], ring = []; let wet = 0, cnt = 0;
  for (let x = -5; x <= N + 4; x += 3) for (let z = -5; z <= D + 4; z += 3) {
    const g = siteGround(dim, o.x + x, o.z + z); if (!g) return;
    cnt++; if (g.water) wet++;
    ((x >= 0 && x < N && z >= 0 && z < D) ? inner : ring).push(g.y);
  }
  if (!forced && wet > cnt * 0.05) { drop(); return; }                           // water / swamp / lake shore
  inner.sort((a, c) => a - c); const mid = inner[Math.floor(inner.length / 2)];
  if (!forced && inner[inner.length - 1] - inner[0] > S.flat) { drop(); return; }   // a slope or a hill
  if (!forced && ring.some((y) => y - mid > S.flat + 2)) { drop(); return; }      // walled in: a hillside or a valley floor
  if (!forced && ring.some((y) => mid - y > S.flat + 3)) { drop(); return; }      // (v2.47.10) on a ledge or a cliff edge: no room round it
  list.push([name, Math.round(o.x + N / 2), Math.round(o.z + D / 2)]);
  try { world.setDynamicProperty("uc:sites", JSON.stringify(list.slice(-600))); } catch (x) {}
  drop();
  const y0 = mid - (S.sink ?? 3), at = { x: o.x, y: y0, z: o.z }, rot = ["None", "Rotate90", "Rotate180", "Rotate270"][Math.floor(Math.random() * 4)];
  try { world.structureManager.place("uc:" + (S.vars ? S.vars[Math.floor(Math.random() * S.vars.length)] : name), dim, at, { rotation: rot }); } catch (x) { return; }
  const top = y0 + S.size[1], turned = rot === "Rotate90" || rot === "Rotate270", NX = turned ? D : N, NZ = turned ? N : D;   // the footprint as placed
  system.runJob((function* () {                                       // no tree crowns or trunks left hanging over it
    for (let x = o.x - 1; x <= o.x + NX; x++) {
      try { dim.fillBlocks(new BlockVolume({ x, y: top, z: o.z - 1 }, { x, y: top + 26, z: o.z + NZ }), "minecraft:air", { blockFilter: { includeTypes: TREES } }); } catch (x2) {}
      yield;
    }
    // (v2.47.19, Tryoo) nothing else is filled in or ramped here: each structure file carries its own ground, corners and edge (foundation.py)
  })());
}
// ------------------------------------------------------------------ (v2.47.22, Tryoo) the Kingdom Map (wandering traders sell it): where the nearest castle and
// its kingdom are. With none found yet, the map marks a place far off, and when you come near, the castle is raised there on open ground.
function planned() { try { return JSON.parse(world.getDynamicProperty("uc:castle_plans") ?? "[]"); } catch (e) { return []; } }
function savePlans(l) { try { world.setDynamicProperty("uc:castle_plans", JSON.stringify(l)); } catch (e) {} }
const forceSite = new Set();
function compassWord(dx, dz) {
  const a = (Math.atan2(dx, -dz) * 180 / Math.PI + 360) % 360;
  return ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][Math.round(a / 45) % 8];
}
function showMap(p) {
  if (p.dimension.id !== "minecraft:overworld") { try { p.sendMessage("§7The map shows only the Overworld."); } catch (e) {} return; }
  const at = p.location; let best = null;
  for (const [n, x, z] of siteList()) if (n === "castle") { const d = Math.hypot(x - at.x, z - at.z); if (!best || d < best.d) best = { x, z, d, built: true }; }
  for (const k of kingdoms()) if (k.a && k.d === p.dimension.id) { const d = Math.hypot(k.a[0] - at.x, k.a[1] - at.z); if (!best || d < best.d) best = { x: k.a[0], z: k.a[1], d, built: true }; }
  if (!best || best.d > 2500) {                              // none stands near: the nearest the map has marked, or a new mark
    const pl = kplans(); let near = null;
    for (const q of pl) { if (q.st >= 5) continue; const d = Math.hypot(q.x - at.x, q.z - at.z); if (!near || d < near.d) near = { x: q.x, z: q.z, d, built: false, q }; }
    if (!near || near.d > 2500) {
      const m = kMark(p.dimension, at), q = { x: m.x, z: m.z, st: 0, pl: m.pl };
      near = { x: m.x, z: m.z, d: Math.hypot(m.x - at.x, m.z - at.z), built: false, q }; pl.push(q); saveKplans(pl);
    }
    if (!best || near.d < best.d) best = near;
  }
  const dx = best.x - at.x, dz = best.z - at.z;
  let yaw = 0; try { yaw = p.getRotation().y; } catch (e) {}
  const st = best.q ? (best.q.st >= 4 ? "§aIts walls stand." : best.q.st >= 1 ? "§eIts land is being made ready." : "§7No traveller has seen it yet.") : "§aIts walls stand.";
  const body = `§lThe Kingdom§r\n\n${kMapArt(at, yaw, best.x, best.z)}\n` +
    `§fThe castle lies §e${Math.round(best.d)} blocks§f to the §e${compassWord(dx, dz)}§f.\n§7Castle:§r  x ${Math.round(best.x)},  z ${Math.round(best.z)}\n§7You:§r  x ${Math.round(at.x)},  z ${Math.round(at.z)}\n\n` +
    (best.built ? "The King and the Queen hold court on the keep's top floor, their guards on the floors below." : st + (best.q?.pl === 0 ? "" : " §7It stands in the plains."));
  new ActionFormData().title("Kingdom Map").body(body).button("Close").show(p).catch(() => {});
}
// (v2.47.39) seeds of the new crops, now and then, when you cut grass
world.afterEvents.playerBreakBlock.subscribe((e) => {
  const id = e.brokenBlockPermutation?.type?.id; if (id !== "minecraft:short_grass" && id !== "minecraft:tall_grass" && id !== "minecraft:fern" && id !== "minecraft:grass") return;
  if (Math.random() > 0.08) return;
  const s = ["uc:barley_seeds", "uc:rice_seeds", "uc:flax_seeds"][Math.floor(Math.random() * 3)], l = e.block.location;
  try { e.dimension.spawnItem(new ItemStack(s, 1), { x: l.x + 0.5, y: l.y + 0.3, z: l.z + 0.5 }); } catch (x) {}
});
// (v2.47.53) the Steel Sword has the machete's moves now (its own special included): the borrowed Lunge is gone
world.afterEvents.itemUse.subscribe((e) => { if (e.itemStack?.typeId === "uc:kingdom_map") { const p = e.source; system.run(() => showMap(p)); } });
// (v2.47.75, Tryoo) the kingdom blueprints: use one on the side of a block to hang it there, hit the board to take it down;
// use it in the air to hold it up in front of you for 30 s
const BPRINT = { "uc:blueprint_kingdom": "kingdom", "uc:blueprint_keep": "keep", "uc:blueprint_layout": "layout", "uc:blueprint_inner_keep": "inner_keep" };
const BP_FACE = { North: [0, -1, 180], South: [0, 1, 0], West: [-1, 0, 90], East: [1, 0, -90] };
const bpView = new Map();
world.afterEvents.playerInteractWithBlock.subscribe((e) => {
  const key = BPRINT[e.itemStack?.typeId]; const f = BP_FACE[e.blockFace]; if (!key || !f) return;
  const p = e.player, b = e.block;
  system.run(() => { try {
    const loc = { x: b.location.x + 0.5 + f[0] * 0.56, y: b.location.y, z: b.location.z + 0.5 + f[1] * 0.56 };
    const near = b.dimension.getEntities({ location: loc, maxDistance: 0.3, families: ["uc_blueprint"] });
    if (near.length) return;
    const en = b.dimension.spawnEntity("uc:blueprint_board_" + key, loc);
    en.setRotation({ x: 0, y: f[2] }); en.addTag("uc_bp_" + key);
    if (!creativeOf(p)) { const inv = p.getComponent("inventory")?.container; const it = inv?.getItem(p.selectedSlotIndex);
      if (it?.typeId === e.itemStack.typeId) inv.setItem(p.selectedSlotIndex, undefined); }
  } catch (x) {} });
});
world.afterEvents.itemUse.subscribe((e) => {
  const key = BPRINT[e.itemStack?.typeId]; if (!key) return; const p = e.source;
  system.run(() => { try {
    if (p.getBlockFromViewDirection({ maxDistance: 5.5 })) return;
    const old = bpView.get(p.id); if (old) { bpView.delete(p.id); system.clearRun(old.t); try { old.en.remove(); } catch (x) {} return; }
    const r = p.getRotation().y * Math.PI / 180, eye = p.getHeadLocation();
    const loc = { x: eye.x - Math.sin(r) * 4.2, y: eye.y - 0.5, z: eye.z + Math.cos(r) * 4.2 };
    const en = p.dimension.spawnEntity("uc:blueprint_board_" + key, loc); en.setRotation({ x: 0, y: p.getRotation().y + 180 }); en.addTag("uc_bp_view");
    const t = system.runTimeout(() => { bpView.delete(p.id); try { en.remove(); } catch (x) {} }, 600);
    bpView.set(p.id, { en, t });
  } catch (x) {} });
});
world.afterEvents.entityHitEntity.subscribe((e) => {
  const en = e.hitEntity, p = e.damagingEntity; if (!en?.typeId?.startsWith("uc:blueprint_board_") || p?.typeId !== "minecraft:player") return;
  system.run(() => { try {
    if (en.hasTag("uc_bp_view")) { en.remove(); return; }
    const key = en.typeId.slice(19); const at = en.location; en.remove();
    if (!creativeOf(p)) p.dimension.spawnItem(new ItemStack("uc:blueprint_" + key, 1), at);
  } catch (x) {} });
});
system.runTimeout(() => { for (const d of ["overworld", "nether", "the_end"]) try { for (const en of world.getDimension(d).getEntities({ tags: ["uc_bp_view"] })) en.remove(); } catch (x) {} }, 40);
// raising a marked castle: near it, site markers are set on the ground there one by one until one takes (the usual checks; the last try
// skips them, so a mapped castle always stands)
// (v2.47.27, Tryoo) "I went to the map's coordinates and nothing was there": the castle waited for all its ground to be loaded, which
// on a phone (small loaded radius) never happened. Now, as you come near, its ground is held loaded (a ticking area) and the castle is
// raised there - centred on the map's mark - a few seconds after you arrive; the town follows the same way.
const HELD = new Map();                                    // ticking area name -> what it is holding (this session)
function holdLoaded(dim, name, x, z, r, key) { if (key !== undefined && HELD.get(name) === key) return; HELD.set(name, key); try { dim.runCommand(`tickingarea remove ${name}`); } catch (e) {} try { dim.runCommand(`tickingarea add circle ${Math.round(x)} 64 ${Math.round(z)} ${r} ${name} true`); } catch (e) {} }
function freeLoaded(dim, name) { HELD.delete(name); try { dim.runCommand(`tickingarea remove ${name}`); } catch (e) {} }
// ------------------------------------------------------------------ (v2.47.70, Tryoo: "the kingdom didn't generate - make it only in the plains, on
// proper terrain") (v2.47.72, Tryoo: "it didn't spawn at all; generate it in the plains with the proper space - if there isn't any, still
// generate it there properly - and instant, like other structures") The kingdom is one town (kingdom_town.py) saved as 3 x 3 tiles. The
// world makes it by itself in the plains (worldgen uc:kingdom: the land shaped round it). Where the Kingdom Map marks one - in the plains,
// found from the world's seed - the script lays the same tiles all at once when you come within 420 blocks (its ground held loaded first),
// whatever the land there: earth filled in under it, the hills over it cleared.
const KTOWN = {"size": 168, "h": 84, "gy": 14, "tiles": [["uc:kingdom_0_0", 0, 0, 56, 56], ["uc:kingdom_0_1", 0, 56, 56, 56], ["uc:kingdom_0_2", 0, 112, 56, 56], ["uc:kingdom_1_0", 56, 0, 56, 56], ["uc:kingdom_1_1", 56, 56, 56, 56], ["uc:kingdom_1_2", 56, 112, 56, 56], ["uc:kingdom_2_0", 112, 0, 56, 56], ["uc:kingdom_2_1", 112, 56, 56, 56], ["uc:kingdom_2_2", 112, 112, 56, 56]], "gates": [[84, 0]]};
const KSEP = 1400;
function kplans() { try { return JSON.parse(world.getDynamicProperty("uc:kplans") ?? "[]"); } catch (e) { return []; } }
function saveKplans(l) { try { world.setDynamicProperty("uc:kplans", JSON.stringify(l.slice(-24))); } catch (e) {} }
function plainsAt(dim, x, y, z) {
  if (typeof dim.getBiome !== "function") return null;
  try { const id = String(dim.getBiome({ x, y, z })?.id ?? ""); return /plains$/.test(id) && !/snow|ice/.test(id); } catch (e) { return null; }
}
function seekPlains(dim, from) {                                     // the nearest plains from the world's seed (no land needs loading)
  if (typeof dim.calculateClosestBiomeFromSeed !== "function") return undefined;
  // (v2.47.73: the game freezing) one search, bounded to 1600 blocks round the point - the world's whole seed is never searched in one tick
  try { const r = dim.calculateClosestBiomeFromSeed({ x: from.x, y: 70, z: from.z }, "minecraft:plains", { boundingSize: { x: 1600, y: 64, z: 1600 } }); if (r) return { x: Math.round(r.x), z: Math.round(r.z) }; } catch (e) {}
  return undefined;
}
function kMark(dim, at) {                                            // a new mark for the map: plains 300 - 2400 blocks off, else open land 700 - 1100 off
  for (let i = 0; i < 2; i++) {
    const a = Math.random() * Math.PI * 2, r = 500 + Math.random() * 500, from = { x: Math.round(at.x + Math.sin(a) * r), z: Math.round(at.z + Math.cos(a) * r) };
    const p = seekPlains(dim, from); if (!p) break;
    const d = Math.hypot(p.x - at.x, p.z - at.z); if (d > 300 && d < 2400) return { ...p, pl: 1 };
  }
  const a = Math.random() * Math.PI * 2, r = 700 + Math.random() * 400;
  return { x: Math.round(at.x + Math.sin(a) * r), z: Math.round(at.z + Math.cos(a) * r), pl: 0 };
}
system.run(() => {                                                   // the marks the old map left are kept (laid where they are now)
  try { const old = planned(); if (!old.length) return; const l = kplans(); for (const q of old) if (q[2] !== -1) l.push({ x: q[0], z: q[1], st: 0 }); saveKplans(l); savePlans([]); } catch (e) {}
  try {                                                              // a new session: what was being readied starts again; what was laid lets its land go
    const l = kplans(); let held = false;
    for (const q of l) { if (q.st > 0 && q.st < 4) q.st = 0; if (q.st === 4) { q.st = 5; held = true; } }
    saveKplans(l); if (held) kFree(world.getDimension("overworld"));
  } catch (e) {}
});
function kHold(dim, x0, z0, x1, z1) {                                // the ground held loaded: two halves (a ticking area holds at most 100 chunks)
  const zm = Math.floor((z0 + z1) / 2);
  holdLoaded2(dim, "uc_k1", x0, z0, x1, zm); holdLoaded2(dim, "uc_k2", x0, zm + 1, x1, z1);
}
function holdLoaded2(dim, name, x0, z0, x1, z1) {
  const key = `${x0},${z0},${x1},${z1}`; if (HELD.get(name) === key) return; HELD.set(name, key);
  try { dim.runCommand(`tickingarea remove ${name}`); } catch (e) {}
  try { dim.runCommand(`tickingarea add ${Math.round(x0)} 0 ${Math.round(z0)} ${Math.round(x1)} 0 ${Math.round(z1)} ${name} true`); } catch (e) {}
}
function kFree(dim) { freeLoaded(dim, "uc_k1"); freeLoaded(dim, "uc_k2"); }
function kGround(dim, x0, z0) {                                      // the land's height there: the middle of what is loaded (its grass)
  const S = KTOWN.size, ys = [];
  for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
    const x = Math.round(x0 + S * (0.1 + 0.8 * i / 6)), z = Math.round(z0 + S * (0.1 + 0.8 * j / 6));
    try { if (!dim.isChunkLoaded({ x, y: 64, z })) continue; } catch (e) { continue; }
    const g = siteGround(dim, x, z); if (!g || g.water) continue;
    let y = g.y; try { if (dim.getBlock({ x, y: g.y + 1, z })?.typeId === "minecraft:grass_block") y = g.y + 1; } catch (e) {}
    ys.push(y);
  }
  if (!ys.length) return undefined;
  ys.sort((a, b) => a - b); return ys[Math.floor(ys.length / 2)];
}
// (v2.47.73, Tryoo: "my world crashed after some time - Watchdog 14527 ms hang") all nine tiles in one tick held the game ~15 s (a phone):
// the watchdog stopped the world. Now one tile a tick - nine ticks, under half a second - each tile's work its own tick; what is laid is saved
// tile by tile, so a world closed halfway goes on from there.
let kLaying = false;
function kLay(dim, q) {
  if (kLaying) return; kLaying = true;
  const S = KTOWN.size, x0 = Math.round(q.x - S / 2), z0 = Math.round(q.z - S / 2), y0 = q.y - KTOWN.gy, key = `${q.x},${q.z}`;
  const mark = (f) => { const l = kplans(); const p = l.find((o) => `${o.x},${o.z}` === key); if (p) { f(p); saveKplans(l); } };
  let i = 0;
  const step = () => {
    try {
      while (i < KTOWN.tiles.length && q.ok?.[i]) i++;
      if (i < KTOWN.tiles.length) {
        const tl = KTOWN.tiles[i], n = i;
        try { world.structureManager.place(tl[0], dim, { x: x0 + tl[1], y: y0, z: z0 + tl[2] }); q.ok = q.ok ?? []; q.ok[n] = 1; mark((p) => { p.ok = p.ok ?? []; p.ok[n] = 1; p.y = q.y; }); } catch (e) {}
        i++; system.runTimeout(step, 1); return;
      }
      if ((q.ok ?? []).filter(Boolean).length < KTOWN.tiles.length) { kLaying = false; mark((p) => { p.st = 0; }); return; }   // a tile failed: tried again
      kFinish(dim, q, x0, y0, z0, S); mark((p) => { p.st = 4; p.done = system.currentTick; }); kLaying = false;
    } catch (e) { kLaying = false; }
  };
  mark((p) => { p.st = 2; p.y = q.y; }); system.run(step);
}
function kFinish(dim, q, x0, y0, z0, S) {                            // the jigsaw links become earth, the land is bedded round it
  try { dim.fillBlocks(new BlockVolume({ x: x0, y: y0, z: z0 }, { x: x0 + S - 1, y: y0, z: z0 + S - 1 }), "minecraft:dirt", { blockFilter: { includeTypes: ["minecraft:jigsaw"] } }); } catch (e) {}
  kSkirt(dim, x0, z0, S, q.y);
  const sl = siteList(); sl.push(["castle", q.x, q.z]); try { world.setDynamicProperty("uc:sites", JSON.stringify(sl.slice(-600))); } catch (e) {}
}
// (v2.47.74, Tryoo: "the empty ground under it fills in one by one - I want that instant too") the kingdom's own ground is 14 blocks deep
// (kingdom_town.py), so a hollow under it is filled as it is placed; round it, the land is graded in one go: earth heaped up to a block
// below the town's ground per block out (to 10 out), a hill cut down to a block above it per block out - each strip one fill, all in a tick.
const NATURAL = ["minecraft:grass_block", "minecraft:dirt", "minecraft:coarse_dirt", "minecraft:stone", "minecraft:andesite", "minecraft:diorite", "minecraft:granite",
  "minecraft:gravel", "minecraft:sand", "minecraft:clay", "minecraft:short_grass", "minecraft:tall_grass", "minecraft:fern", "minecraft:large_fern", "minecraft:oak_leaves",
  "minecraft:birch_leaves", "minecraft:oak_log", "minecraft:birch_log", "minecraft:snow_layer", "minecraft:podzol", "minecraft:mud", "minecraft:tuff", "minecraft:deepslate",
  "minecraft:poppy", "minecraft:dandelion", "minecraft:azure_bluet", "minecraft:oxeye_daisy", "minecraft:cornflower", "minecraft:sunflower", "minecraft:lilac", "minecraft:rose_bush", "minecraft:peony"];
function kSkirt(dim, x0, z0, S, gy) {
  const fill = (a, b, block, filter) => { try { dim.fillBlocks(new BlockVolume(a, b), block, { blockFilter: { includeTypes: filter } }); } catch (e) {} };
  for (let d = 1; d <= 10; d++) {
    const lo = gy - d, hi = gy + d, xa = x0 - d, xb = x0 + S - 1 + d, za = z0 - d, zb = z0 + S - 1 + d;
    const strips = [[xa, za, xb, za], [xa, zb, xb, zb], [xa, za + 1, xa, zb - 1], [xb, za + 1, xb, zb - 1]];
    for (const [ax, az, bx, bz] of strips) {
      fill({ x: ax, y: lo - 12, z: az }, { x: bx, y: lo - 1, z: bz }, "minecraft:dirt", FILLABLE);
      fill({ x: ax, y: lo, z: az }, { x: bx, y: lo, z: bz }, "minecraft:grass_block", FILLABLE);
      fill({ x: ax, y: hi + 1, z: az }, { x: bx, y: hi + 24, z: bz }, "minecraft:air", NATURAL);
    }
  }
}
system.runInterval(() => {
  const l = kplans(); if (!l.length) return; let ch = false;
  const dim = world.getDimension("overworld");
  const players = world.getAllPlayers().filter((p) => p.dimension.id === "minecraft:overworld");
  for (const q of l) {
    if (q.st >= 5) continue;
    if (q.st === 2) { if (!kLaying) { q.st = 0; ch = true; } continue; }   // being laid (its tiles a tick each)
    if (q.st === 4 && system.currentTick - (q.done ?? 0) > 600) { q.st = 5; kFree(dim); ch = true; continue; }   // its people are out (their markers ticked) - the land let go
    const dmin = Math.min(...players.map((p) => Math.hypot(p.location.x - q.x, p.location.z - q.z)), 1e9);
    if (dmin > 420) { if (q.st >= 1 && q.st < 4) { kFree(dim); q.st = 0; ch = true; } continue; }
    if (q.st === 0) {
      if (kingdoms().some((k) => k.a && Math.hypot(k.a[0] - q.x, k.a[1] - q.z) < 300)) { q.st = 5; ch = true; continue; }   // one the world made stands there
      const S = KTOWN.size, x0 = Math.round(q.x - S / 2), z0 = Math.round(q.z - S / 2);
      kHold(dim, x0 - 8, z0 - 8, x0 + S + 8, z0 + S + 8); q.st = 1; q.t0 = system.currentTick; ch = true; continue;
    }
    if (q.st === 1) {
      const S = KTOWN.size, x0 = Math.round(q.x - S / 2), z0 = Math.round(q.z - S / 2);
      let all = true;
      for (const [, tx, tz, w, d] of KTOWN.tiles) for (const [ax, az] of [[tx, tz], [tx + w - 1, tz], [tx, tz + d - 1], [tx + w - 1, tz + d - 1]]) {
        try { if (!dim.isChunkLoaded({ x: x0 + ax, y: 64, z: z0 + az })) all = false; } catch (e) { all = false; }
      }
      const waited = system.currentTick - (q.t0 ?? 0) > 600 && dmin < 160;   // the land would not load (its holding failed): laid as it loads
      if (!all && !waited) continue;
      if (q.y === undefined) { const y = kGround(dim, x0, z0); if (y === undefined) continue; q.y = y; }
      saveKplans(l); kLay(dim, q); return;                          // the laying keeps its own record (its tiles, a tick each)
    }
  }
  if (ch) saveKplans(l);
}, 20);
// (v2.47.74, Tryoo: "no hostiles, bandits or any hostile thing spawn inside the kingdom") anything of the monsters', the bandits' or the
// undead's kind that comes into the world inside a kingdom's walls (one the world made, its keep's mark known - or one the map laid) is gone
// at once. Those that walk in from outside are the guards' business.
let KZONES = [], KZT = -9999;
function kZones() {
  if (system.currentTick - KZT < 200) return KZONES; KZT = system.currentTick; const z = [];
  for (const k of kingdoms()) if (k.a && k.d === "minecraft:overworld") z.push([k.a[0], k.a[1]]);
  for (const s_ of siteList()) if (s_[0] === "castle") z.push([s_[1], s_[2]]);
  return (KZONES = z);
}
// (v2.47.84, Tryoo: "the hostile mobs, the ninjas, the ones that use the katana or odachi must not spawn naturally inside the castle - if I spawn
// one with an egg it stays, if they walk in they stay") only the world's own spawning is stopped: one from a spawn egg (or summoned) stays
const KHOSTILE = ["monster", "bandit", "undead", "samurai_clan", "ninja", "wandering_samurai", "mounted_samurai"];
const KBLADE = new Set(["uc:ronin", "uc:wandering_samurai", "uc:mounted_samurai", "uc:samurai_steed", "uc:master_katana", "uc:teacher_katana", "uc:teacher_nodachi",
  "uc:veteran_katana", "uc:veteran_nodachi",
  "uc:warhorse", "uc:knight_lancer"]);   // (v2.47.85, Tryoo: "I don't want the war horse warriors to spawn inside the castle - outside it")
let EGGS = [];                                                          // where and when a player used a spawn egg
world.beforeEvents.playerInteractWithBlock.subscribe((ev) => { try { if (ev.itemStack?.typeId?.endsWith("spawn_egg")) { const l = ev.block.location; EGGS.push({ x: l.x, y: l.y, z: l.z, t: system.currentTick }); } } catch (x) {} });
world.beforeEvents.playerInteractWithEntity?.subscribe?.((ev) => { try { if (ev.itemStack?.typeId?.endsWith("spawn_egg")) { const l = ev.target.location; EGGS.push({ x: l.x, y: l.y, z: l.z, t: system.currentTick }); } } catch (x) {} });
world.afterEvents.itemUse.subscribe((ev) => { try { if (ev.itemStack?.typeId?.endsWith("spawn_egg")) { const l = ev.source.location; EGGS.push({ x: l.x, y: l.y, z: l.z, t: system.currentTick, far: true }); } } catch (x) {} });
function fromEgg(l) {
  const now = system.currentTick; EGGS = EGGS.filter((q) => now - q.t < 10);
  return EGGS.some((q) => Math.abs(q.x - l.x) < (q.far ? 8 : 3) && Math.abs(q.y - l.y) < (q.far ? 8 : 4) && Math.abs(q.z - l.z) < (q.far ? 8 : 3));
}
world.afterEvents.entitySpawn.subscribe((ev) => {
  if (ev.cause === "Loaded" || ev.cause === "Born" || ev.cause === "Transformed") return;
  const e = ev.entity; let l;
  try { if (e.dimension.id !== "minecraft:overworld" || e.typeId === "minecraft:player") return; l = e.location; } catch (x) { return; }
  const zs = kZones(); if (!zs.length) return;
  if (!zs.some((z) => Math.abs(z[0] - l.x) < 88 && Math.abs(z[1] - l.z) < 88)) return;
  let bad = false;
  try { bad = (KBLADE.has(e.typeId) || KHOSTILE.some((f) => e.matches({ families: [f] }))) && !e.matches({ families: ["kingdom"] }); } catch (x) {}
  if (!bad || fromEgg(l)) return;
  system.runTimeout(() => {
    try {
      if (!e.isValid || e.hasTag("uc_placed") || fromEgg(e.location) || !inCastle(e.location)) return;
      const on = e.getComponent("minecraft:riding")?.entityRidingOn; if (on?.hasTag?.("uc_placed")) return;      // a rider on a horse we placed
      for (const r of e.getComponent("minecraft:rideable")?.getRiders?.() ?? []) { try { r.remove(); } catch (y) {} }
      e.remove();
    } catch (x) {}
  }, 3);
});
// (v2.47.72, Tryoo: "the Kingdom Map like Minecraft's explorer maps") Bedrock's explorer maps point only to Minecraft's own structures (their
// loot function knows no other), so the Kingdom Map draws its own: you in the middle (your arrow), the road, the kingdom's red X
function kMapArt(at, yaw, tx, tz) {
  const W = 21, H = 11, dx = tx - at.x, dz = tz - at.z, dist = Math.hypot(dx, dz);
  const sc = Math.max(8, Math.abs(dx) / 9, Math.abs(dz) / 4.5), cx = Math.floor(W / 2), cz = Math.floor(H / 2);   // blocks a mark stands for: the X always on the map
  let gx = cx + dx / sc, gz = cz + dz / sc; const off = gx < -0.5 || gx > W - 0.5 || gz < -0.5 || gz > H - 0.5;
  gx = Math.round(Math.max(0, Math.min(W - 1, gx))); gz = Math.round(Math.max(0, Math.min(H - 1, gz)));
  const g = []; for (let z = 0; z < H; z++) { g.push([]); for (let x = 0; x < W; x++) g[z].push(((x * 7 + z * 13) % 11 === 0) ? "§2♣" : "§6░"); }
  const n = Math.max(Math.abs(gx - cx), Math.abs(gz - cz));
  for (let i = 1; i < n; i++) { const x = Math.round(cx + (gx - cx) * i / n), z = Math.round(cz + (gz - cz) * i / n); g[z][x] = "§8•"; }
  const ar = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"][Math.round(((yaw + 180) % 360 + 360) % 360 / 45) % 8];
  g[gz][gx] = off ? "§c»" : "§4✖"; g[cz][cx] = "§f" + ar;
  return "§7N\n" + g.map((r) => r.join("")).join("\n") + "\n";
}
// ------------------------------------------------------------------ (v2.47.70, Tryoo: "Kingdom Evolution has AI systems we don't have - take them")
// Its hunt: strike the King, the Queen, the Prince or the Princess and every soldier of the kingdom near you hunts you (never losing you: they
// swim, bridge gaps, pillar up to you, dig through earth and stone - never through buildings), more come if too few; caught low on health
// you are not killed but jailed (the kingdom's lock-up, a minute) and let out at its door. Its alarm: ring a bell and the soldiers near run to
// it and fight what they find there. (Its story staff, commands, border and camera are for map makers - not taken.)
const KMIL = new Set(["uc:knight", "uc:knight_archer", "uc:knight_lancer", "uc:kingdom_warrior", "uc:kingdom_commander", "uc:royal_knight", "uc:prince_tutor", "uc:town_guard", "uc:royal_guard", "uc:assassin"]);
const KROYAL = new Set(["uc:king", "uc:queen", "uc:prince", "uc:princess"]);
// (v2.47.85, Tryoo: "if someone hits the King, Queen, Prince etc. inside the castle, all the guards come to punish or kill the traitor") the court
const KCOURT = new Set([...KROYAL, "uc:butler", "uc:royal_knight", "uc:prince_tutor", "uc:huntsman"]);
const KREINF = ["uc:town_guard", "uc:kingdom_warrior", "uc:town_guard", "uc:knight", "uc:knight_archer"];
const DIGGABLE = /^minecraft:(dirt|grass_block|coarse_dirt|rooted_dirt|podzol|mycelium|stone|cobblestone|deepslate|cobbled_deepslate|tuff|andesite|diorite|granite|sand|red_sand|gravel|clay|snow|snow_layer|netherrack|mud|moss_block|[a-z_]*_leaves|short_grass|tall_grass|fern|large_fern)$/;
const kMem = new Map(), huntT = new Map();
function kMil(dim, at, r) { const out = []; try { for (const e of dim.getEntities({ location: at, maxDistance: r, families: ["knight"] })) if (KMIL.has(e.typeId)) out.push(e); } catch (x) {} try { for (const e of dim.getEntities({ location: at, maxDistance: r, type: "uc:assassin" })) out.push(e); } catch (x) {} return out; }
function jailsList() { try { return JSON.parse(world.getDynamicProperty("uc:jails") ?? "[]"); } catch (e) { return []; } }
function jailNote(dim, l, exit) {
  const js = jailsList(); let j = js.find((q) => q.d === dim.id && Math.hypot(q.x - l.x, q.z - l.z) < 24);
  if (!j) { j = { d: dim.id, x: l.x + 0.5, y: l.y, z: l.z + 0.5 }; js.push(j); }
  if (exit) j.e = [l.x + 0.5, l.y, l.z + 0.5]; else { j.x = l.x + 0.5; j.y = l.y; j.z = l.z + 0.5; }
  try { world.setDynamicProperty("uc:jails", JSON.stringify(js.slice(-40))); } catch (e) {}
}
function nearJail(p) { let best = null; for (const j of jailsList()) { if (j.d !== p.dimension.id || j.x === undefined) continue; const d = Math.hypot(j.x - p.location.x, j.z - p.location.z); if (d < 3000 && (!best || d < best.d)) best = { ...j, d }; } return best; }
function startHunt(p, why) {
  if (!fair(p) || p.hasTag("uc_jailed") || p.hasTag("uc_pardoned")) return;
  const fresh = !p.hasTag("uc_hunted"); p.addTag("uc_hunted"); huntT.set(p.id, system.currentTick);
  if (fresh) { try { p.onScreenDisplay.setTitle("§c§lTHE KINGDOM HUNTS YOU", { subtitle: "§7" + (why || "you struck the royal family"), fadeInDuration: 5, stayDuration: 50, fadeOutDuration: 15 }); } catch (e) {} }
  for (const g of kMil(p.dimension, p.location, inCastle(p.location) ? 160 : 96)) { try { if (!g.hasTag("uc_hunter")) { g.addTag("uc_hunter"); g.triggerEvent("uc:hunt_on"); } } catch (e) {} }
  kTopUp(p);
}
let kLastReinf = -999;
function kTopUp(p) {                                                   // at least five on the hunt: the rest come running to you
  if (p.hasTag("uc_usurper")) return;
  if (system.currentTick - kLastReinf < 60) return; kLastReinf = system.currentTick;
  let have = 0; try { have = p.dimension.getEntities({ location: p.location, maxDistance: 64, tags: ["uc_hunter"] }).length; } catch (e) {}
  for (let i = have; i < 5; i++) {
    const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 4, at = groundAt(p.dimension, Math.floor(p.location.x + Math.cos(a) * r), Math.floor(p.location.z + Math.sin(a) * r));
    if (!at || Math.abs(at.y - p.location.y) > 8) continue;
    try { const g = p.dimension.spawnEntity(KREINF[i % KREINF.length], at); g.addTag("uc_hunter"); g.addTag("uc_reinforce"); system.runTimeout(() => { try { g.triggerEvent("uc:hunt_on"); } catch (e) {} }, 2); } catch (e) {}
  }
  try { p.dimension.playSound("mob.evocation_illager.prepare_summon", p.location, { volume: 1, pitch: 1.2 }); } catch (e) {}
}
function endHunter(g) {
  try { if (g.hasTag("uc_reinforce")) { g.remove(); return; } g.removeTag("uc_hunter"); g.triggerEvent("uc:hunt_off"); kMem.delete(g.id); } catch (e) {}
}
function endHunt(p) {
  try { p.removeTag("uc_hunted"); p.removeTag("uc_usurper"); } catch (e) {} huntT.delete(p.id);
  let still = false; try { still = world.getPlayers({ tags: ["uc_hunted"] }).some((o) => o.dimension.id === p.dimension.id); } catch (e) {}
  if (!still) { try { for (const g of p.dimension.getEntities({ tags: ["uc_hunter"] })) endHunter(g); } catch (e) {} }
}
// the soldiers' way to you: unstuck, swimming, bridging, pillaring, digging (Kingdom Evolution's assist)
function kDig(dim, x, y, z) {
  if (inCastle({ x, z })) return false;                                // (v2.47.85) never in the castle: its every block stays
  let b; try { b = dim.getBlock({ x, y, z }); } catch (e) { return false; }
  if (!b || b.isAir || b.isLiquid || !DIGGABLE.test(b.typeId)) return false;
  for (const [a, c, d] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { try { if (dim.getBlock({ x: x + a, y: y + c, z: z + d })?.typeId?.includes("lava")) return false; } catch (e) {} }
  try { dim.runCommand(`setblock ${x} ${y} ${z} air destroy`); return true; } catch (e) { return false; }
}
function kPlace(dim, x, y, z) {
  if (inCastle({ x, z })) return false;
  let b; try { b = dim.getBlock({ x, y, z }); } catch (e) { return false; }
  if (!b || !(b.isAir || b.isLiquid)) return false;
  try { for (const e of dim.getEntities({ location: { x: x + 0.5, y: y + 0.5, z: z + 0.5 }, maxDistance: 1.2 })) if (e.typeId !== "minecraft:item") return false; } catch (e) {}
  try { b.setType("minecraft:cobblestone"); dim.playSound("dig.stone", { x, y, z }); return true; } catch (e) { return false; }
}
function kPillar(g) {
  const dim = g.dimension, l = g.location, x = Math.floor(l.x), z = Math.floor(l.z), y0 = Math.floor(l.y);
  let below; try { below = dim.getBlock({ x, y: y0 - 1, z }); } catch (e) { return false; }
  if (!below || below.isAir || below.isLiquid) return false;
  let head; try { head = dim.getBlock({ x, y: y0 + 2, z }); } catch (e) {}
  if (head && !head.isAir && !head.isLiquid) { kDig(dim, x, y0 + 2, z); return false; }
  try { g.applyImpulse({ x: 0, y: 0.42, z: 0 }); } catch (e) { return false; }
  let n = 0; const id = system.runInterval(() => { n++; try { if (g.location.y >= y0 + 1.0) { kPlace(dim, x, y0, z); system.clearRun(id); } else if (n > 14) system.clearRun(id); } catch (e) { system.clearRun(id); } }, 1);
  return true;
}
function kBridge(g, nx, nz) {
  const dim = g.dimension, l = g.location, by = Math.floor(l.y), fx = Math.floor(l.x + nx), fz = Math.floor(l.z + nz);
  let gnd; try { gnd = dim.getBlock({ x: fx, y: by - 1, z: fz }); } catch (e) { return false; }
  if (gnd && (gnd.isAir || gnd.isLiquid)) { if (kPlace(dim, fx, by - 1, fz)) { try { g.applyImpulse({ x: nx * 0.1, y: 0, z: nz * 0.1 }); } catch (e) {} } return true; }
  return false;
}
function kSwim(g, t) {
  const gl = g.location, v = g.getVelocity(), dx = t.x - gl.x, dy = t.y - gl.y, dz = t.z - gl.z, hd = Math.hypot(dx, dz) || 1, s = Math.min(0.22, hd * 0.25);
  let head; try { head = g.dimension.getBlock({ x: Math.floor(gl.x), y: Math.floor(gl.y + 1.6), z: Math.floor(gl.z) }); } catch (e) {}
  const vy = dy > 0.4 || head?.isLiquid ? 0.1 : 0;
  try { g.applyImpulse({ x: (dx / hd * s - v.x) * 0.7, y: (vy - v.y) * 0.5, z: (dz / hd * s - v.z) * 0.7 }); } catch (e) {}
}
function kChase(g, t) {
  const now = system.currentTick, gl = g.location, dy = t.y - gl.y, hd = Math.hypot(t.x - gl.x, t.z - gl.z);
  const m = kMem.get(g.id) ?? { x: gl.x, z: gl.z, stuck: 0, cool: 0, bridge: 0 }; kMem.set(g.id, m);
  let wet = false; try { wet = g.isInWater; } catch (e) {}
  if (wet) { kSwim(g, t); m.x = gl.x; m.z = gl.z; m.stuck = 0; return; }
  const archer = g.typeId === "uc:knight_archer", need = archer ? 18 : 2.5, moved = Math.hypot(gl.x - m.x, gl.z - m.z);
  m.x = gl.x; m.z = gl.z; m.stuck = hd + Math.abs(dy) > need && moved < 0.05 ? m.stuck + 1 : 0;
  if (archer || now < m.cool) return;
  const nx = (t.x - gl.x) / (hd || 1), nz = (t.z - gl.z) / (hd || 1);
  if (dy > 2.2 && hd < 5.5) { m.cool = now + (kPillar(g) ? 10 : 4); return; }               // up on a tower
  if (dy < -3 && hd < 4) { kDig(g.dimension, Math.floor(gl.x), Math.floor(gl.y) - 1, Math.floor(gl.z)); m.cool = now + 8; return; }   // down in a pit
  if (now < m.bridge) { if (kBridge(g, nx, nz)) m.cool = now + 5; else m.bridge = 0; return; }
  if (m.stuck >= 4) {
    const by = Math.floor(gl.y), bx = Math.floor(gl.x + nx * 1.2), bz = Math.floor(gl.z + nz * 1.2); let acted = false;
    for (const o of [0, 1]) if (kDig(g.dimension, bx, by + o, bz)) acted = true;
    if (acted) m.cool = now + 4; else if (kBridge(g, nx, nz)) { m.bridge = now + 60; m.cool = now + 5; } else if (dy > 0.8) m.cool = now + (kPillar(g) ? 10 : 4);
    m.stuck = 2;
  }
}
system.runInterval(() => {
  let hunted = []; try { hunted = world.getPlayers({ tags: ["uc_hunted"] }); } catch (e) {}
  for (const p of hunted) {
    if (system.currentTick - (huntT.get(p.id) ?? system.currentTick) > 6000) { endHunt(p); continue; }   // five minutes without striking again: it dies down
    if (!huntT.has(p.id)) huntT.set(p.id, system.currentTick);
  }
  for (const d of ["overworld", "nether", "the_end"]) {
    let dim, hs = []; try { dim = world.getDimension(d); hs = dim.getEntities({ tags: ["uc_hunter"] }); } catch (e) { continue; }
    const ts = hunted.filter((p) => p.dimension.id === dim.id);
    for (const g of hs) {
      if (!ts.length) { endHunter(g); continue; }
      let t = ts[0], best = 1e9; for (const p of ts) { const dd = Math.hypot(p.location.x - g.location.x, p.location.y - g.location.y, p.location.z - g.location.z); if (dd < best) { best = dd; t = p; } }
      try { kChase(g, t.location); } catch (e) {}
      if (system.currentTick % 10 === 0) {                           // never smothered in a wall he pillared or dug into
        try { const l = g.location, x = Math.floor(l.x), y = Math.floor(l.y + 1.6), z = Math.floor(l.z), b = dim.getBlock({ x, y, z }); if (b && b.isSolid && DIGGABLE.test(b.typeId)) kDig(dim, x, y, z); } catch (e) {}
      }
    }
  }
  if (system.currentTick % 60 === 0) for (const p of hunted) kTopUp(p);
}, 4);
// arrest and jail
const kJail = new Map();
// (v2.47.92, Tryoo: "after they put me in the prison they still go for me and try to kill me when I am out - fix that; and after the prisoners
// are sent to the prison the soldiers, warriors and guards go back to their duties") every soldier of the kingdom near forgets the prisoner:
// off the hunt, the alarm called off, its foe forgotten (the reinforcements go home) - a posted guard walks back to his post
function calmAll(dim, at) {
  for (const g of kMil(dim, at, 200)) {
    try { g.removeTag("uc_hunter"); kMem.delete(g.id); if (g.hasTag("uc_reinforce")) { g.remove(); continue; } g.triggerEvent("uc:hunt_off"); g.triggerEvent("uc:alert_off"); } catch (e) {}
  }
}
// (v2.47.101, Tryoo: "when the intruder is put in the jail, take everything he carries and put it all in the chest in that basement") all he
// has - his bag, his hotbar, his armour, his off hand - goes into the nearest chest outside the cell (what does not fit, beside it)
function confiscate(p, j) {
  const dim = p.dimension; let best = null, bd = 1e9;
  for (let dx = -14; dx <= 14; dx++) for (let dz = -14; dz <= 14; dz++) for (let dy = -3; dy <= 3; dy++) {
    let b; try { b = dim.getBlock({ x: Math.floor(j.x) + dx, y: Math.floor(j.y) + dy, z: Math.floor(j.z) + dz }); } catch (x) { continue; }
    if (!b || !/chest|barrel/.test(b.typeId) || /ender/.test(b.typeId)) continue;
    const d = Math.hypot(dx, dz) + Math.abs(dy) * 2; if (d < 2.5 || d >= bd) continue;
    let c; try { c = b.getComponent("minecraft:inventory")?.container; } catch (x) {} if (!c) continue;
    best = { b, c }; bd = d;
  }
  const put = (it) => {
    if (!it) return;
    let left = it; try { if (best) left = best.c.addItem(it); } catch (x) {}
    if (left) { try { dim.spawnItem(left, best ? { x: best.b.location.x + 0.5, y: best.b.location.y + 1.2, z: best.b.location.z + 0.5 } : p.location); } catch (x) {} }
  };
  try { const c = p.getComponent("minecraft:inventory").container; for (let i = 0; i < c.size; i++) { const it = c.getItem(i); if (it) { c.setItem(i); put(it); } } } catch (x) {}
  try {
    const eq = p.getComponent("minecraft:equippable");
    for (const sl of [EquipmentSlot.Head, EquipmentSlot.Chest, EquipmentSlot.Legs, EquipmentSlot.Feet, EquipmentSlot.Offhand]) {
      const it = eq.getEquipment(sl); if (it) { eq.setEquipment(sl, undefined); put(it); }
    }
  } catch (x) {}
}
function arrest(p, beaten) {
  const j = nearJail(p); if (!j || p.hasTag("uc_jailed")) return false;
  const was = { dim: p.dimension, at: { ...p.location } };
  endHunt(p); calmAll(was.dim, was.at); system.runTimeout(() => calmAll(was.dim, was.at), 20);
  if (!beaten) { try { p.getComponent("minecraft:health").resetToMaxValue(); } catch (e) {} }
  p.addTag("uc_jailed");
  let gm = "survival"; try { gm = String(p.getGameMode()).toLowerCase(); p.setDynamicProperty("uc:jail_gm", gm); } catch (e) {}
  cmd(p, "gamemode adventure @s");
  kJail.set(p.id, system.currentTick + 1200);
  try { p.setDynamicProperty("uc:jail_until", system.currentTick + 1200); } catch (e) {}
  confiscate(p, j);
  try { p.teleport({ x: j.x, y: j.y, z: j.z }); } catch (e) {}
  try { p.onScreenDisplay.setTitle("§c§lARRESTED", { subtitle: "§7a minute in the kingdom's lock-up", fadeInDuration: 10, stayDuration: 60, fadeOutDuration: 20 }); } catch (e) {}
  return true;
}
function release(p) {
  const j = nearJail(p);
  p.removeTag("uc_jailed"); kJail.delete(p.id);
  let gm = "survival"; try { gm = String(p.getDynamicProperty("uc:jail_gm") ?? "survival"); } catch (e) {}
  cmd(p, `gamemode ${["creative", "adventure", "survival"].includes(gm) ? gm : "survival"} @s`);
  p.addTag("uc_pardoned"); system.runTimeout(() => { try { p.removeTag("uc_pardoned"); } catch (e) {} }, 600);
  try { calmAll(p.dimension, p.location); } catch (e) {}
  try { if (j?.e) p.teleport({ x: j.e[0], y: j.e[1], z: j.e[2] }); else if (j) p.teleport({ x: j.x + 6, y: j.y, z: j.z + 5 }); } catch (e) {}
  try { p.onScreenDisplay.setTitle("§a§lRELEASED", { subtitle: "§7behave yourself", fadeInDuration: 10, stayDuration: 50, fadeOutDuration: 20 }); } catch (e) {}
}
system.runInterval(() => {
  let js = []; try { js = world.getPlayers({ tags: ["uc_jailed"] }); } catch (e) {}
  for (const p of js) {
    if (!kJail.has(p.id)) kJail.set(p.id, system.currentTick + 1200);
    const left = Math.ceil((kJail.get(p.id) - system.currentTick) / 20);
    if (left <= 0) { release(p); continue; }
    say(p, `§cJail: ${left}s`, 25);
    const j = nearJail(p); if (j && Math.hypot(p.location.x - j.x, p.location.z - j.z) > 4) { try { p.teleport({ x: j.x, y: j.y, z: j.z }); } catch (e) {} }
  }
}, 20);
world.afterEvents.entityHurt.subscribe((e) => {
  try {
    const h = e.hurtEntity, a = e.damageSource?.damagingEntity;
    if (KCOURT.has(h?.typeId) && a?.typeId === "minecraft:player" && (KROYAL.has(h.typeId) || inCastle(h.location))) startHunt(a);
    if (h?.typeId === "minecraft:player" && h.hasTag("uc_hunted")) {
      huntT.set(h.id, huntT.get(h.id) ?? system.currentTick);
      if (a && KMIL.has(a.typeId) && h.hasTag("uc_usurper")) {                // off the throne; beaten to half a heart, then the lock-up
        try { h.getComponent("minecraft:riding")?.entityRidingOn?.getComponent("minecraft:rideable")?.ejectRiders(); } catch (x) {}
        const hp = h.getComponent("minecraft:health");
        if (hp && hp.currentValue <= 8) system.run(() => { try { hp.setCurrentValue(1); } catch (x) {} if (arrest(h, true)) h.removeTag("uc_usurper"); });
      } else if (a && KMIL.has(a.typeId)) { const hp = h.getComponent("minecraft:health"); if (hp && hp.currentValue <= hp.effectiveMax * 0.35) system.run(() => arrest(h)); }
    }
  } catch (x) {}
});
world.afterEvents.entityDie.subscribe((e) => {
  try {
    const d = e.deadEntity, a = e.damageSource?.damagingEntity;
    if (KCOURT.has(d?.typeId) && a?.typeId === "minecraft:player" && (KROYAL.has(d.typeId) || inCastle(d.location))) startHunt(a);
    if (d?.typeId === "minecraft:player" && d.hasTag("uc_hunted")) endHunt(d);
  } catch (x) {}
});
// the alarm: a bell rung calls the soldiers near it, to fight what is there
let kLastBell = -999;
world.afterEvents.playerInteractWithBlock.subscribe((e) => {
  try {
    if (e.block?.typeId !== "minecraft:bell" || system.currentTick - kLastBell < 100) return;
    kLastBell = system.currentTick;
    const dim = e.block.dimension, l = e.block.location, at = { x: l.x + 0.5, y: l.y + 1, z: l.z + 0.5 };
    let mk; try { mk = dim.spawnEntity("uc:alarm_marker", at); } catch (x) { return; }
    const crew = [];
    for (const g of kMil(dim, at, 150)) { if (g.hasTag("uc_hunter")) continue; try { g.triggerEvent("uc:alarm_on"); crew.push(g); } catch (x) {} }
    system.runTimeout(() => { try { mk.remove(); } catch (x) {} for (const g of crew) { try { g.triggerEvent("uc:alarm_off"); } catch (x) {} } }, 600);
  } catch (x) {}
});
world.afterEvents.worldLoad?.subscribe?.(() => { try { for (const m of world.getDimension("overworld").getEntities({ type: "uc:alarm_marker" })) m.remove(); } catch (e) {} });
// breaking a corpse: Silk Touch gives you that corpse (that pose) to place yourself; otherwise its bones / flesh and what it carried
world.afterEvents.playerBreakBlock.subscribe((e) => {
  const id = e.brokenBlockPermutation?.type?.id; if (!id || !CORPSE_IDS.includes(id)) return;
  let creative = false; try { creative = String(e.player.getGameMode()).toLowerCase() === "creative"; } catch (x) {}
  if (creative) return;
  let silk = false; try { silk = !!e.itemStackBeforeBreak?.getComponent("minecraft:enchantable")?.getEnchantment("silk_touch"); } catch (x) {}
  const at = { x: e.block.location.x + 0.5, y: e.block.location.y + 0.3, z: e.block.location.z + 0.5 }, look = FALLEN_VAR[CORPSE_IDS.indexOf(id)]?.[0] ?? "skeleton";
  const drops = silk ? [[id, 1]] : look === "zombie" ? [["minecraft:rotten_flesh", 1 + Math.floor(Math.random() * 3)], ["minecraft:iron_nugget", Math.floor(Math.random() * 3)]]
                                                      : [["minecraft:bone", 1 + Math.floor(Math.random() * 3)], ["minecraft:arrow", Math.floor(Math.random() * 3)]];
  for (const [it, n] of drops) { if (n > 0) try { e.dimension.spawnItem(new ItemStack(it, n), at); } catch (x) {} }
});
// corpses left as entities by v2.39 become corpse blocks where they lie
system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ type: "uc:fallen", location: p.location, maxDistance: 64 }); } catch (e) { continue; }
    for (const f of list) {
      let wakes = false, v = 0; try { wakes = f.getComponent("minecraft:variant")?.value === 1; v = f.getComponent("minecraft:mark_variant")?.value ?? 0; } catch (e) {}
      const l = f.location, dim = f.dimension; try { f.remove(); } catch (e) { continue; }
      const b = floorAt(dim, Math.floor(l.x), Math.floor(l.y), Math.floor(l.z)); if (b) layCorpse(b, Math.min(v, FALLEN_VAR.length - 1), wakes);
    }
  }
}, 40);
// ------------------------------------------------------------------ structures sit IN the land: under the floor the gaps are filled with earth,
// and round the edges the ground slopes away one block per block (grass on top), so nothing hangs over a slope with empty corners
const FILLABLE = ["minecraft:air", "minecraft:water", "minecraft:short_grass", "minecraft:tall_grass", "minecraft:fern", "minecraft:large_fern", "minecraft:snow_layer"];
function bedIn(dim, cx, fy, cz, h) {
  const R = 8;
  function* job() {
    for (let x = cx - h - R; x <= cx + h + R; x++) {
      for (let z = cz - h - R; z <= cz + h + R; z++) {
        const d = Math.max(0, Math.abs(x - cx) - h, Math.abs(z - cz) - h), top = fy - 1 - d;
        try { dim.fillBlocks(new BlockVolume({ x, y: top - 16, z }, { x, y: top - 1, z }), "minecraft:dirt", { blockFilter: { includeTypes: FILLABLE } }); } catch (e) {}
        { try { dim.fillBlocks(new BlockVolume({ x, y: top, z }, { x, y: top, z }), "minecraft:grass_block", { blockFilter: { includeTypes: FILLABLE } }); } catch (e) {} }
        yield;
      }
    }
  }
  try { system.runJob(job()); } catch (e) {}
}
// ------------------------------------------------------------------ (v2.47.22, Tryoo) Minecraft's fletching table does nothing; ours is a real crafting
// table for bows and arrows that looks the same. A fletching table you place, or tap, becomes ours (breaking it gives a fletching table back).
function toFletch(b) { try { const d = b.permutation.getState("minecraft:cardinal_direction"); b.setPermutation(BlockPermutation.resolve("uc:fletching_table", d ? { "minecraft:cardinal_direction": d } : {})); } catch (e) { try { b.setType("uc:fletching_table"); } catch (x) {} } }
world.afterEvents.playerPlaceBlock.subscribe((e) => { if (e.block?.typeId === "minecraft:fletching_table") toFletch(e.block); });
world.beforeEvents.playerInteractWithBlock.subscribe((e) => {
  if (e.block?.typeId !== "minecraft:fletching_table" || !e.isFirstEvent) return;
  const b = e.block; e.cancel = true; system.run(() => toFletch(b));
});
// ------------------------------------------------------------------ (v2.47.34, Tryoo) crafting stations with a pattern screen (craft_ui.py): tap the Weapon
// Forge, the Armourer's Bench or the Fletching Table and choose what to make - its pattern is laid on the bench; tap again and it opens: the
// piece in the middle, a line from each part to its slot. Fill the slots and take the finished piece from the slot under it (the parts are
// used then). Sneak + tap the pattern: choose again. Sneak + tap a bench with no pattern: the old crafting grid (the other packs' recipes).
const CRAFTDATA = {"recipes":{"katana":{"station":"forge","result":"uc:katana","count":1,"name":"Katana","icon":"textures/items/uc_katana","index":0,"button":"uc:button_forge","parts":[{"item":"uc:part_tamahagane_blade","n":1,"label":"Blade"},{"item":"uc:part_tsuba","n":1,"label":"Guard"},{"item":"uc:part_tsuka","n":1,"label":"Grip"},{"item":"uc:part_saya","n":1,"label":"Scabbard"}]},"nodachi":{"station":"forge","result":"uc:nodachi","count":1,"name":"Nodachi","icon":"textures/items/uc_nodachi","index":1,"button":"uc:button_forge","parts":[{"item":"uc:part_tamahagane_blade","n":2,"label":"Blade"},{"item":"uc:part_tsuba","n":1,"label":"Guard"},{"item":"uc:part_tsuka","n":1,"label":"Grip"},{"item":"uc:part_saya","n":2,"label":"Scabbard"}]},"tanto":{"station":"forge","result":"uc:tanto","count":1,"name":"Tanto","icon":"textures/items/uc_mw_tanto","index":2,"button":"uc:button_forge","parts":[{"item":"uc:part_dagger_blade","n":1,"label":"Blade"},{"item":"uc:part_tsuba","n":1,"label":"Guard"},{"item":"uc:part_tsuka","n":1,"label":"Grip"}]},"naginata":{"station":"forge","result":"uc:naginata","count":1,"name":"Naginata","icon":"textures/items/uc_mw_naginata","index":3,"button":"uc:button_forge","parts":[{"item":"uc:part_tamahagane_blade","n":1,"label":"Blade"},{"item":"uc:part_tsuba","n":1,"label":"Guard"},{"item":"minecraft:stick","n":2,"label":"Haft"}]},"yari":{"station":"forge","result":"uc:yari","count":1,"name":"Yari","icon":"textures/items/uc_yari","index":4,"button":"uc:button_forge","parts":[{"item":"uc:part_spearhead","n":1,"label":"Spearhead"},{"item":"minecraft:stick","n":2,"label":"Haft"}]},"kunai":{"station":"forge","result":"uc:kunai","count":1,"name":"Kunai","icon":"textures/items/uc_mw_kunai","index":5,"button":"uc:button_forge","parts":[{"item":"uc:part_dagger_blade","n":1,"label":"Blade"},{"item":"minecraft:string","n":1,"label":"Wrap"}]},"arming_sword":{"station":"forge","result":"uc:steel_sword","count":1,"name":"Steel Sword","icon":"textures/items/uc_mw_arming_sword","index":6,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_blade","n":1,"label":"Blade"},{"item":"uc:part_crossguard","n":1,"label":"Crossguard"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"},{"item":"uc:part_pommel","n":1,"label":"Pommel"}]},"longsword":{"station":"forge","result":"uc:longsword","count":1,"name":"Longsword","icon":"textures/items/uc_mw_longsword","index":7,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_blade","n":2,"label":"Blade"},{"item":"uc:part_crossguard","n":1,"label":"Crossguard"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"},{"item":"uc:part_pommel","n":1,"label":"Pommel"}]},"machete":{"station":"forge","result":"uc:machete","count":1,"name":"Machete","icon":"textures/items/uc_mw_messer","index":8,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_blade","n":1,"label":"Blade"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"}]},"hatchet":{"station":"forge","result":"uc:hatchet","count":1,"name":"Hatchet","icon":"textures/items/uc_mw_hatchet","index":9,"button":"uc:button_forge","parts":[{"item":"uc:part_axe_head","n":1,"label":"Head"},{"item":"minecraft:stick","n":1,"label":"Haft"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"}]},"dual_blades":{"station":"forge","result":"uc:dual_blades","count":1,"name":"Twin Daggers","icon":"textures/items/uc_fang","index":10,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_blade","n":2,"label":"Blades"},{"item":"uc:part_crossguard","n":2,"label":"Guards"},{"item":"uc:part_leather_grip","n":2,"label":"Grips"}]},"rondel":{"station":"forge","result":"uc:rondel","count":1,"name":"Rondel Dagger","icon":"textures/items/uc_mw_rondel","index":11,"button":"uc:button_forge","parts":[{"item":"uc:part_dagger_blade","n":1,"label":"Blade"},{"item":"uc:part_crossguard","n":1,"label":"Guard"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"},{"item":"uc:part_pommel","n":1,"label":"Pommel"}]},"lance":{"station":"forge","result":"uc:lance","count":1,"name":"Lance","icon":"textures/items/uc_mw_lance","index":12,"button":"uc:button_forge","parts":[{"item":"uc:part_spearhead","n":1,"label":"Tip"},{"item":"uc:part_steel_plate","n":1,"label":"Vamplate"},{"item":"minecraft:stick","n":3,"label":"Shaft"}]},"knight_helmet":{"station":"armour","result":"uc:knight_helmet","count":1,"name":"Knight's Plate - Great Helm","icon":"textures/items/knights_closed_helm","index":0,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":2,"label":"Plates"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"uc:part_red_swatch","n":1,"label":"Crest"}]},"knight_chestplate":{"station":"armour","result":"uc:knight_chestplate","count":1,"name":"Knight's Plate - Cuirass","icon":"textures/items/knights_knight_armour","index":1,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":4,"label":"Plates"},{"item":"uc:part_chainmail","n":1,"label":"Mail"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"uc:part_red_swatch","n":2,"label":"Surcoat"}]},"knight_leggings":{"station":"armour","result":"uc:knight_leggings","count":1,"name":"Knight's Plate - Cuisses","icon":"textures/items/knights_knights_leggings","index":2,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":3,"label":"Plates"},{"item":"uc:part_chainmail","n":1,"label":"Mail"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"}]},"knight_boots":{"station":"armour","result":"uc:knight_boots","count":1,"name":"Knight's Plate - Sabatons","icon":"textures/items/knights_leather_boots","index":3,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":1,"label":"Plates"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"minecraft:leather","n":1,"label":"Soles"}]},"templar_helmet":{"station":"armour","result":"uc:templar_helmet","count":1,"name":"Templar's Plate - Great Helm","icon":"textures/items/knights_great_helm","index":4,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":2,"label":"Plates"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"uc:part_white_swatch","n":1,"label":"Crest"}]},"templar_chestplate":{"station":"armour","result":"uc:templar_chestplate","count":1,"name":"Templar's Plate - Cuirass","icon":"textures/items/knights_crusader_armour_white","index":5,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":4,"label":"Plates"},{"item":"uc:part_chainmail","n":1,"label":"Mail"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"uc:part_white_swatch","n":2,"label":"Surcoat"}]},"templar_leggings":{"station":"armour","result":"uc:templar_leggings","count":1,"name":"Templar's Plate - Cuisses","icon":"textures/items/knights_crusader_leggings","index":6,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":3,"label":"Plates"},{"item":"uc:part_chainmail","n":1,"label":"Mail"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"}]},"templar_boots":{"station":"armour","result":"uc:templar_boots","count":1,"name":"Templar's Plate - Sabatons","icon":"textures/items/knights_leather_boots","index":7,"button":"uc:button_forge","parts":[{"item":"uc:part_steel_plate","n":1,"label":"Plates"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"minecraft:leather","n":1,"label":"Soles"}]},"shogun_helmet":{"station":"armour","result":"uc:shogun_helmet","count":1,"name":"Shogun's O-yoroi - Kabuto & Menpo","icon":"textures/items/Kabuto/daimyo_kabuto_red_horned1","index":8,"button":"uc:button_forge","parts":[{"item":"uc:part_lamellar_plate","n":2,"label":"Plates"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"minecraft:black_wool","n":1,"label":"Crest"}]},"shogun_chestplate":{"station":"armour","result":"uc:shogun_chestplate","count":1,"name":"Shogun's O-yoroi - Do & Sode","icon":"textures/items/daimyo_samurai_armour_red","index":9,"button":"uc:button_forge","parts":[{"item":"uc:part_lamellar_plate","n":4,"label":"Plates"},{"item":"uc:part_chainmail","n":1,"label":"Mail"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"minecraft:black_wool","n":2,"label":"Surcoat"}]},"shogun_leggings":{"station":"armour","result":"uc:shogun_leggings","count":1,"name":"Shogun's O-yoroi - Haidate","icon":"textures/items/knights_samurai_leggings_red","index":10,"button":"uc:button_forge","parts":[{"item":"uc:part_lamellar_plate","n":3,"label":"Plates"},{"item":"uc:part_chainmail","n":1,"label":"Mail"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"}]},"shogun_boots":{"station":"armour","result":"uc:shogun_boots","count":1,"name":"Shogun's O-yoroi - Suneate","icon":"textures/items/knights_leather_boots","index":11,"button":"uc:button_forge","parts":[{"item":"uc:part_lamellar_plate","n":1,"label":"Plates"},{"item":"uc:part_padded_lining","n":1,"label":"Lining"},{"item":"minecraft:leather","n":1,"label":"Soles"}]},"longbow":{"station":"fletch","result":"uc:longbow","count":1,"name":"Knight's Longbow","icon":"textures/items/long_bow/bow_standby","index":0,"button":"uc:button_fletch","parts":[{"item":"uc:part_bow_limb","n":2,"label":"Limbs"},{"item":"uc:part_bowstring","n":1,"label":"String"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"}]},"yumi":{"station":"fletch","result":"uc:yumi","count":1,"name":"Yumi","icon":"textures/items/yumi_bow/bow_standby","index":1,"button":"uc:button_fletch","parts":[{"item":"uc:part_bamboo_limb","n":2,"label":"Limbs"},{"item":"uc:part_bowstring","n":1,"label":"String"},{"item":"uc:part_leather_grip","n":1,"label":"Grip"}]},"arrows":{"station":"fletch","result":"minecraft:arrow","count":4,"name":"Arrow","icon":"textures/items/arrow","index":2,"button":"uc:button_fletch","parts":[{"item":"minecraft:flint","n":1,"label":"Head"},{"item":"minecraft:stick","n":1,"label":"Shaft"},{"item":"minecraft:feather","n":1,"label":"Fletching"}]}},"stations":{"forge":{"name":"Weapon Forge","title":"Weapon Forge","ids":["katana","nodachi","tanto","naginata","yari","kunai","arming_sword","longsword","machete","hatchet","dual_blades","rondel","lance"]},"armour":{"name":"Armourers Bench","title":"Armourer's Bench","ids":["knight_helmet","knight_chestplate","knight_leggings","knight_boots","templar_helmet","templar_chestplate","templar_leggings","templar_boots","shogun_helmet","shogun_chestplate","shogun_leggings","shogun_boots"]},"fletch":{"name":"Fletching Table","title":"Fletching Table","ids":["longbow","yumi","arrows"]}}};
// (v2.47.36, Tryoo) "when I open the bench it shows every craftable weapon and armour in the slots, and tapping one opens its recipe": one
// station on each bench (an invisible entity named for the bench - its name is the screen's title). Its slots: the pieces (0-12, shown
// copies), the parts (20-23), the finished piece (24), FORGE (25), BACK (26), and a hidden one (27) holding a paper named SEL<n>; - the
// screen shows that piece's pattern while it is there, the list when it is not (craft_ui.py). Tap a piece: it is put back, taken off you,
// and its pattern opens. Sneak + tap the bench: it is cleared for the old crafting grid (sneak + tap again); tap it to bring the station back.
const CRAFT = CRAFTDATA.recipes, STATIONS = CRAFTDATA.stations;
const STATION = { "uc:weapon_forge": "forge", "uc:armour_bench": "armour", "uc:fletching_table": "fletch" };
const MENU0 = 0, PART0 = 20, OUTI = 24, FORGEI = 25, BACKI = 26, SELI = 27, SHOWN = "§8a pattern";
const BUTTONS = new Set(["uc:button_forge", "uc:button_fletch", "uc:button_back"]);
function stationAt(dim, l, fam) {
  try { return dim.getEntities({ location: { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }, maxDistance: 0.9, families: [fam || "uc_station"] })[0]; } catch (e) { return undefined; }
}
function placeStation(b) {
  const st = STATION[b.typeId]; if (!st || stationAt(b.dimension, b.location)) return undefined;
  try { const e = b.dimension.spawnEntity(`uc:station_${st}`, { x: b.location.x + 0.5, y: b.location.y - 0.02, z: b.location.z + 0.5 }); e.nameTag = STATIONS[st].name; return e; } catch (x) { return undefined; }
}
function giveBack(e, from, to) {                              // what lies in these slots comes back out, on the bench
  try {
    const inv = e.getComponent("minecraft:inventory")?.container, l = e.location;
    if (inv) for (let i = from; i <= to; i++) { const it = inv.getItem(i); if (it) { e.dimension.spawnItem(it, { x: l.x, y: l.y + 1.2, z: l.z }); inv.setItem(i); } }
  } catch (x) {}
}
function dropStation(e) { giveBack(e, PART0, OUTI); try { e.remove(); } catch (x) {} }
world.afterEvents.playerPlaceBlock.subscribe((ev) => { if (STATION[ev.block?.typeId]) system.run(() => placeStation(ev.block)); });
world.beforeEvents.playerInteractWithBlock.subscribe((e) => {
  const b = e.block; if (!b || !STATION[b.typeId]) return;
  let snk = false; try { snk = e.player.isSneaking; } catch (x) {}
  if (snk) return;                                           // the old crafting grid
  e.cancel = true; if (!e.isFirstEvent) return;
  const p = e.player;
  system.run(() => { if (placeStation(b)) { try { p.sendMessage(`§7The ${STATIONS[STATION[b.typeId]].title} is ready - tap it.`); } catch (x) {} } });
});
world.beforeEvents.playerInteractWithEntity.subscribe((e) => {
  const t = e.target; if (!t || !t.typeId.startsWith("uc:station_")) return;
  let snk = false; try { snk = e.player.isSneaking; } catch (x) {}
  if (!snk) {                                                // a tap: the station opens - on its list (v2.47.37, Tryoo), the parts left in it back to you
    const p = e.player;
    system.run(() => {
      try {
        const inv = t.getComponent("minecraft:inventory").container, pin = p.getComponent("minecraft:inventory").container;
        for (let i = PART0; i <= OUTI; i++) { const it = inv.getItem(i); if (!it) continue; inv.setItem(i); const left = pin.addItem(it); if (left) p.dimension.spawnItem(left, p.location); }
        choose(inv);
      } catch (x) {}
    });
    return;
  }
  e.cancel = true; const p = e.player;
  system.run(() => { dropStation(t); try { p.sendMessage("§7Cleared for the crafting grid: sneak + tap the bench again. Tap it to bring the station back."); } catch (x) {} });
});
function partFits(it, need) {
  if (!it) return false;
  if (need.startsWith("#")) { try { return it.hasTag(need.slice(1)); } catch (x) { return false; } }
  return it.typeId === need;
}
const isShown = (it) => { try { return !!it && it.getLore().includes(SHOWN); } catch (x) { return false; } };
function shownCopy(k) { const R = CRAFT[k]; const it = new ItemStack(R.result, R.count); try { it.setLore(["§7Tap to see its pattern", SHOWN]); } catch (x) {} return it; }
function chosen(inv, st) {
  const m = inv.getItem(SELI); const r = /SEL(\d+);/.exec(m?.nameTag || ""); return r ? STATIONS[st].ids[Number(r[1])] : undefined;
}
function choose(inv, k) {
  if (!k) { inv.setItem(SELI); return; }
  const m = new ItemStack("minecraft:paper", 1); m.nameTag = `SEL${String(CRAFT[k].index).padStart(2, "0")};`; inv.setItem(SELI, m);
}
function stationTick(e) {
  const st = e.typeId.slice(11), S_ = STATIONS[st]; if (!S_) return;
  try { const l = e.location, b = e.dimension.getBlock({ x: Math.floor(l.x), y: Math.floor(l.y + 0.1), z: Math.floor(l.z) }); if (b && STATION[b.typeId] !== st) { dropStation(e); return; } } catch (x) { return; }
  let inv; try { inv = e.getComponent("minecraft:inventory").container; } catch (x) { return; }
  if (e.nameTag !== S_.name) try { e.nameTag = S_.name; } catch (x) {}
  let armed = false; try { armed = !!e.getDynamicProperty("uc:armed"); } catch (x) {}
  let pick, pressed = new Set(), taken = false;
  S_.ids.forEach((k, j) => {                                 // the list: a piece taken = that piece chosen
    const it = inv.getItem(MENU0 + j);
    if (it && isShown(it) && it.typeId === CRAFT[k].result) return;
    if (it) giveBack(e, MENU0 + j, MENU0 + j); else if (armed) { pick = k; taken = true; }
    inv.setItem(MENU0 + j, shownCopy(k));
  });
  const sel0 = chosen(inv, st), btn = sel0 ? CRAFT[sel0].button : (st === "fletch" ? "uc:button_fletch" : "uc:button_forge");
  for (const [i, id] of [[FORGEI, btn], [BACKI, "uc:button_back"]]) {
    const it = inv.getItem(i);
    if (it && it.typeId === id) continue;
    if (it && !BUTTONS.has(it.typeId)) giveBack(e, i, i); else if (armed) { pressed.add(i); taken = true; }
    inv.setItem(i, new ItemStack(id, 1));
  }
  try { e.setDynamicProperty("uc:armed", true); } catch (x) {}
  if (taken) takeShown(e);
  if (pick) {
    if (sel0 && sel0 !== pick) giveBack(e, PART0, PART0 + 3);   // another piece: the parts laid for the last one come back
    choose(inv, pick);
    try { e.dimension.playSound("item.book.page_turn", e.location, { volume: 1 }); } catch (x) {}
    return;
  }
  if (pressed.has(BACKI)) { choose(inv); try { e.dimension.playSound("item.book.page_turn", e.location, { volume: 0.8, pitch: 0.8 }); } catch (x) {} return; }
  if (pressed.has(FORGEI) && sel0) {
    const R = CRAFT[sel0];
    const ready = R.parts.every((pt, i) => { const it = inv.getItem(PART0 + i); return partFits(it, pt.item) && it.amount >= pt.n; });
    const out = inv.getItem(OUTI);
    const room = !out || (out.typeId === R.result && !isShown(out) && out.amount + R.count <= out.maxAmount);
    if (!ready || !room) { try { e.dimension.playSound("note.bass", e.location, { pitch: 0.6, volume: 0.8 }); } catch (x) {} return; }
    for (let i = 0; i < R.parts.length; i++) {
      const it = inv.getItem(PART0 + i); const left = it.amount - R.parts[i].n;
      if (left > 0) { it.amount = left; inv.setItem(PART0 + i, it); } else inv.setItem(PART0 + i);
    }
    if (out) { out.amount += R.count; inv.setItem(OUTI, out); } else inv.setItem(OUTI, new ItemStack(R.result, R.count));
    try { e.dimension.playSound(R.station === "fletch" ? "random.bow" : "random.anvil_use", e.location, { volume: 0.8 }); } catch (x) {}
  }
}
function takeShown(e) {                                      // a tapped piece or button, wherever it went: off the players near the bench
  let ps = []; try { ps = e.dimension.getPlayers({ location: e.location, maxDistance: 10 }); } catch (x) { return; }
  for (const p of ps) {
    try { const c = p.getComponent("minecraft:cursor_inventory"); if (c?.item && (BUTTONS.has(c.item.typeId) || isShown(c.item))) c.clear(); } catch (x) {}
    try {
      const inv = p.getComponent("minecraft:inventory").container;
      for (let i = 0; i < inv.size; i++) { const it = inv.getItem(i); if (it && (BUTTONS.has(it.typeId) || isShown(it))) inv.setItem(i); }
    } catch (x) {}
  }
}
system.runInterval(() => {
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ location: p.location, maxDistance: 10, families: ["uc_station"] }); } catch (x) { continue; }
    for (const e of list) { if (seen.has(e.id)) continue; seen.add(e.id); try { stationTick(e); } catch (x) {} }
    // the patterns v2.47.34 / 35 laid one by one: their parts back out, gone
    let old = []; try { old = p.dimension.getEntities({ location: p.location, maxDistance: 16, families: ["uc_craft"] }); } catch (x) {}
    for (const o of old) { giveBack(o, 0, 4); try { o.remove(); } catch (x) {} }
  }
}, 2);
world.afterEvents.entitySpawn.subscribe((ev) => {             // never on the ground
  try { const it = ev.entity; if (it?.typeId !== "minecraft:item") return; const st = it.getComponent("minecraft:item")?.itemStack; if (st && (BUTTONS.has(st.typeId) || isShown(st))) it.remove(); } catch (x) {}
});
// ------------------------------------------------------------------ (v2.47.37, Tryoo) the medieval items (medieval_items.py)
world.afterEvents.itemCompleteUse.subscribe((ev) => {
  const p = ev.source, id = ev.itemStack?.typeId; if (!id || !ok(p)) return;
  if (id === "uc:mead") { try { p.addEffect("regeneration", 160, { amplifier: 0 }); p.addEffect("nausea", 60, { amplifier: 0, showParticles: false }); } catch (x) {} return; }
  if (id === "uc:stew" || id === "uc:roast_leg") { try { p.addEffect("absorption", 400, { amplifier: 0, showParticles: false }); } catch (x) {} return; }
  if (id === "uc:whetstone") {                                // the most worn of our weapons in the hotbar gets a quarter back
    let inv; try { inv = p.getComponent("minecraft:inventory").container; } catch (x) { return; }
    let best = -1, worst = 0;
    for (let i = 0; i < 9; i++) {
      const it = inv.getItem(i); if (!it || !it.typeId.startsWith("uc:")) continue;
      const du = it.getComponent("minecraft:durability"); if (!du || it.typeId === "uc:whetstone") continue;
      const f = du.damage / du.maxDurability; if (f > worst) { worst = f; best = i; }
    }
    if (best < 0) { try { p.sendMessage("§7Nothing in your hotbar needs sharpening."); } catch (x) {} return; }
    const it = inv.getItem(best), du = it.getComponent("minecraft:durability");
    du.damage = Math.max(0, du.damage - Math.ceil(du.maxDurability * 0.25)); inv.setItem(best, it);
    try { p.dimension.playSound("block.grindstone.use", p.location, { volume: 0.8 }); } catch (x) {}
    try {                                                      // the stone wears
      const sel = p.selectedSlotIndex, ws = inv.getItem(sel);
      if (ws?.typeId === "uc:whetstone") { const wd = ws.getComponent("minecraft:durability"); if (wd.damage + 1 >= wd.maxDurability) { inv.setItem(sel); p.dimension.playSound("random.break", p.location); } else { wd.damage += 1; inv.setItem(sel, ws); } }
    } catch (x) {}
    return;
  }
  if (id === "uc:war_horn") {                                 // you and the kingdom's people near you: strength and speed
    try { p.dimension.playSound("raid.horn", p.location, { volume: 1.5 }); } catch (x) {}
    const buff = (e) => { for (const [fx, a] of [["strength", 0], ["speed", 0], ["resistance", 0]]) { try { e.addEffect(fx, 300, { amplifier: a }); } catch (x) {} } };
    buff(p);
    try { for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 16 })) { let fam; try { fam = e.getComponent("minecraft:type_family"); } catch (x) {}
      if (e.typeId === "minecraft:player" || fam?.hasTypeFamily("kingdom") || fam?.hasTypeFamily("knight")) buff(e); } } catch (x) {}
  }
});
// ------------------------------------------------------------------ (v2.47.37, Tryoo) their lives: by day each goes to its place (the game walks
// them there - lifestyle.py) and works; the king and queen wave to you, the butler bows to them, the knights salute you; by night the
// townspeople go to bed and sleep in it. Never while fighting or moving.
const LIFE = {"uc:blacksmith":{"work":"hammer","blocks":["minecraft:anvil","minecraft:chipped_anvil","minecraft:damaged_anvil","minecraft:smithing_table","minecraft:grindstone","uc:weapon_forge"],"sleep":true},"uc:bladesmith":{"work":"hammer","blocks":["minecraft:anvil","minecraft:chipped_anvil","minecraft:damaged_anvil","minecraft:smithing_table","minecraft:grindstone","uc:weapon_forge"],"sleep":true},"uc:swordsmith":{"work":"hammer","blocks":["minecraft:anvil","minecraft:chipped_anvil","minecraft:damaged_anvil","minecraft:smithing_table","minecraft:grindstone","uc:weapon_forge"],"sleep":true},"uc:armorer":{"work":"hammer","blocks":["minecraft:anvil","minecraft:chipped_anvil","minecraft:damaged_anvil","minecraft:blast_furnace","uc:armour_bench"],"sleep":true},"uc:townsfolk":{"work":"hoe","blocks":["minecraft:farmland","minecraft:composter","minecraft:hay_block"],"sleep":true},"uc:merchant":{"work":"show","blocks":["minecraft:barrel","minecraft:chest","minecraft:lectern"],"sleep":true},"uc:shopkeeper":{"work":"show","blocks":["minecraft:barrel","minecraft:chest","minecraft:lectern"],"sleep":true},"uc:king":{"work":"","blocks":[],"sleep":true},"uc:queen":{"work":"","blocks":[],"sleep":true},"uc:butler":{"work":"","blocks":[],"sleep":true},"uc:farmer":{"work":"hoe","blocks":["minecraft:farmland","minecraft:composter","minecraft:hay_block"],"sleep":true},"uc:chef":{"work":"show","blocks":["minecraft:smoker","minecraft:furnace","minecraft:barrel"],"sleep":true},"uc:miner":{"work":"hammer","blocks":["minecraft:grindstone","minecraft:anvil","minecraft:stonecutter_block"],"sleep":true},"uc:servant":{"work":"show","blocks":["minecraft:chest","minecraft:barrel","minecraft:lectern"],"sleep":true},"uc:priest":{"work":"","blocks":[],"sleep":true},"uc:noble":{"work":"","blocks":[],"sleep":true},"uc:child":{"work":"","blocks":[],"sleep":true},"uc:beggar":{"work":"","blocks":[],"sleep":false},"uc:prince":{"work":"","blocks":[],"sleep":true},"uc:princess":{"work":"","blocks":[],"sleep":true}};
const LIFEANIM = {"hammer":["animation.uc.life.hammer",1.0],"hoe":["animation.uc.life.hoe",1.2],"show":["animation.uc.life.show",2.4],"bow":["animation.uc.life.bow",1.6],"wave":["animation.uc.life.wave",2.0],"salute":["animation.uc.life.salute",1.6],"sword_swing":["animation.uc.life.sword_swing",0.55],"sit":["animation.uc.life.sit",4.0],"talk":["animation.uc.life.talk",2.4],"listen":["animation.uc.life.listen",3.0],"crossed":["animation.uc.life.crossed",3.0],"sleep":["animation.uc.life.sleep",2.0]};
const life = new Map();                                       // entity id -> { mode, until, block, asleep }
const isDay = () => { const t = world.getTimeOfDay(); return t < 12600 || t > 23400; };
function lifeFace(e, at) { try { const l = e.location; e.setRotation({ x: 0, y: Math.atan2(-(at.x - l.x), at.z - l.z) * 180 / Math.PI }); } catch (x) {} }
function lifePlay(e, k, loops, extra) {
  const [id, len] = LIFEANIM[k];
  try { e.playAnimation(id, { blendOutTime: 0.3, controller: "uc_life", stopExpression: `q.anim_time >= ${(len * loops).toFixed(2)} || q.hurt_time > 0${extra || " || q.ground_speed > 0.4"}` }); } catch (x) {}
  return Math.round(len * loops * 20);
}
function lifeBlock(e, ids, r) {
  const l = e.location, bx = Math.floor(l.x), by = Math.floor(l.y), bz = Math.floor(l.z);
  for (let d = 0; d <= r; d++) for (let dx = -d; dx <= d; dx++) for (let dz = -d; dz <= d; dz++) {
    if (Math.max(Math.abs(dx), Math.abs(dz)) !== d) continue;
    for (const dy of [0, -1, 1]) { try { const b = e.dimension.getBlock({ x: bx + dx, y: by + dy, z: bz + dz }); if (b && ids.includes(b.typeId)) return b; } catch (x) {} }
  }
  return undefined;
}
function lifeBusy(e) {
  try { if (e.dimension.getEntities({ location: e.location, maxDistance: 7, families: ["monster"] }).length) return true; } catch (x) {}   // trouble near: no work
  try { const v = e.getVelocity(); if (Math.hypot(v.x, v.z) > 0.06) return true; } catch (x) {}
  return false;
}
// (v2.47.84, Tryoo: "the sleep animation not showing properly for our mobs") a sleeper lies along the bed: its feet at the foot's end, facing
// away from the head, so the pose (laid back from the feet - lifestyle.py) puts its head on the pillow; one sleeper to a bed
const BEDDIR = [[0, 1], [-1, 0], [0, -1], [1, 0]];                         // direction: from the foot to the head (0 S, 1 W, 2 N, 3 E)
const BEDYAW = [180, -90, 0, 90];                                         // facing the foot (yaw: south 0, west 90, north 180, east -90)
function bedLie(b) {
  let d = 0, head = false; try { d = b.permutation.getState("direction") ?? 0; head = !!b.permutation.getState("head_piece_bit"); } catch (x) {}
  const [hx, hz] = BEDDIR[d] ?? [0, 1], f = head ? { x: b.location.x - hx, z: b.location.z - hz } : { x: b.location.x, z: b.location.z };
  return { key: `${f.x},${b.location.y},${f.z}`, yaw: BEDYAW[d] ?? 0, at: { x: f.x + 0.5 - hx * 0.5, y: b.location.y + 0.5625, z: f.z + 0.5 - hz * 0.5 } };
}
function bedTaken(key, id) { for (const [k, v] of life) if (k !== id && v.asleep && v.bed === key && world.getEntity(k)) return true; return false; }
function lifeTick(now) {
  const day = isDay(), seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ location: p.location, maxDistance: 48 }); } catch (x) { continue; }
    for (const e of list) {
      const R = LIFE[e.typeId]; if (!R || seen.has(e.id) || !ok(e)) continue; seen.add(e.id);
      let s = life.get(e.id); if (!s) { s = { mode: "", until: 0 }; life.set(e.id, s); }
      const mode = day ? "day" : "night";
      if (s.mode !== mode) {
        s.mode = mode; try { e.triggerEvent(day ? "uc:life_day" : "uc:life_night"); } catch (x) {}
        if (s.asleep) { s.asleep = false; unpose(e, "uc_life"); try { e.removeEffect("slowness"); } catch (x) {} }
      }
      if (s.asleep) {                                           // asleep: kept in bed until morning, a blow wakes them
        let hurt = false; try { hurt = e.getComponent("minecraft:health").currentValue < (s.hp ?? 1e9); } catch (x) {}
        if (hurt) { s.asleep = false; unpose(e, "uc_life"); try { e.removeEffect("slowness"); } catch (x) {} s.until = now + 200; continue; }
        try { e.addEffect("slowness", 60, { amplifier: 255, showParticles: false }); } catch (x) {}
        if (now >= s.until) s.until = now + lifePlay(e, "sleep", 10, " || q.ground_speed > 0.4");
        continue;
      }
      if (now < s.until || lifeBusy(e)) continue;
      if (!day) {
        if (!R.sleep) continue;
        const bed = lifeBlock(e, ["minecraft:bed"], 2); if (!bed) continue;
        const lie = bedLie(bed); if (!lie || bedTaken(lie.key, e.id)) { s.until = now + 100; continue; }
        try { e.teleport(lie.at, { rotation: { x: 0, y: lie.yaw } }); } catch (x) {}           // (v2.47.84) laid along the bed, head on the pillow
        try { e.setRotation({ x: 0, y: lie.yaw }); } catch (x) {}
        s.bed = lie.key; s.asleep = true; try { s.hp = e.getComponent("minecraft:health").currentValue; } catch (x) {}
        s.until = now + lifePlay(e, "sleep", 10, " || q.ground_speed > 0.4");
        continue;
      }
      if (R.blocks.length) {                                   // at work
        const b = lifeBlock(e, R.blocks, 2);
        if (b) { lifeFace(e, { x: b.location.x + 0.5, z: b.location.z + 0.5 }); s.until = now + lifePlay(e, R.work, 4) + 20 + Math.floor(Math.random() * 60); continue; }
        s.until = now + 40; continue;
      }
      if (!R.work) continue;                                   // (v2.47.41) the royals: no gestures
      if (R.work === "bow") {                                  // the butler, to the king or queen
        let lord; try { lord = e.dimension.getEntities({ location: e.location, maxDistance: 6, families: ["royal"] }).find((q) => q.typeId === "uc:king" || q.typeId === "uc:queen"); } catch (x) {}
        if (!lord) { try { lord = e.dimension.getEntities({ location: e.location, maxDistance: 6 }).find((q) => q.typeId === "uc:king" || q.typeId === "uc:queen"); } catch (x) {} }
        if (lord && Math.random() < 0.3) { lifeFace(e, lord.location); s.until = now + lifePlay(e, "bow", 1) + 300; } else s.until = now + 60;
        continue;
      }
      let near = false; try { near = Math.hypot(p.location.x - e.location.x, p.location.z - e.location.z) < 5 && Math.abs(p.location.y - e.location.y) < 3; } catch (x) {}
      if (near && Math.random() < 0.35) { lifeFace(e, p.location); s.until = now + lifePlay(e, R.work, 1) + 400; } else s.until = now + 40;
    }
  }
  if (Math.random() < 0.02) for (const id of [...life.keys()]) if (!world.getEntity(id)) life.delete(id);
}
system.runInterval(() => { try { lifeTick(system.currentTick); } catch (x) {} }, 20);
// ------------------------------------------------------------------ (v2.47.51, Tryoo) "make every entity have its own life: some like to wander,
// some to sit, some to talk, some to hang out". When nothing is going on (no fight, no work, no enemy near), each of our people picks what to do
// next by its own nature (some sit a lot, some are talkers, some can't stand still): sit down a while, talk with someone near (one talks, the
// other listens, then they swap), hang about near friends with arms crossed, or just wander (the game's own walking).
const routine = new Map();
const NATURE = [["wander", 4, "sit", 3, "talk", 2, "hang", 1], ["sit", 5, "talk", 2, "wander", 2, "hang", 1], ["talk", 5, "hang", 2, "wander", 2, "sit", 1],
                ["hang", 4, "talk", 3, "sit", 1, "wander", 2], ["wander", 6, "hang", 2, "sit", 1, "talk", 1]];
function natureOf(e) { let h = 0; for (const c of e.id) h = (h * 31 + c.charCodeAt(0)) | 0; return NATURE[Math.abs(h) % NATURE.length]; }
function pickActivity(e) {
  const n = natureOf(e); let tot = 0; for (let i = 1; i < n.length; i += 2) tot += n[i];
  let r = Math.random() * tot; for (let i = 0; i < n.length; i += 2) { r -= n[i + 1]; if (r <= 0) return n[i]; } return "wander";
}
function freeChair(e) {
  const l = e.location, dim = e.dimension; let best = null, bd = 99;
  for (let dx = -4; dx <= 4; dx++) for (let dz = -4; dz <= 4; dz++) for (let dy = -1; dy <= 1; dy++) {
    const q = { x: Math.floor(l.x) + dx, y: Math.floor(l.y) + dy, z: Math.floor(l.z) + dz };
    let b; try { b = dim.getBlock(q); } catch (x) { continue; }
    if (b?.typeId !== "uc:chair") continue;
    const k = `${q.x},${q.y},${q.z}`, who = seats.get(k); if (who && ok(world.getEntity(who))) continue;
    let face = "south"; try { face = b.permutation.getState("minecraft:cardinal_direction") || "south"; } catch (x) {}
    const f = FWD[face] || [0, 1]; if (!standable(dim, { x: q.x + f[0], y: q.y, z: q.z + f[1] })) continue;
    const d = dx * dx + dz * dz; if (d < bd) { bd = d; best = { q, face, f, key: `${q.x},${q.y},${q.z},${f[0]},${f[1]}` }; }
  }
  return best;
}
function sitChair(e, c) {
  seats.set(`${c.q.x},${c.q.y},${c.q.z}`, e.id);
  try { e.teleport({ x: c.q.x + 0.5 - c.f[0] * 0.08, y: c.q.y + 0.63, z: c.q.z + 0.5 - c.f[1] * 0.08 }, { rotation: { x: 0, y: YAW[c.face] ?? 0 } }); } catch (x) {}
}
function apart(e, m) {
  const a = e.location, b = m.location, dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
  if (d >= 1.4) return true;
  const ux = d > 0.05 ? dx / d : 1, uz = d > 0.05 ? dz / d : 0;
  for (const [cx, cz] of [[ux, uz], [-uz, ux], [uz, -ux], [-ux, -uz]]) {
    const to = { x: a.x + cx * 1.7, y: a.y, z: a.z + cz * 1.7 };
    if (standable(e.dimension, to)) { try { m.teleport(to); return true; } catch (x) {} }
  }
  return false;
}
function routineStop(e, r) {
  if (!r || !r.act || r.act === "wander") return;
  unpose(e, "uc_routine"); try { e.removeEffect("slowness"); } catch (x) {}
  if (r.chair) {                                                        // up from the chair, a step in front of it
    const [x, y, z, fx, fz] = r.chair.split(",").map(Number); if (seats.get(`${x},${y},${z}`) === e.id) seats.delete(`${x},${y},${z}`);
    try { e.teleport({ x: x + 0.5 + fx, y, z: z + 0.5 + fz }); } catch (x_) {} r.chair = null;
  }
  if (r.partner) { const q = routine.get(r.partner); const pe = world.getEntity(r.partner); if (q && pe) { routineStop(pe, q); q.act = ""; q.until = 0; } }
  r.act = ""; r.partner = null;
}
function routinePlay(e, k, ticks) {
  const [id] = LIFEANIM[k];
  try { e.playAnimation(id, { blendOutTime: 0.35, controller: "uc_routine", stopExpression: "q.hurt_time > 0 || q.has_target || q.is_delayed_attacking" }); } catch (x) {}
  try { e.addEffect("slowness", ticks + 10, { amplifier: 255, showParticles: false }); } catch (x) {}
}
function quietFor(e, now) {
  if (finishing(e.id) || stunned(e)) return false;
  const ns = npcS.get(e.id); if (ns && ns.move) return false;
  const lf = life.get(e.id); if (lf && (lf.asleep || lf.until > now)) return false;
  try { if (e.getComponent("minecraft:riding")?.entityRidingOn) return false; } catch (x) {}
  try { if (e.target) return false; } catch (x) {}
  try { if (e.dimension.getEntities({ location: e.location, maxDistance: 10, families: ["monster"] }).some((m) => m.id !== e.id && !m.matches({ families: ["samurai_clan"] }))) return false; } catch (x) {}
  return true;
}
function routineTick(now) {
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = [];
    try { list = [...p.dimension.getEntities({ location: p.location, maxDistance: 40, families: ["humanoid"], excludeFamilies: ["boss", "court"] }),
                  ...p.dimension.getEntities({ location: p.location, maxDistance: 40, families: ["uc_npc"], excludeFamilies: ["court"] })]; } catch (x) { continue; }
    for (const e of list) {
      if (seen.has(e.id) || !ok(e) || e.typeId === "minecraft:player") continue; seen.add(e.id);
      let r = routine.get(e.id); if (!r) { r = { act: "", until: now + 40 + Math.floor(Math.random() * 200), hp: 0 }; routine.set(e.id, r); }
      if (!isDay() && LIFE[e.typeId]?.sleep) { if (r.act) routineStop(e, r); continue; }      // (v2.47.94) at night a sleeper goes to bed, no sitting about
      let hp = 0; try { hp = e.getComponent("minecraft:health").currentValue; } catch (x) {}
      const hurt = r.hp && hp < r.hp; r.hp = hp;
      if (hurt || !quietFor(e, now)) { if (r.act) routineStop(e, r); r.until = Math.max(r.until, now + 200); continue; }
      if (r.act && now < r.until) continue;
      if (r.act) { routineStop(e, r); r.until = now + 60 + Math.floor(Math.random() * 160); continue; }     // a pause between things
      if (now < r.until) continue;
      // (v2.47.85, Tryoo) soldiers keep their manners: a bow when the King, the Queen or their children pass; no sitting about
      const sold = KMIL.has(e.typeId);
      if (sold && now >= (r.bowed ?? 0)) {
        let roy; try { roy = e.dimension.getEntities({ location: e.location, maxDistance: 5, families: ["court"] }).find((m) => KROYAL.has(m.typeId)); } catch (x) {}
        if (roy) { r.bowed = now + 1200; lifeFace(e, roy.location); r.act = "bow"; r.until = now + 40; routinePlay(e, "bow", 40); continue; }
      }
      if (e.hasTag("uc_post") || e.hasTag("uc_drill")) { r.until = now + 200; continue; }        // at their post / at drill: nothing else
      const act = sold ? (["stand", "stand", "talk", "stand"][Math.floor(Math.random() * 4)]) : pickActivity(e), dur = 200 + Math.floor(Math.random() * 300);
      if (act === "stand") { r.act = "stand"; r.until = now + dur; cPlay(e, "attend", "uc_routine"); cHold(e, dur); continue; }
      // (Tryoo: "I don't want anyone sitting on the floor inside the castle - if they want to sit, they sit on a chair") a free chair near, or not at all
      if (act === "sit") { const c = freeChair(e); if (!c) { r.act = "wander"; r.until = now + dur; continue; } sitChair(e, c); r.act = "sit"; r.chair = c.key; r.until = now + dur; routinePlay(e, "sit", dur); continue; }
      if (act === "talk" || act === "hang") {
        let mate; try { mate = e.dimension.getEntities({ location: e.location, maxDistance: act === "talk" ? 5 : 9, families: ["humanoid"], excludeFamilies: ["boss", "court"] })
          .concat(e.dimension.getEntities({ location: e.location, maxDistance: act === "talk" ? 5 : 9, families: ["uc_npc"], excludeFamilies: ["court"] }))
          .find((m) => m.id !== e.id && m.typeId !== "minecraft:player" && !(routine.get(m.id)?.act) && quietFor(m, now) && !m.hasTag("uc_post") && !m.hasTag("uc_drill") && (!sold || KMIL.has(m.typeId))); } catch (x) {}
        if (!mate) { r.until = now + 100; continue; }
        // (Tryoo: "two people talking - some go inside each other") they stand apart, face to face, never in one another
        if (act === "talk" && !apart(e, mate)) { r.until = now + 100; continue; }
        lifeFace(e, mate.location); lifeFace(mate, e.location);
        const q = routine.get(mate.id) || { act: "", until: 0, hp: 0 }; routine.set(mate.id, q);
        if (act === "talk") {
          r.act = "talk"; q.act = "talk"; r.partner = mate.id; q.partner = null; r.until = q.until = now + dur;
          routinePlay(e, "talk", dur); routinePlay(mate, "listen", dur);
          system.runTimeout(() => { if (r.act === "talk" && ok(e) && ok(mate)) { routinePlay(e, "listen", Math.floor(dur / 2)); routinePlay(mate, "talk", Math.floor(dur / 2)); } }, Math.floor(dur / 2));
        } else { r.act = "hang"; r.until = now + dur; routinePlay(e, "crossed", dur); }
        continue;
      }
      r.act = "wander"; r.until = now + dur;                     // the game's own wandering
    }
  }
}
system.runInterval(() => { try { routineTick(system.currentTick); } catch (x) {} }, 20);
world.afterEvents.entityRemove.subscribe((e) => { routine.delete(e.removedEntityId); });
// ================================================================== (v2.47.69, Tryoo) the royal court. Each lives by his own ways (the
// groups royal_court.py made; their poses there too): the King now holds court on his throne (Lord Protector Edwin at his right hand, the
// Butler before him serving), now strolls his castle, now goes down to the market to see his people (the two with him); the Queen sits her
// throne, tends the garden, reads and writes her letters, the Assassin now at her side, now walking the castle and checking all is well;
// the Prince trains with Sir Cedric at the dummies - a word first, then they cross swords; the Princess shoots at the targets with Bram the
// Huntsman, walks the garden, reads. They talk with each other - you hear it (under your own words) when you are near. By night: to bed.
const COURTANIM = {"none":["animation.uc.court.none",0.05],"throne":["animation.uc.court.throne",4.0],"serve":["animation.uc.court.serve",3.0],"attend":["animation.uc.court.attend",4.0],"read":["animation.uc.court.read",4.0],"tend":["animation.uc.court.tend",2.4],"draw":["animation.uc.court.draw",1.4],"spar_guard":["animation.uc.court.spar_guard",2.0]};
const CT = { "uc:king": "king", "uc:queen": "queen", "uc:prince": "prince", "uc:princess": "princess", "uc:royal_knight": "knight", "uc:butler": "butler",
  "uc:assassin": "assassin", "uc:prince_tutor": "tutor", "uc:huntsman": "huntsman" };
const CNAME = { king: "King Aldric", queen: "Queen Elyria", prince: "Prince Alaric", princess: "Princess Elowen", knight: "Lord Edwin", butler: "The Butler",
  assassin: "The Assassin", tutor: "Sir Cedric", huntsman: "Bram" };
const chats = new Map();                                     // player -> the court's words he hears (shown under his own)
const court = new Map(), seats = new Map();
const cRole = (e) => CT[e?.typeId];
const cName = (e) => { let n = ""; try { n = e.nameTag; } catch (x) {} return n || CNAME[cRole(e)] || "?"; };
const d2 = (a, b) => { const dx = a.x - b.x, dz = a.z - b.z; return dx * dx + dz * dz; };
function cS(e) { let s = court.get(e.id); if (!s) { s = { m: "", until: 0, seat: null, post: null, scene: null, talk: 0, next: 0 }; court.set(e.id, s); } return s; }
// (v2.47.101, Tryoo: "when someone attacks while they are talking, they stay in the talking animation and attack at the same time") a fight
// ends the talk at once - for the one hit, the one who hits, and the one they were talking with
function fightBreaks(e) {
  if (!e) return; let id; try { id = e.id; } catch (x) { return; }
  const r = routine.get(id);
  if (r && r.act && r.act !== "wander") { try { routineStop(e, r); } catch (x) {} r.until = 0; }
  const s = court.get(id);
  if (s && !s.seat && !s.post) { try { cFree(e); } catch (x) {} s.scene = null; s.talk = 0; }
}
world.afterEvents.entityHurt.subscribe((ev) => { try { fightBreaks(ev.hurtEntity); const a = ev.damageSource?.damagingEntity; if (a && a.typeId !== "minecraft:player") fightBreaks(a); } catch (x) {} });
world.afterEvents.entityHitEntity.subscribe((ev) => { try { if (ev.damagingEntity?.typeId !== "minecraft:player") fightBreaks(ev.damagingEntity); fightBreaks(ev.hitEntity); } catch (x) {} });
function cPlay(e, k, ctl) {
  const a = COURTANIM[k] || LIFEANIM[k]; if (!a) return 0;
  try { e.playAnimation(a[0], { blendOutTime: 0.25, controller: ctl || "uc_court", stopExpression: "q.hurt_time > 0 || q.has_target || q.is_delayed_attacking" }); } catch (x) {}
  return Math.round(a[1] * 20);
}
function cHold(e, t) { try { e.addEffect("slowness", t, { amplifier: 255, showParticles: false }); } catch (x) {} }
function cFree(e) { cPlay(e, "none"); try { e.removeEffect("slowness"); } catch (x) {} }
function cMode(e, s, m) { if (s.m === m) return; s.m = m; try { e.triggerEvent(m === "stroll" || m === "free" ? "uc:court_free" : "uc:court_" + m); } catch (x) {} }
function courtSay(e, line) {
  const t = `§6${cName(e)}§7: §f${line}`, until = system.currentTick + 70;
  for (const p of world.getAllPlayers()) { try { if (p.dimension.id === e.dimension.id && d2(p.location, e.location) < 18 * 18 && Math.abs(p.location.y - e.location.y) < 8) chats.set(p.id, { t, until }); } catch (x) {} }
  if (!cS(e).seat && !cS(e).post) cPlay(e, "talk", "uc_court_talk");
}
function busyFight(e) { try { if (e.target) return true; } catch (x) {} try { return e.getComponent("minecraft:health").currentValue < (cS(e).hp ?? 1e9); } catch (x) { return false; } }
// ---- their talk: a scene of lines, one every three seconds, the two facing each other
const CONVO = {
  "king|knight": [[[0, "Any word from the borders, Edwin?"], [1, "Quiet, my king. The bandits keep to the hills since we burned their camp."], [0, "Good. Keep it so."]],
                  [[1, "Your Majesty should not ride out without me."], [0, "I have not ridden anywhere in years, old friend."], [1, "Then I will make sure it stays that way."]],
                  [[0, "Do you remember the siege of Greywater?"], [1, "I remember the mud, my king. Mostly the mud."], [0, "Ha! The mud won that day."]]],
  "king|butler": [[[1, "Your wine, Your Majesty."], [0, "Is it the good one?"], [1, "It is always the good one, sire."]],
                  [[0, "What is on the table tonight?"], [1, "Roast boar, cheese from the valley, and the Queen's honey cakes."], [0, "Then the day was worth it."]],
                  [[1, "The council waits in the hall, sire."], [0, "Let them wait. Kings are never late - everyone else is early."]]],
  "king|queen": [[[1, "You look tired, my love."], [0, "A crown is heavier than it looks."], [1, "Then let me carry half of it."]],
                 [[0, "The harvest was good this year."], [1, "Then lower the tax for the farms by the river."], [0, "...You always win these talks."]]],
  "king|prince": [[[0, "How goes your training, son?"], [1, "Sir Cedric says I hold the sword like a broom."], [0, "Ha! He said the same to me. Keep at it."]]],
  "queen|assassin": [[[1, "My queen. The east wall is clear, the gate guards are awake."], [0, "And the merchant with the gold teeth?"], [1, "Watched. He sells honest bread. Mostly."]],
                     [[0, "Walk with me a while."], [1, "Always, my queen. Two steps behind."]]],
  "queen|princess": [[[0, "Elowen, your sleeves are full of arrows again."], [1, "Bram says a good archer keeps them close, mother."], [0, "In the quiver, darling. Not in the sleeves."]]],
  "queen|butler": [[[0, "Are the guest rooms ready?"], [1, "Aired, swept, and the cat removed, my queen."], [0, "Again?"], [1, "Again."]]],
  "prince|tutor": [[[1, "Feet apart, Your Highness. A sword is held by the legs, not the arms."], [0, "Then why do my arms hurt so much?"], [1, "Because your legs were lazy."]],
                   [[0, "When can I fight a real enemy?"], [1, "When you stop fighting the dummy and winning by a hair."]]],
  "prince|princess": [[[1, "I hit the target four times today."], [0, "I hit the dummy forty times!"], [1, "The dummy does not move, brother."]]],
  "princess|huntsman": [[[1, "Breathe out, then loose. The arrow flies on the quiet."], [0, "Like this?"], [1, "Like that. The bird never knew."]],
                        [[0, "Bram, will you take me to the forest one day?"], [1, "When your mother says yes, Your Highness."], [0, "...So never."]]],
  "knight|butler": [[[0, "Have you ever used that dagger you hide?"], [1, "Which dagger, my lord?"], [0, "...Exactly."]]],
  "assassin|knight": [[[0, "Your armour squeaks, old man. I heard you three halls away."], [1, "Good. Then the enemy hears me coming and runs."]]],
};
function sceneTalk(a, b, lines, then) {
  const sa = cS(a), sb = cS(b), now = system.currentTick; sa.talk = sb.talk = now + lines.length * 60 + 20;
  if (!sa.seat && !sa.post) lifeFace(a, b.location); if (!sb.seat && !sb.post) lifeFace(b, a.location);
  lines.forEach(([w, line], i) => system.runTimeout(() => { const sp = w === 0 ? a : b; if (ok(sp)) courtSay(sp, line); }, i * 60));
  if (then) system.runTimeout(then, lines.length * 60);
}
function tryChat(e, now) {
  const s = cS(e); if (s.talk > now || s.scene || Math.random() > 0.025) return;
  let near = []; try { near = e.dimension.getEntities({ location: e.location, maxDistance: 5, families: ["court"] }); } catch (x) { return; }
  for (const o of near) {
    if (o.id === e.id || cS(o).talk > now || cS(o).scene) continue;
    const k1 = cRole(e) + "|" + cRole(o), k2 = cRole(o) + "|" + cRole(e), set = CONVO[k1] || CONVO[k2]; if (!set) continue;
    const pick = set[Math.floor(Math.random() * set.length)]; CONVO[k1] ? sceneTalk(e, o, pick) : sceneTalk(o, e, pick); return;
  }
}
// ---- the throne
const YAW = { south: 0, west: 90, north: 180, east: -90 }, FWD = { south: [0, 1], north: [0, -1], west: [-1, 0], east: [1, 0] };
function nearThrone(e, r) {                                      // (v2.47.84) the King takes the King's throne when it is there; the Queen hers
  if (e.typeId === "uc:king") { const k = nearThroneOf(e, r + 1, "uc:king_throne"); if (k) return k; }
  return nearThroneOf(e, r, "uc:throne");
}
// (v2.47.92, Tryoo: "do something so the guards do not go on the throne - they just go on it") a soldier (or any of the household but the
// King and Queen) who walks up on a throne is set down off it, a step in front of it, and turned away
const THRONES = new Set(["uc:throne", "uc:king_throne"]);
system.runInterval(() => {
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    if (!inCastle(p.location)) continue;
    let near = []; try { near = p.dimension.getEntities({ location: p.location, maxDistance: 64, families: ["humanoid"] }); } catch (x) {}
    for (const e of near) {
      if (seen.has(e.id) || e.typeId === "minecraft:player" || e.typeId === "uc:king" || e.typeId === "uc:queen") continue; seen.add(e.id);
      let b; try { const l = e.location; b = e.dimension.getBlock({ x: Math.floor(l.x), y: Math.floor(l.y - 0.01), z: Math.floor(l.z) }); if (!THRONES.has(b?.typeId)) b = e.dimension.getBlock({ x: Math.floor(l.x), y: Math.floor(l.y + 0.2), z: Math.floor(l.z) }); } catch (x) { continue; }
      if (!THRONES.has(b?.typeId)) continue;
      try { if (e.getComponent("minecraft:riding")?.entityRidingOn) continue; } catch (x) {}
      let face = "south"; try { face = b.permutation.getState("minecraft:cardinal_direction") || "south"; } catch (x) {}
      const f = FWD[face] || [0, 1], at = { x: b.location.x + 0.5 + f[0] * 2, y: b.location.y, z: b.location.z + 0.5 + f[1] * 2 };
      try { e.teleport(at, { facingLocation: { x: at.x + f[0] * 4, y: at.y + 1.6, z: at.z + f[1] * 4 } }); } catch (x) {}
    }
  }
}, 10);
// (v2.47.92, Tryoo: "make all the entities open and close the fence gates") one of ours walking into a closed fence gate opens it (the gate
// ahead of him, at his feet), and it shuts again once nobody stands in or by it. (The game's path-finding still treats a shut gate as a fence,
// so they take a gate when their way leads them into it, as a door is taken.)
const gatesOpen = new Map();                                            // "dim|x,y,z" -> the tick it was opened
function gateAt(dim, x, y, z) { try { const b = dim.getBlock({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) }); return b && b.typeId.endsWith("fence_gate") ? b : undefined; } catch (e) { return undefined; } }
system.runInterval(() => {
  const now = system.currentTick, seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ location: p.location, maxDistance: 40, families: ["humanoid"] }); } catch (x) { continue; }
    for (const e of list) {
      if (seen.has(e.id) || e.typeId === "minecraft:player") continue; seen.add(e.id);
      let v, l, d; try { v = e.getVelocity(); l = e.location; d = e.getViewDirection(); } catch (x) { continue; }
      const m = Math.hypot(v.x, v.z), walking = m >= 0.03, dm = Math.hypot(d.x, d.z) || 1;
      const ux = walking ? v.x / m : d.x / dm, uz = walking ? v.z / m : d.z / dm;   // stopped against a shut gate: the way he faces
      if (!walking) { try { if (e.hasTag("uc_post") || e.hasTag("uc_placed") && life.get(e.id)?.asleep) continue; } catch (x) {} }
      for (const s of walking ? [0, 0.8, 1.4] : [0.7]) {
        const b = gateAt(e.dimension, l.x + ux * s, l.y + 0.1, l.z + uz * s); if (!b) continue;
        try { if (!b.permutation.getState("open_bit")) { b.setPermutation(b.permutation.withState("open_bit", true)); e.dimension.playSound("open.fence_gate", b.location, { volume: 0.6 }); } } catch (x) {}
        gatesOpen.set(`${e.dimension.id}|${b.location.x},${b.location.y},${b.location.z}`, now); break;
      }
    }
  }
  for (const [k, t0] of gatesOpen) {
    if (now - t0 < 30) continue;
    const [did, xyz] = k.split("|"), [x, y, z] = xyz.split(",").map(Number);
    try {
      const dim = world.getDimension(did), at = { x: x + 0.5, y: y + 0.5, z: z + 0.5 };
      if (dim.getEntities({ location: at, maxDistance: 1.8, excludeTypes: ["minecraft:item", "minecraft:xp_orb"] }).length) continue;
      const b = gateAt(dim, x, y, z); if (b && b.permutation.getState("open_bit")) { b.setPermutation(b.permutation.withState("open_bit", false)); dim.playSound("close.fence_gate", at, { volume: 0.6 }); }
    } catch (x) {}
    gatesOpen.delete(k);
  }
}, 5);
function nearThroneOf(e, r, id) {
  const l = e.location;
  for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) for (let dy = -1; dy <= 1; dy++) {
    let b; try { b = e.dimension.getBlock({ x: Math.floor(l.x) + dx, y: Math.floor(l.y) + dy, z: Math.floor(l.z) + dz }); } catch (x) { continue; }
    if (b?.typeId !== id) continue;
    const key = `${b.location.x},${b.location.y},${b.location.z}`, who = seats.get(key);
    if (who && who !== e.id && ok(world.getEntity(who))) continue;
    return b;
  }
  return null;
}
function seat(e, s, b) {
  let face = "south"; try { face = b.permutation.getState("minecraft:cardinal_direction") || "south"; } catch (x) {}
  const f = FWD[face] || [0, 1], at = { x: b.location.x + 0.5 - f[0] * 0.08, y: b.location.y + 0.63, z: b.location.z + 0.5 - f[1] * 0.08 };
  try { e.teleport(at, { facingLocation: { x: at.x + f[0] * 4, y: at.y + 1, z: at.z + f[1] * 4 } }); } catch (x) {}
  s.seat = { key: `${b.location.x},${b.location.y},${b.location.z}`, at, f }; seats.set(s.seat.key, e.id);
  cPlay(e, "throne"); cHold(e, 200);
}
function unseat(e, s) {
  if (!s.seat) return; seats.delete(s.seat.key); const { at, f } = s.seat; s.seat = null; cFree(e);
  try { e.teleport({ x: at.x + f[0] * 1.2, y: at.y + 0.4, z: at.z + f[1] * 1.2 }); } catch (x) {}
}
// (v2.47.72, Tryoo: "add to sit on the throne, so I can click to sit") you ride an unseen seat (uc:seat) laid on it; sneak to get up.
// One the King or the Queen sits on is theirs; one you sit on, they leave to you.
const SEATS = new Map();                                           // seat entity id -> the throne it is on
function throneSit(p, b) {
  if (!p || !b) return;
  try { if (p.getComponent("minecraft:riding")?.entityRidingOn) return; } catch (x) {}
  const key = `${b.location.x},${b.location.y},${b.location.z}`, who = seats.get(key);
  if (who) { if (ok(world.getEntity(who))) { try { p.sendMessage(b.typeId === "uc:chair" ? "§7Someone already sits on this chair." : "§7Someone already sits on this throne."); } catch (x) {} return; } seats.delete(key); }
  let face = "south"; try { face = b.permutation.getState("minecraft:cardinal_direction") || "south"; } catch (x) {}
  const f = FWD[face] || [0, 1];
  let s; try { s = b.dimension.spawnEntity("uc:seat", { x: b.location.x + 0.5 - f[0] * 0.08, y: b.location.y, z: b.location.z + 0.5 - f[1] * 0.08 }); } catch (x) { return; }
  try { s.setRotation({ x: 0, y: YAW[face] ?? 0 }); } catch (x) {}
  let r = false; try { r = s.getComponent("minecraft:rideable").addRider(p); } catch (x) {}
  if (!r) { try { s.remove(); } catch (x) {} return; }
  seats.set(key, s.id); SEATS.set(s.id, key);
  if (b.typeId !== "uc:chair" && inCastle(p.location)) usurp(p);
}
// (v2.47.85, Tryoo: "if anyone sits on the King's or the Queen's throne, the guards near will arrest him or beat him to half a heart") the
// guards within 32 blocks go for him (no others are called in); beaten down to half a heart he is dragged to the lock-up
function usurp(p) {
  if (!fair(p) || p.hasTag("uc_jailed") || p.hasTag("uc_pardoned")) return;
  const gs = kMil(p.dimension, p.location, 32).filter((g) => g.typeId !== "uc:assassin"); if (!gs.length) return;
  p.addTag("uc_usurper"); p.addTag("uc_hunted"); huntT.set(p.id, system.currentTick);
  try { p.onScreenDisplay.setTitle("§c§lGUARDS!", { subtitle: "§7someone sits on the throne", fadeInDuration: 5, stayDuration: 40, fadeOutDuration: 15 }); } catch (e) {}
  for (const g of gs) { try { if (!g.hasTag("uc_hunter")) { g.addTag("uc_hunter"); g.triggerEvent("uc:hunt_on"); } } catch (e) {} }
}
function inCastle(l) { return kZones().some((z) => Math.abs(z[0] - l.x) < 80 && Math.abs(z[1] - l.z) < 80); }   // its mark sits a few blocks off the middle
system.runInterval(() => {                                         // an empty seat, or one whose throne is gone, goes
  for (const d of ["overworld", "nether", "the_end"]) {
    let l = []; try { l = world.getDimension(d).getEntities({ type: "uc:seat" }); } catch (x) { continue; }
    for (const s of l) {
      let n = 0; try { n = s.getComponent("minecraft:rideable").getRiders().length; } catch (x) {}
      let on = true; try { const q = s.location; const t = s.dimension.getBlock({ x: Math.floor(q.x), y: Math.floor(q.y + 0.01), z: Math.floor(q.z) })?.typeId; on = t === "uc:throne" || t === "uc:chair" || t === "uc:king_throne"; } catch (x) {}   // (v2.47.83) the chair too; (v2.47.84) the King's throne
      if (n && on) continue;
      try { s.getComponent("minecraft:rideable")?.ejectRiders(); } catch (x) {}
      const k = SEATS.get(s.id); if (k && seats.get(k) === s.id) seats.delete(k); SEATS.delete(s.id);
      try { s.remove(); } catch (x) {}
    }
  }
}, 10);
function post(e, at, faceAt, pose) {                              // an attendant takes his place by the throne
  const s = cS(e); if (busyFight(e)) return;
  if (!s.post || d2(e.location, at) > 0.6) { if (d2(e.location, at) > 14 * 14) return; try { e.teleport(at, { facingLocation: faceAt }); } catch (x) {} }
  if (!s.post) cPlay(e, pose); s.post = true; cHold(e, 60);
}
function unpost(e) { const s = cS(e); if (!s.post) return; s.post = null; cFree(e); }
function attendants(k, s, now) {
  const { at, f } = s.seat; let right = [-f[1], f[0]];
  for (const j of [1, 2]) { try { if (k.dimension.getBlock({ x: Math.floor(at.x + right[0] * j), y: Math.floor(at.y), z: Math.floor(at.z + right[1] * j) })?.typeId === "uc:throne") right = [f[1], -f[0]]; } catch (x) {} }   // the Queen's throne there: the other side
  let ppl = []; try { ppl = k.dimension.getEntities({ location: k.location, maxDistance: 16, families: ["court"] }); } catch (x) { return; }
  for (const o of ppl) {
    const r = cRole(o);
    if (r === "knight") post(o, { x: at.x + right[0] * 1.6 + f[0] * 0.5, y: at.y - 0.63, z: at.z + right[1] * 1.6 + f[1] * 0.5 }, { x: at.x + f[0] * 6, y: at.y + 1, z: at.z + f[1] * 6 }, "attend");
    if (r === "butler") post(o, { x: at.x + f[0] * 3.1, y: at.y - 1.63, z: at.z + f[1] * 3.1 }, { x: at.x, y: at.y + 1, z: at.z }, "serve");
  }
}
// ---- the scenes: the Prince's lesson, the Princess's archery
function trainScene(pr, tu, now) {
  const sp = cS(pr), st = cS(tu); sp.scene = st.scene = "train";
  const lines = CONVO["prince|tutor"][Math.floor(Math.random() * 2)];
  sceneTalk(pr, tu, lines, () => {
    if (!ok(pr) || !ok(tu)) { sp.scene = st.scene = null; return; }
    const l = pr.location, v = pr.getViewDirection(), at = { x: l.x + v.x * 2.4, y: l.y, z: l.z + v.z * 2.4 };
    try { tu.teleport(at, { facingLocation: l }); } catch (x) {} lifeFace(pr, at);
    let n = 0;
    const swing = () => {
      if (!ok(pr) || !ok(tu) || n >= 12 || busyFight(pr) || busyFight(tu)) { sp.scene = st.scene = null; cFree(pr); cFree(tu); if (ok(tu) && n >= 12) courtSay(tu, ["Better. Again tomorrow.", "Enough for today. Drink some water.", "You almost had me. Almost."][Math.floor(Math.random() * 3)]); return; }
      const a = n % 2 ? tu : pr, b = n % 2 ? pr : tu, k = (Math.floor(n / 2) % 4) + 1;
      cHold(pr, 40); cHold(tu, 40);
      try { a.playAnimation(n % 2 ? `animation.uc.arming_sword.m1_${k}` : `animation.uc.arming_sword.n1.m1_${k}`, { blendOutTime: 0.2, controller: "uc_court", stopExpression: "q.anim_time > 1.2" }); } catch (x) {}
      cPlay(b, "spar_guard", "uc_court_talk");
      system.runTimeout(() => { try { a.dimension.playSound("item.shield.block", a.location, { volume: 0.6, pitch: 1 + Math.random() * 0.3 }); } catch (x) {} }, 7);
      if (n === 5) courtSay(tu, "Keep your guard up! There - I see your ribs!");
      if (n === 9) courtSay(pr, "Hah! Did you see that one?");
      n++; system.runTimeout(swing, 26);
    };
    swing();
  });
}
function archeryScene(pi, now) {
  const s = cS(pi); let tg = null;
  const l = pi.location;
  for (let dx = -3; dx <= 3 && !tg; dx++) for (let dz = -3; dz <= 3 && !tg; dz++) for (let dy = -1; dy <= 2; dy++) {
    let b; try { b = pi.dimension.getBlock({ x: Math.floor(l.x) + dx, y: Math.floor(l.y) + dy, z: Math.floor(l.z) + dz }); } catch (x) { continue; }
    if (b?.typeId === "minecraft:target") { tg = b; break; }
  }
  if (!tg) return;
  s.scene = "archery";
  const T = { x: tg.location.x + 0.5, y: tg.location.y + 0.5, z: tg.location.z + 0.5 };
  let dx = l.x - T.x, dz = l.z - T.z; const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;
  const at = { x: T.x + dx * 7, y: l.y, z: T.z + dz * 7 };
  try { if (pi.dimension.getBlock({ x: Math.floor(at.x), y: Math.floor(at.y), z: Math.floor(at.z) })?.isAir) pi.teleport(at, { facingLocation: T }); } catch (x) {}
  let n = 0;
  const shot = () => {
    if (!ok(pi) || n >= 6 || busyFight(pi)) { s.scene = null; if (ok(pi)) cFree(pi); return; }
    lifeFace(pi, T); cHold(pi, 40); cPlay(pi, "draw");
    system.runTimeout(() => {
      if (!ok(pi)) return;
      try {
        const e0 = pi.getHeadLocation(), v = { x: T.x - e0.x, y: T.y - e0.y + 0.15, z: T.z - e0.z }, m = Math.hypot(v.x, v.y, v.z) || 1;
        const ar = pi.dimension.spawnEntity("minecraft:arrow", { x: e0.x + v.x / m, y: e0.y + v.y / m, z: e0.z + v.z / m });
        const pc = ar.getComponent("minecraft:projectile");
        if (pc) { try { pc.owner = pi; } catch (x) {} pc.shoot({ x: v.x / m * 2.2, y: v.y / m * 2.2, z: v.z / m * 2.2 }); } else ar.applyImpulse({ x: v.x / m * 2.2, y: v.y / m * 2.2, z: v.z / m * 2.2 });
        pi.dimension.playSound("random.bow", pi.location, { volume: 0.7 });
      } catch (x) {}
    }, 22);
    if (n === 2) { let h; try { h = pi.dimension.getEntities({ location: pi.location, maxDistance: 10, type: "uc:huntsman" })[0]; } catch (x) {} if (h) courtSay(h, ["Good! Now the next one, faster.", "Your elbow - higher. Yes.", "That one would have fed a family for a week."][Math.floor(Math.random() * 3)]); }
    n++; system.runTimeout(shot, 50);
  };
  shot();
}
// ---- what each does next
// (v2.47.87, Tryoo: "stop the guard, king, queen etc. wandering at random - some just stay in one corner; proper manners: they walk where
// they have reason to") no aimless strolls: each goes about a purpose - to the throne, the garden, the books, the drill, the butts, the town
const PLAN = { king: [["throne", 65, 1300], ["visit", 35, 1500]], queen: [["throne", 40, 1200], ["garden", 30, 900], ["read", 30, 900]],
  prince: [["train", 100, 1400]], princess: [["archery", 45, 1200], ["garden", 30, 900], ["read", 25, 800]],
  assassin: [["patrol", 60, 1000], ["follow_queen", 40, 900]] };
const VISIT = ["Let us see how my people fare.", "To the market. A king should know the price of bread.", "Come, Edwin. The town awaits."];
function courtTick(now) {
  const day = isDay(), seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ location: p.location, maxDistance: 56, families: ["court"] }); } catch (x) { continue; }
    for (const e of list) {
      if (seen.has(e.id) || !ok(e)) continue; seen.add(e.id);
      const r = cRole(e); if (!r) continue; const s = cS(e);
      let hp = 0; try { hp = e.getComponent("minecraft:health").currentValue; } catch (x) {}
      const hurt = s.hp !== undefined && hp < s.hp; s.hp = hp;
      if (hurt || busyFight(e)) { unseat(e, s); unpost(e); s.scene = null; s.until = now + 300; continue; }
      if (!day || life.get(e.id)?.asleep) { unseat(e, s); unpost(e); if (PLAN[r]) cMode(e, s, "free"); continue; }
      if (s.seat) { cHold(e, 60); if (r === "king") attendants(e, s, now); }
      tryChat(e, now);
      if (PLAN[r] && now >= s.until && !s.scene && s.talk <= now) {
        const pl = PLAN[r]; let tot = 0; for (const q of pl) tot += q[1]; let x = Math.random() * tot, pick = pl[0];
        for (const q of pl) { x -= q[1]; if (x <= 0) { pick = q; break; } }
        if (s.seat) unseat(e, s);
        if (r === "king") { let ppl = []; try { ppl = e.dimension.getEntities({ location: e.location, maxDistance: 18, families: ["court"] }); } catch (x) {} for (const o of ppl) if (cRole(o) === "knight" || cRole(o) === "butler") unpost(o); }
        cMode(e, s, pick[0]); s.until = now + pick[2] + Math.floor(Math.random() * 400); s.did = false;
        if (r === "king" && pick[0] === "visit") courtSay(e, VISIT[Math.floor(Math.random() * VISIT.length)]);
      }
      if (s.m === "throne" && !s.seat) { const b = nearThrone(e, 2); if (b) seat(e, s, b); }
      if ((s.m === "garden" || s.m === "read") && !s.scene && now >= (s.next || 0)) {
        const want = s.m === "garden" ? ["minecraft:poppy", "minecraft:dandelion", "minecraft:azure_bluet", "minecraft:cornflower", "minecraft:allium", "minecraft:lily_of_the_valley"] : ["minecraft:lectern", "minecraft:bookshelf"];
        const b = lifeBlock(e, want, 2);
        if (b) { lifeFace(e, { x: b.location.x + 0.5, z: b.location.z + 0.5 }); cHold(e, 200); cPlay(e, s.m === "garden" ? "tend" : "read"); s.next = now + 220; system.runTimeout(() => { if (ok(e) && !cS(e).seat) cFree(e); }, 200); }
      }
      if (r === "prince" && s.m === "train" && !s.scene && !s.did && lifeBlock(e, ["minecraft:carved_pumpkin"], 3)) {
        let tu; try { tu = e.dimension.getEntities({ location: e.location, maxDistance: 10, type: "uc:prince_tutor" })[0]; } catch (x) {}
        if (tu && !busyFight(tu) && !cS(tu).scene) { s.did = true; trainScene(e, tu, now); }
      }
      if (r === "princess" && s.m === "archery" && !s.scene && !s.did && lifeBlock(e, ["minecraft:target"], 3)) {
        s.did = true; let h; try { h = e.dimension.getEntities({ location: e.location, maxDistance: 10, type: "uc:huntsman" })[0]; } catch (x) {}
        if (h) sceneTalk(e, h, CONVO["princess|huntsman"][0], () => { if (ok(e)) archeryScene(e, now); }); else archeryScene(e, now);
      }
      if (r === "assassin" && s.m === "patrol" && now >= (s.next || 0) && Math.random() < 0.15) {   // the wanderer checks all is well
        s.next = now + 400; cHold(e, 50); cPlay(e, "crossed");
        courtSay(e, ["Lock is sound. Window is shut. Good.", "Hm. Footprints. ...Mine.", "All quiet on this side.", "Someone moved this barrel. I will find out who."][Math.floor(Math.random() * 4)]);
      }
    }
  }
  if (Math.random() < 0.02) for (const id of [...court.keys()]) if (!world.getEntity(id)) court.delete(id);
}
system.runInterval(() => { try { courtTick(system.currentTick); } catch (x) {} }, 20);
world.afterEvents.entityRemove.subscribe((e) => { court.delete(e.removedEntityId); for (const [k, v] of seats) if (v === e.removedEntityId) seats.delete(k); });
// the King's crown, the Lord Protector's noble plate
function dressCourt(m) {
  let t; try { t = m?.typeId; if ((t !== "uc:king" && t !== "uc:royal_knight") || m.getDynamicProperty("uc:dressed")) return; m.setDynamicProperty("uc:dressed", true); } catch (e) { return; }
  if (t === "uc:king") system.runTimeout(() => { try { if (m.isValid) m.runCommand("replaceitem entity @s slot.armor.head 0 lua_ma:lua_ma_royalty_helmet"); } catch (e) {} }, 2);
  else dressUp(m, ["lua_ma:lua_ma_templar_knight_helmet", "lua_ma:lua_ma_templar_knight_chestplate", "lua_ma:lua_ma_templar_knight_leggings", "lua_ma:lua_ma_templar_knight_boots"]);
}
world.afterEvents.entitySpawn.subscribe((e) => { try { dressCourt(e.entity); } catch (x) {} });
world.afterEvents.entityLoad.subscribe((e) => { try { dressCourt(e.entity); } catch (x) {} });
// (v2.47.92, Tryoo: "he is a priest, not a healer") the ones already about lose the old name (and its second label over them)
function priestName(m) { try { if (m?.typeId === "uc:priest" && m.nameTag === "Castle Healer") m.nameTag = ""; } catch (x) {} }
world.afterEvents.entityLoad.subscribe((e) => priestName(e.entity));
world.afterEvents.entitySpawn.subscribe((e) => priestName(e.entity));
// ================================================================== (v2.47.69, Tryoo: "if the weapon slips from my hand, it sticks in the
// block where it lands, as its model - and I right-click to take it back") an unseen holder keeps the very item (durability, name and all)
// and shows it in its hand, blade down in the block
const SINK = { fang: 12, kunai: 12, tanto: 12, rondel: 12, machete: 16, hatchet: 16, arming_sword: 22, katana: 24, longsword: 28, nodachi: 30, naginata: 34, yari: 34, lance: 38 };
function stickWeapon(p, it, key, showId) {
  const dim = p.dimension, v = p.getViewDirection(), l = p.location;
  let x = l.x + v.x * 1.8, z = l.z + v.z * 1.8, y = Math.floor(l.y) + 2, ground = null;
  for (let i = 0; i < 6; i++, y--) { let b; try { b = dim.getBlock({ x: Math.floor(x), y: y - 1, z: Math.floor(z) }); } catch (e) { break; } if (b && !b.isAir && !b.isLiquid) { ground = y; break; } }
  if (ground === null) { dim.spawnItem(it, { x, y: l.y + 1.2, z }); return; }
  let h; try { h = dim.spawnEntity("uc:stuck_weapon", { x: Math.floor(x) + 0.5, y: ground, z: Math.floor(z) + 0.5 }); } catch (e) { dim.spawnItem(it, { x, y: l.y + 1.2, z }); return; }
  try { h.getComponent("minecraft:inventory").container.setItem(0, it); } catch (e) { try { h.remove(); } catch (x) {} dim.spawnItem(it, { x, y: l.y + 1.2, z }); return; }
  try { h.setProperty("uc:sink", SINK[key] ?? 22); h.setProperty("uc:tilt", Math.round((Math.random() - 0.5) * 24)); } catch (e) {}
  try { h.setRotation({ x: 0, y: Math.random() * 360 }); } catch (e) {}
  system.runTimeout(() => { try { if (h.isValid) h.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 ${showId}`); } catch (e) {} }, 2);
  try { dim.spawnParticle("minecraft:critical_hit_emitter", { x: Math.floor(x) + 0.5, y: ground + 0.1, z: Math.floor(z) + 0.5 }); } catch (e) {}
}
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  if (ev.target?.typeId !== "uc:stuck_weapon") return;
  ev.cancel = true; const p = ev.player, h = ev.target;
  system.run(() => {
    try {
      const it = h.getComponent("minecraft:inventory").container.getItem(0);
      if (it) { const left = p.getComponent("minecraft:inventory").container.addItem(it); if (left) p.dimension.spawnItem(left, p.location); }
      p.dimension.playSound("random.anvil_land", h.location, { volume: 0.25, pitch: 1.8 }); say(p, THINK("Got it back."), 40);
      h.remove();
    } catch (e) {}
  });
});

// (v2.47.101, Tryoo: "a weapon dropped from the hand or put in the rack: when I punch it, it is killed - the weapon gone") a weapon stuck in the
// ground or standing in a rack is never hurt (their holders take no harm), and a punch takes it back, as the use button does
world.afterEvents.entityHitEntity.subscribe((e) => {
  const p = e.damagingEntity, h = e.hitEntity; if (p?.typeId !== "minecraft:player" || !h) return;
  let tid = ""; try { tid = h.typeId; } catch (x) { return; }
  if (tid === "uc:rack_weapon") { system.run(() => rackTake(p, h)); return; }
  if (tid === "uc:rack_show") { system.run(() => rkTake(p, h)); return; }
  if (tid !== "uc:stuck_weapon") return;
  system.run(() => {
    try {
      if (!h.isValid) return;
      const it = h.getComponent("minecraft:inventory").container.getItem(0);
      if (it) { const left = p.getComponent("minecraft:inventory").container.addItem(it); if (left) p.dimension.spawnItem(left, p.location); }
      p.dimension.playSound("random.anvil_land", h.location, { volume: 0.25, pitch: 1.8 }); h.remove();
    } catch (x) {}
  });
});
// ------------------------------------------------------------------ the kingdom: the castle carries two markers (its north-west and north-east
// corners); from them the script knows where the castle is and which way it faces, and builds the town around it - market street to the
// south, craftsmen to the south-west, merchants to the south-east, the chapel quarter to the west, farms and stables to the east.
const SHOP_TITLES = {"baker": "Baker", "butcher": "Butcher", "fishmonger": "Fishmonger", "tailor": "Tailor", "cobbler": "Cobbler", "apothecary": "Apothecary", "chandler": "Chandler", "potter": "Potter", "cooper": "Cooper", "jeweler": "Jeweler", "scribe": "Scribe", "farrier": "Farrier", "innkeeper": "Innkeeper", "florist": "Florist", "carpenter": "Carpenter", "grocer": "Grocer", "moneychanger": "Moneychanger"};
const DISTRICTS = [["uc:kingdom_market", 0, 47], ["uc:kingdom_craft", -47, 47], ["uc:kingdom_merchant", 47, 47], ["uc:kingdom_chapel", -47, 0], ["uc:kingdom_farm", 47, 0]];
const KFOUND = 3, KSIZE = 47;
function kingdoms() { try { return JSON.parse(world.getDynamicProperty("uc:kingdoms") ?? "[]"); } catch (e) { return []; } }
function saveKingdoms(k) { try { world.setDynamicProperty("uc:kingdoms", JSON.stringify(k)); } catch (e) {} }
function kingdomMark(dim, which, l) {
  const ks = kingdoms();
  let k = ks.find((q) => q.d === dim.id && Math.abs(q.y - l.y) < 2 && ((q.a && Math.hypot(q.a[0] - l.x, q.a[1] - l.z) < 50) || (q.b && Math.hypot(q.b[0] - l.x, q.b[1] - l.z) < 50)));
  if (!k) { k = { d: dim.id, y: l.y, a: null, b: null, done: [] }; ks.push(k); }
  k[which] = [l.x, l.z]; saveKingdoms(ks);
}
function districtPlace(k, idx) {
  const dim = world.getDimension(k.d), A = { x: k.a[0], z: k.a[1] }, Bp = { x: k.b[0], z: k.b[1] };
  const ex = Math.sign(Math.round((Bp.x - A.x) / 44)), ez = Math.sign(Math.round((Bp.z - A.z) / 44));
  const e = { x: ex, z: ez }, s = { x: -ez, z: ex };                       // castle east, castle south (in the world)
  const W = (lx, lz) => ({ x: A.x + (lx - 1) * e.x + lz * s.x, z: A.z + (lx - 1) * e.z + lz * s.z });     // marker A sits at local (1, 0)
  const [id, ox, oz] = DISTRICTS[idx];
  const c = [W(ox, oz), W(ox + KSIZE - 1, oz), W(ox, oz + KSIZE - 1), W(ox + KSIZE - 1, oz + KSIZE - 1)];
  const min = { x: Math.min(...c.map((q) => q.x)), z: Math.min(...c.map((q) => q.z)) }, max = { x: Math.max(...c.map((q) => q.x)), z: Math.max(...c.map((q) => q.z)) };
  const y0 = k.y - 1 - KFOUND;
  for (const q of c) {
    let l = false; try { l = dim.isChunkLoaded({ x: q.x, y: y0, z: q.z }); } catch (er) {}
    if (!l) { holdLoaded(dim, "uc_district", (min.x + max.x) / 2, (min.z + max.z) / 2, 3, `${k.a}|${idx}`); return false; }   // its ground held loaded, then built
  }
  const rot = ex === 1 ? "None" : ez === 1 ? "Rotate90" : ex === -1 ? "Rotate180" : "Rotate270";
  try { world.structureManager.place(id, dim, { x: min.x, y: y0, z: min.z }, { rotation: rot }); } catch (er) { return false; }
  bedIn(dim, min.x + 23, y0 + KFOUND, min.z + 23, 23);
  freeLoaded(dim, "uc_district");
  return true;
}
system.runInterval(() => {
  const ks = kingdoms(); let changed = false;
  for (const k of ks) {
    if (!k.a || !k.b || k.done.length >= DISTRICTS.length) continue;
    const near = world.getAllPlayers().some((p) => p.dimension.id === k.d && Math.hypot(p.location.x - k.a[0], p.location.z - k.a[1]) < 120);
    if (!near) continue;
    for (let i = 0; i < DISTRICTS.length; i++) {
      if (k.done.includes(i)) continue;
      if (districtPlace(k, i)) { k.done.push(i); changed = true; }
      else break;                                       // one district at a time (its ground loaded first)
    }
    if (k.done.length >= DISTRICTS.length) { const d = world.getDimension(k.d); freeLoaded(d, "uc_castle"); freeLoaded(d, "uc_district"); }
  }
  if (changed) saveKingdoms(ks);
}, 100);
// ------------------------------------------------------------------ the kingdom's knights guard the villages: when you come near a village
// a patrol rides in (a mounted knight, two archers, two knights); while a raid is on, more of them come.
// (v2.47.6, Tryoo) a kingdom squad: one armour family each - the commander in its commander's set, his warriors in the matching set
const SQUADS = [[["lua_ma:lua_ma_ceremonial_helmet", "lua_ma:lua_ma_ceremonial_chestplate", "lua_ma:lua_ma_ceremonial_leggings", "lua_ma:lua_ma_ceremonial_boots"], ["lua_ma:lua_ma_knight_helmet", "lua_ma:lua_ma_knight_chestplate", "lua_ma:lua_ma_knight_leggings", "lua_ma:lua_ma_knight_boots"]], [["uc:templar_helmet", "uc:templar_chestplate", "uc:templar_leggings", "uc:templar_boots"], ["lua_ma:lua_ma_templar_knight_helmet", "lua_ma:lua_ma_templar_knight_chestplate_white", "lua_ma:lua_ma_templar_knight_leggings", "lua_ma:lua_ma_templar_knight_boots"]], [["lua_ma:lua_ma_crusader_2_helmet", "lua_ma:lua_ma_crusader_2_chestplate_white", "lua_ma:lua_ma_crusader_2_leggings", "lua_ma:lua_ma_crusader_2_boots"], ["lua_ma:lua_ma_crusader_helmet", "lua_ma:lua_ma_crusader_chestplate", "lua_ma:lua_ma_crusader_leggings", "lua_ma:lua_ma_crusader_boots"]], [["lua_ma:lua_ma_gothic_helmet", "lua_ma:lua_ma_gothic_chestplate", "lua_ma:lua_ma_gothic_leggings", "lua_ma:lua_ma_gothic_boots"], ["lua_ma:lua_ma_15_century_helmet", "lua_ma:lua_ma_15_century_chestplate", "lua_ma:lua_ma_15_century_leggings", "lua_ma:lua_ma_15_century_boots"]], [["lua_ma:lua_ma_lancer_helmet", "lua_ma:lua_ma_lancer_chestplate_black", "lua_ma:lua_ma_lancer_leggings", "lua_ma:lua_ma_lancer_boots"], ["lua_ma:lua_ma_xiv_helmet", "lua_ma:lua_ma_xiv_chestplate_black", "lua_ma:lua_ma_xiv_leggings", "lua_ma:lua_ma_xiv_boots"]], [["uc:knight_helmet", "uc:knight_chestplate", "uc:knight_leggings", "uc:knight_boots"], ["lua_ma:lua_ma_padded_chainmail_helmet", "lua_ma:lua_ma_padded_chainmail_chestplate", "lua_ma:lua_ma_padded_chainmail_leggings", "lua_ma:lua_ma_padded_chainmail_boots"]], [["lua_ma:lua_ma_chivalry_helmet", "lua_ma:lua_ma_chivalry_chestplate", "lua_ma:lua_ma_chivalry_leggings", "lua_ma:lua_ma_chivalry_boots"], ["lua_ma:lua_ma_pawn_helmet", "lua_ma:lua_ma_pawn_chestplate", "lua_ma:lua_ma_pawn_leggings", "lua_ma:lua_ma_pawn_boots"]]];
function dressUp(m, set) {
  system.runTimeout(() => {
    try { if (!m.isValid) return; } catch (e) { return; }
    ["head", "chest", "legs", "feet"].forEach((s, i) => { try { m.runCommand(`replaceitem entity @s slot.armor.${s} 0 ${set[i]}`); } catch (e) {} });
  }, 2);
}
// (v2.47.60, Tryoo: "for the shogun, add the other shogun armour for them to wear") the Shogun wears a shogun's full armour: ours (the
// red daimyo o-yoroi) or the Medieval Knights' shogun set - one of the two, kept for good
// (v2.47.69, Tryoo: "the red shogun armour - I want the main boss to wear it") the red daimyo o-yoroi only
const SHOGUN_SETS = [["uc:shogun_helmet", "uc:shogun_chestplate", "uc:shogun_leggings", "uc:shogun_boots"]];
function dressShogun(m) {
  try { if (m?.typeId !== "uc:shogun" || m.getDynamicProperty("uc:dressed_red")) return; m.setDynamicProperty("uc:dressed_red", true); } catch (e) { return; }
  dressUp(m, SHOGUN_SETS[Math.floor(Math.random() * SHOGUN_SETS.length)]);
}
world.afterEvents.entitySpawn.subscribe((e) => { try { dressShogun(e.entity); } catch (x) {} });
world.afterEvents.entityLoad.subscribe((e) => { try { dressShogun(e.entity); } catch (x) {} });
function musterSquad(dim, at) {
  const sq = SQUADS[Math.floor(Math.random() * SQUADS.length)]; if (!sq) return;
  const open = (x, z) => {
    try { const f = dim.getBlock({ x: Math.floor(x), y: Math.floor(at.y), z: Math.floor(z) }), h = dim.getBlock({ x: Math.floor(x), y: Math.floor(at.y) + 1, z: Math.floor(z) }); return !!f?.isAir && !!h?.isAir; } catch (e) { return false; }
  };
  const spots = [[0, 0], [1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5]].filter(([dx, dz], i) => i === 0 || open(at.x + dx, at.z + dz));
  for (let i = 0; i < 4; i++) {
    const [dx, dz] = spots[i] ?? [0, 0];
    try { const m = dim.spawnEntity(i ? "uc:kingdom_warrior" : "uc:kingdom_commander", { x: at.x + dx, y: at.y, z: at.z + dz }); m.addTag("uc_placed"); keep(m); dressUp(m, sq[i ? 1 : 0]); } catch (e) {}
  }
}
// ------------------------------------------------------------------ (v2.47.85, Tryoo) the castle's soldiers
// "the guards whose duty is the entrance stay there - no wandering; if someone calls them they go, but then come back to their spot": posted
// (castle_life.py: a home at their marker, their idle steps kept to two blocks of it, back to it when the fight or the call is done)
const POSTK = new Set(["royal_guard", "town_guard", "knight_archer", "warhorse"]);
function postGuard(m) { try { m.addTag("uc_post"); m.triggerEvent("uc:post"); const l = m.location; m.setDynamicProperty("uc:post_at", `${l.x.toFixed(2)},${l.y.toFixed(2)},${l.z.toFixed(2)}`); } catch (e) {} }
// (v2.47.101, Tryoo: "after killing or hunting the intruder the guards don't go back to their spot - they stand together in one place; they
// should go to their spot as fast as they can") a posted soldier with nothing to fight walks home at a run (its AI: back to its post before
// anything else); one stuck far from it (no way back), while no one is near to see, is put back at its post
const postAway = new Map();
system.runInterval(() => {
  let gs = []; try { for (const d of ["overworld"]) gs = gs.concat(world.getDimension(d).getEntities({ tags: ["uc_post"] })); } catch (e) {}
  const now = system.currentTick;
  for (const g of gs) {
    try {
      if (g.hasTag("uc_hunter") || g.target) { postAway.delete(g.id); continue; }
      const s = g.getDynamicProperty("uc:post_at"); if (typeof s !== "string") continue;
      const [x, y, z] = s.split(",").map(Number), l = g.location, far = Math.hypot(l.x - x, l.z - z);
      if (far < 3 && Math.abs(l.y - y) < 3) { postAway.delete(g.id); continue; }
      if (!postAway.has(g.id)) postAway.set(g.id, now);
      try { g.addEffect("speed", 60, { amplifier: 1, showParticles: false }); } catch (e) {}
      if (now - postAway.get(g.id) > 600) {                                  // half a minute and still not there: stuck
        let seen = false; try { seen = g.dimension.getPlayers({ location: l, maxDistance: 20 }).length > 0 || g.dimension.getPlayers({ location: { x, y, z }, maxDistance: 20 }).length > 0; } catch (e) {}
        if (!seen) { g.teleport({ x, y, z }); postAway.delete(g.id); }
      }
    } catch (e) {}
  }
}, 40);
// "the 'guard' sign I added: that place is the vault, the King's treasures - add a proper guard in full proper armour to protect it"
const VAULT_SET = ["uc:knight_helmet", "uc:knight_chestplate", "uc:knight_leggings", "uc:knight_boots"];
function castleMan(dim, at, k) {
  try {
    if (k === "stable_horse") {                                          // "the horses in the stables are missing": a horse in its stall, no rider
      const h = dim.spawnEntity("uc:warhorse", at, { spawnEvent: "uc:stable" }); h.addTag("uc_placed"); h.addTag("uc_post"); return;
    }
    if (k === "medic") {                                                 // (v2.47.87) the castle's healers
      const h = dim.spawnEntity("uc:priest", at); h.addTag("uc_placed"); h.addTag("uc_medic"); keep(h); return;   // (v2.47.92, Tryoo: "he is a priest, not a healer") his own name
    }
    const m = dim.spawnEntity(k === "drill_archer" ? "uc:knight_archer" : "uc:kingdom_warrior", at); m.addTag("uc_placed"); keep(m); postGuard(m);
    if (k === "vault_guard") { m.addTag("uc_vault"); dressUp(m, VAULT_SET); return; }
    if (k === "prison_guard") { m.addTag("uc_prison"); dressUp(m, VAULT_SET); return; }        // (v2.47.92) his basement prison's guards
    m.addTag("uc_drill");                                                // "some in the training area training with their comrades, some practising bows"
    if (k === "drill_sword" || k === "drill_post") { const sq = SQUADS[Math.floor(Math.random() * SQUADS.length)]; if (sq) dressUp(m, sq[1]); }
    if (k === "drill_post") { m.addTag("uc_postdrill"); const t = nearBlock(dim, at, "minecraft:target", 3, 4); if (t) m.setDynamicProperty("uc:tgt", JSON.stringify([t.x, t.y, t.z])); return; }
    if (k === "drill_sword") return;
    const t = nearBlock(dim, at, "minecraft:target", 16, 3); if (t) m.setDynamicProperty("uc:tgt", JSON.stringify([t.x, t.y, t.z]));
  } catch (e) {}
}
function nearBlock(dim, at, id, r, h) {
  let best = null, bd = 1e9;
  for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) for (let dy = -1; dy <= h; dy++) {
    const q = { x: Math.floor(at.x) + dx, y: Math.floor(at.y) + dy, z: Math.floor(at.z) + dz };
    let b; try { b = dim.getBlock(q); } catch (e) { continue; }
    if (b?.typeId !== id) continue; const d = dx * dx + dz * dz; if (d < bd) { bd = d; best = q; }
  }
  return best;
}
// the drill, by day (v2.47.87, Tryoo: "proper training - now they both look the other way and just swing their hands; and weapon training;
// the archers: stand far and aim at the target - now they hit the arrow and wander round"):
//  - archers stand at their mark well back from the butts, face their target, nock and draw (their bow's own aim), loose, and draw again;
//  - swordsmen pair off and fight a bout for real - closing, guarding, striking - with no blood (a spar slot each pair: their entity's
//    uc:spar<k> makes the other its foe; the hurt is cancelled above), then salute, rest and go back to their marks;
//  - at each training post a man works his strikes on it - his weapon's own combo, the wood knocking under the blows.
const drill = new Map(), sparSlots = new Map();
function sparOf(e) { try { for (let k = 1; k <= 4; k++) if (e?.hasTag(`uc_spar${k}`)) return k; } catch (x) {} return 0; }
function sparEnd(k) {
  const pr = sparSlots.get(k); sparSlots.delete(k); if (!pr) return;
  const [a, b] = pr.map((id) => world.getEntity(id));
  for (const m of [a, b]) { if (!m) continue; try { m.removeTag(`uc_spar${k}`); m.triggerEvent("uc:spar_off"); } catch (x) {} }
  if (ok(a) && ok(b)) { lifeFace(a, b.location); lifeFace(b, a.location); try { routinePlay(a, "bow", 40); routinePlay(b, "bow", 40); } catch (x) {} }
}
function drillTick(now) {
  const day = (() => { try { const t = world.getTimeOfDay(); return t < 12000 || t > 23500; } catch (e) { return true; } })();
  for (const [k, pr] of [...sparSlots]) {                                   // bouts end on time, by night, or when one is gone or called away
    const [a, b] = pr.map((id) => world.getEntity(id));
    if (!day || !ok(a) || !ok(b) || now >= (drill.get(pr[0])?.busy ?? 0) || a.hasTag("uc_hunter") || b.hasTag("uc_hunter")) sparEnd(k);
  }
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ location: p.location, maxDistance: 48, tags: ["uc_drill"] }); } catch (e) { continue; }
    for (const e of list) {
      if (seen.has(e.id) || !ok(e)) continue; seen.add(e.id);
      let s = drill.get(e.id); if (!s) { s = { next: now + 60 + Math.floor(Math.random() * 200), n: 0, busy: 0 }; drill.set(e.id, s); }
      if (!day || now < s.next || now < s.busy || sparOf(e) || !quietFor(e, now)) continue;
      let t = null; try { t = JSON.parse(e.getDynamicProperty("uc:tgt") ?? "null"); } catch (x) {}
      if (e.typeId === "uc:knight_archer") {
        if (!t) { s.next = now + 2000; continue; }
        const tc = { x: t[0] + 0.5, y: t[1] + 0.5, z: t[2] + 0.5 }; lifeFace(e, tc); cHold(e, 50);
        try { e.playAnimation("animation.uc.npc.longbow.aim", { blendOutTime: 0.3, controller: "uc_drill", stopExpression: "q.anim_time > 1.9" }); } catch (x) {}
        system.runTimeout(() => { if (ok(e)) lifeFace(e, tc); }, 10);
        system.runTimeout(() => {
          if (!ok(e)) return;
          try {
            const l = e.location, from = { x: l.x, y: l.y + 1.45, z: l.z }, dx = tc.x - from.x, dy = tc.y - from.y, dz = tc.z - from.z, d = Math.hypot(dx, dy, dz) || 1;
            const a = e.dimension.spawnEntity("minecraft:arrow", { x: from.x + dx / d * 0.9, y: from.y + dy / d * 0.9, z: from.z + dz / d * 0.9 });
            const sp = 1.8 + d * 0.004; a.applyImpulse({ x: dx / d * sp, y: dy / d * sp + d * 0.011, z: dz / d * sp });
            e.dimension.playSound("random.bow", l, { volume: 0.7 });
            system.runTimeout(() => { try { if (a.isValid) a.remove(); } catch (x) {} }, 120);
          } catch (x) {}
        }, 34);
        s.n++; s.next = now + (s.n % 5 === 0 ? 500 + Math.floor(Math.random() * 400) : 60 + Math.floor(Math.random() * 40));
        continue;
      }
      if (e.hasTag("uc_postdrill")) {                                       // weapon drill at the post
        if (!t) { s.next = now + 2000; continue; }
        const tc = { x: t[0] + 0.5, y: t[1], z: t[2] + 0.5 }, n = 3 + Math.floor(Math.random() * 3); lifeFace(e, tc); cHold(e, n * 22 + 10); s.busy = now + n * 22 + 10;
        for (let i = 0; i < n; i++) system.runTimeout(() => {
          if (!ok(e)) return; lifeFace(e, tc);
          try { e.playAnimation(`animation.npcfx.uc.arming_sword.m1_${(i % 4) + 1}`, { blendOutTime: 0.15, controller: "uc_drill", stopExpression: "q.anim_time > 1.0" }); } catch (x) {}
          system.runTimeout(() => { try { if (ok(e)) e.dimension.playSound(Math.random() < 0.5 ? "dig.wood" : "hit.wood", tc, { volume: 0.8, pitch: 0.9 + Math.random() * 0.3 }); } catch (x) {} }, 9);
        }, 4 + i * 22);
        s.next = now + n * 22 + 120 + Math.floor(Math.random() * 200);
        continue;
      }
      // (v2.47.97, Tryoo: "the soldiers who are training do push-ups too") now and then a swordsman drops for a set of push-ups (his steady or
      // fast set), then gets back up
      if (Math.random() < 0.25) {
        const fast = Math.random() < 0.5, a = fast ? "animation.player.pushup_perfect_fast" : "animation.player.pushup_perfect", len = fast ? 3.25 : 5.75;
        const loops = fast ? 3 : 2, dur = Math.round(15 + len * loops * 20);
        cHold(e, dur + 10); s.busy = now + dur + 10;
        try { e.playAnimation("animation.player.pushup_stance", { blendOutTime: 0.2, controller: "uc_drill", stopExpression: "q.anim_time >= 0.75" }); } catch (x) {}
        system.runTimeout(() => { try { if (ok(e)) e.playAnimation(a, { blendOutTime: 0.3, controller: "uc_drill", stopExpression: "0" }); } catch (x) {} }, 15);
        system.runTimeout(() => { try { if (ok(e)) e.playAnimation("animation.uc.noop", { blendOutTime: 0.4, controller: "uc_drill", stopExpression: "q.anim_time >= 0.1" }); } catch (x) {} }, dur);
        s.next = now + dur + 300 + Math.floor(Math.random() * 400);
        continue;
      }
      // a swordsman: a free comrade near - a bout
      let slot = 0; for (let k = 1; k <= 4; k++) if (!sparSlots.has(k)) { slot = k; break; }
      if (!slot) { s.next = now + 100; continue; }
      let mate = null; try { mate = e.dimension.getEntities({ location: e.location, maxDistance: 7, tags: ["uc_drill"], type: "uc:kingdom_warrior" }).find((m) => m.id !== e.id && !m.hasTag("uc_postdrill") && !sparOf(m) && now >= (drill.get(m.id)?.busy ?? 0) && now >= (drill.get(m.id)?.next ?? 0) && quietFor(m, now)); } catch (x) {}
      if (!mate) { s.next = now + 200; continue; }
      const q = drill.get(mate.id) ?? { next: 0, n: 0, busy: 0 }; drill.set(mate.id, q);
      lifeFace(e, mate.location); lifeFace(mate, e.location); try { routinePlay(e, "bow", 30); routinePlay(mate, "bow", 30); } catch (x) {}
      const len = 220 + Math.floor(Math.random() * 120); s.busy = q.busy = now + 30 + len;
      sparSlots.set(slot, [e.id, mate.id]);
      system.runTimeout(() => {                                             // the salute, then en garde
        if (!ok(e) || !ok(mate) || !sparSlots.has(slot)) return;
        for (const m of [e, mate]) { try { m.removeEffect("slowness"); m.addTag(`uc_spar${slot}`); m.triggerEvent(`uc:spar${slot}`); } catch (x) {} }
      }, 30);
      s.next = q.next = now + 30 + len + 500 + Math.floor(Math.random() * 500);
    }
  }
}
// ------------------------------------------------------------------ (v2.47.87, Tryoo: "make the vault guards open the iron doors and close them;
// and whoever tries to break in, or opens a vault chest, or even mines there - the guards are alerted and kill the intruder") the treasury is
// wherever its guards (uc_vault) stand: a block broken, or a chest opened, within reach of them by one not in creative sets the whole castle
// on him (the hunt kills: no arrest). On the alarm the guards throw the vault's iron doors open to come through; once the hunt is over and
// the doorways are clear, they shut them again.
function vaultNear(dim, l) {
  try { return dim.getEntities({ location: { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }, maxDistance: 10, tags: ["uc_vault"] }).some((g) => Math.abs(g.location.y - l.y) < 4); } catch (x) { return false; }
}
const vaultDoors = new Map();                                              // "x,y,z" (lower half) -> close not before this tick
function ironDoor(dim, at, open) {
  for (const dy of [0, 1]) { try { const b = dim.getBlock({ x: at.x, y: at.y + dy, z: at.z }); if (b?.typeId === "minecraft:iron_door") b.setPermutation(b.permutation.withState("open_bit", open)); } catch (x) {} }
}
function vaultAlarm(p, why) {
  startHunt(p, why);
  for (const g of (() => { try { return p.dimension.getEntities({ location: p.location, maxDistance: 16, tags: ["uc_vault"] }); } catch (x) { return []; } })()) {
    try { if (!g.hasTag("uc_hunter")) { g.addTag("uc_hunter"); g.triggerEvent("uc:hunt_on"); } } catch (x) {}
    const l = g.location;
    for (let dx = -6; dx <= 6; dx++) for (let dz = -6; dz <= 6; dz++) for (let dy = -2; dy <= 1; dy++) {
      const q = { x: Math.floor(l.x) + dx, y: Math.floor(l.y) + dy, z: Math.floor(l.z) + dz };
      let b; try { b = p.dimension.getBlock(q); } catch (x) { continue; }
      if (b?.typeId !== "minecraft:iron_door") continue;
      let up = false; try { up = b.permutation.getState("upper_block_bit"); } catch (x) {}
      if (up) continue;
      ironDoor(p.dimension, q, true); vaultDoors.set(`${p.dimension.id}|${q.x},${q.y},${q.z}`, system.currentTick + 400);
      try { p.dimension.playSound("open.iron_door", q); } catch (x) {}
    }
  }
  try { p.dimension.playSound("raid.horn", p.location, { volume: 0.6 }); } catch (x) {}
}
world.beforeEvents.playerBreakBlock.subscribe((ev) => {
  const p = ev.player, b = ev.block; if (!fair(p)) return;
  const l = b.location, dim = b.dimension;
  system.run(() => { if (vaultNear(dim, l)) vaultAlarm(p, "you broke into the King's treasury"); });
});
world.beforeEvents.playerInteractWithBlock.subscribe((ev) => {
  const p = ev.player, b = ev.block, id = b?.typeId ?? ""; if (!ev.isFirstEvent || !fair(p)) return;
  if (!(id.endsWith("chest") || id === "minecraft:barrel")) return;
  const l = b.location, dim = b.dimension;
  system.run(() => { if (vaultNear(dim, l)) vaultAlarm(p, "you laid hands on the King's treasure"); });
});
system.runInterval(() => {                                                 // the doors shut behind them, once no one stands in the way
  const now = system.currentTick;
  for (const [k, when] of [...vaultDoors]) {
    if (now < when) continue;
    const [did, xyz] = k.split("|"), [x, y, z] = xyz.split(",").map(Number), dim = world.getDimension(did), at = { x, y, z };
    let busy = false; try { busy = dim.getEntities({ location: { x: x + 0.5, y, z: z + 0.5 }, maxDistance: 1.6 }).some((e) => e.typeId !== "minecraft:item"); } catch (x_) {}
    try { busy = busy || dim.getEntities({ location: { x: x + 0.5, y, z: z + 0.5 }, maxDistance: 12, tags: ["uc_vault", "uc_hunter"] }).length > 0; } catch (x_) {}
    if (busy) { vaultDoors.set(k, now + 60); continue; }
    ironDoor(dim, at, false); vaultDoors.delete(k);
    try { dim.playSound("close.iron_door", at); } catch (x_) {}
  }
}, 40);
// ------------------------------------------------------------------ (v2.47.87, Tryoo: "a medical support system for the warriors, or anyone
// who needs medical help") the castle's healers (uc_medic): one free walks over to whoever near is hurt (under three-fifths of his health,
// out of any fight) - a soldier, one of the castle's people, or you - kneels to tend him, and his wounds close; then back to his post
const medics = new Map(), medSlots = new Map();
const MED_HURT = 0.6;
function hpRatio(e) { try { const h = e.getComponent("minecraft:health"); return h.currentValue / h.effectiveMax; } catch (x) { return 1; } }
function medFree(m) { const s = medics.get(m.id); if (s?.pat) { try { world.getEntity(s.pat)?.removeTag(`uc_patient${s.slot}`); } catch (x) {} medSlots.delete(s.slot); } try { m.triggerEvent("uc:medic_off"); } catch (x) {} medics.set(m.id, { next: system.currentTick + 100 }); }
function medicTick(now) {
  const seen = new Set();
  for (const p of world.getAllPlayers()) {
    let list = []; try { list = p.dimension.getEntities({ location: p.location, maxDistance: 56, tags: ["uc_medic"] }); } catch (x) { continue; }
    for (const m of list) {
      if (seen.has(m.id) || !ok(m)) continue; seen.add(m.id);
      let s = medics.get(m.id); if (!s) { s = { next: now + 40 }; medics.set(m.id, s); }
      if (s.tending && now < s.tending) continue;
      if (s.pat) {
        const pt = world.getEntity(s.pat);
        if (!ok(pt) || now > s.until || hpRatio(pt) >= 0.95) { medFree(m); continue; }
        const d = Math.hypot(pt.location.x - m.location.x, pt.location.z - m.location.z);
        if (d > 2.4) continue;
        try { m.triggerEvent("uc:medic_off"); } catch (x) {}
        lifeFace(m, pt.location); if (pt.typeId !== "minecraft:player") { lifeFace(pt, m.location); cHold(pt, 70); }
        cHold(m, 70); cPlay(m, "tend"); s.tending = now + 70;
        if (pt.typeId === "minecraft:player") say(pt, "§aThe healer binds your wounds.", 60);
        try { m.dimension.playSound("armor.equip_leather", pt.location, { volume: 0.8 }); } catch (x) {}
        system.runTimeout(() => {
          if (!ok(pt)) return;
          try { pt.addEffect("regeneration", 160, { amplifier: 1, showParticles: true }); pt.addEffect("instant_health", 1, { amplifier: 0, showParticles: false }); } catch (x) {}
          try { pt.dimension.spawnParticle("minecraft:heart_particle", { x: pt.location.x, y: pt.location.y + 1.8, z: pt.location.z }); } catch (x) {}
          try { pt.dimension.playSound("random.drink_honey", pt.location, { volume: 0.7 }); } catch (x) {}
          if (ok(m)) { cFree(m); medFree(m); }
        }, 60);
        continue;
      }
      if (now < s.next) continue; s.next = now + 60;
      let slot = 0; for (let k = 1; k <= 3; k++) if (!medSlots.has(k)) { slot = k; break; }
      if (!slot) continue;
      let cand = []; try { cand = m.dimension.getEntities({ location: m.location, maxDistance: 24, excludeFamilies: ["monster", "samurai_clan", "bandit", "inanimate", "boss"] }); } catch (x) { continue; }
      const taken = new Set([...medics.values()].map((q) => q.pat).filter(Boolean));
      const pt = cand.filter((e) => e.id !== m.id && !taken.has(e.id) && (e.typeId === "minecraft:player" ? !e.hasTag("uc_hunted") : (e.matches({ families: ["kingdom"] }) || e.matches({ families: ["knight"] }) || e.matches({ families: ["sieged_unit"] })))
                            && hpRatio(e) < MED_HURT && !(() => { try { return !!e.target; } catch (x) { return false; } })())
                     .sort((a, b) => d2(a.location, m.location) - d2(b.location, m.location))[0];
      if (!pt) continue;
      medSlots.set(slot, m.id); s.pat = pt.id; s.slot = slot; s.until = now + 900;
      try { pt.addTag(`uc_patient${slot}`); m.triggerEvent(`uc:medic${slot}`); } catch (x) { medFree(m); continue; }
      if (pt.typeId === "minecraft:player") say(pt, "§7A healer is coming to tend your wounds - stay where you are.", 80);
      else cHold(pt, 200);
    }
  }
}
system.runInterval(() => { try { medicTick(system.currentTick); } catch (x) {} }, 20);
world.afterEvents.entityRemove.subscribe((e) => { const s = medics.get(e.removedEntityId); if (s?.slot) medSlots.delete(s.slot); medics.delete(e.removedEntityId); });
function standable(dim, l) {
  try { const x = Math.floor(l.x), y = Math.floor(l.y), z = Math.floor(l.z), f = dim.getBlock({ x, y, z }), h = dim.getBlock({ x, y: y + 1, z }), g = dim.getBlock({ x, y: y - 1, z });
        return !!f?.isAir && !!h?.isAir && !!g && !g.isAir && !g.isLiquid; } catch (e) { return false; }
}
system.runInterval(() => { try { drillTick(system.currentTick); } catch (x) {} }, 10);
world.afterEvents.entityRemove.subscribe((e) => { drill.delete(e.removedEntityId); });
function keep(m) {                                         // structure people and patrols never despawn (the lancer rides in on the warhorse)
  if (!m) return;
  try { m.triggerEvent("uc:keep"); } catch (e) {}
  system.runTimeout(() => { try { const r = m.getComponent("minecraft:rideable")?.getRiders?.() ?? []; for (const x of r) x.triggerEvent("uc:keep"); } catch (e) {} }, 5);
}
const RAIDERS = ["minecraft:pillager", "minecraft:vindicator", "minecraft:evoker", "minecraft:ravager", "minecraft:witch", "minecraft:illusioner"];
const KNIGHT_TYPES = new Set(["uc:knight", "uc:knight_archer", "uc:knight_lancer"]);
function villageKey(dim, x, z) { return "uc:vil_" + dim.id.replace("minecraft:", "") + "_" + Math.round(x / 96) + "_" + Math.round(z / 96); }
function groundAt(dim, x, z) {
  try { const b = dim.getTopmostBlock({ x, z }); if (b && !b.isLiquid) return { x: x + 0.5, y: b.location.y + 1, z: z + 0.5 }; } catch (e) {}
  return undefined;
}
function patrol(dim, cx, cz, big) {
  const out = [], list = big ? ["uc:warhorse", "uc:knight_archer", "uc:knight_archer", "uc:knight", "uc:knight", "uc:knight", "uc:knight_archer"]
                             : ["uc:warhorse", "uc:knight_archer", "uc:knight_archer", "uc:knight", "uc:knight"];
  for (let i = 0; i < list.length; i++) {
    const a = Math.random() * Math.PI * 2, r = 5 + Math.random() * 7, at = groundAt(dim, Math.floor(cx + Math.cos(a) * r), Math.floor(cz + Math.sin(a) * r));
    if (!at) continue;
    try { const m = dim.spawnEntity(list[i], at); keep(m); out.push(m); } catch (e) {}
  }
  return out.length;
}
system.runInterval(() => {
  const now = system.currentTick, done = new Set();
  for (const p of world.getAllPlayers()) {
    let vil = []; try { vil = p.dimension.getEntities({ type: "minecraft:villager_v2", location: p.location, maxDistance: 56 }); } catch (e) { continue; }
    if (vil.length < 3) continue;
    let cx = 0, cz = 0; for (const v of vil) { cx += v.location.x; cz += v.location.z; } cx /= vil.length; cz /= vil.length;
    const key = villageKey(p.dimension, cx, cz); if (done.has(key)) continue; done.add(key);
    const centre = { x: cx, y: p.location.y, z: cz };
    let knights = 0, raiders = 0;
    try { for (const e of p.dimension.getEntities({ location: centre, maxDistance: 64 })) { if (KNIGHT_TYPES.has(e.typeId)) knights++; else if (RAIDERS.includes(e.typeId)) raiders++; } } catch (e) {}
    let omen = false; try { omen = !!(p.getEffect("raid_omen") || p.getEffect("bad_omen")); } catch (e) {}
    const raid = raiders >= 2, last = world.getDynamicProperty(key) ?? -1e9, t = world.getAbsoluteTime?.() ?? now;
    if (raid) {                                             // a raid: reinforcements every 30 s while fewer than 10 knights stand
      if (knights < 10 && t - last > 600 && Math.random() < 0.85) { patrol(p.dimension, cx, cz, true); world.setDynamicProperty(key, t); try { p.sendMessage("§6The Kingdom's knights ride to the village's defence!"); } catch (e) {} }
    } else if (knights < 2 && t - last > (last < 0 ? 0 : 24000) && Math.random() < (omen ? 0.8 : 0.2)) {   // a garrison, renewed each day if it fell
      if (patrol(p.dimension, cx, cz, false)) world.setDynamicProperty(key, t);
    }
  }
}, 200);

world.afterEvents.entityDie.subscribe((e) => { try { if (e.deadEntity?.typeId === "minecraft:player") endExec(e.deadEntity); } catch (x) {} });
world.afterEvents.playerLeave.subscribe((e) => { try { dropLabel(e.playerId); execs.delete(e.playerId); held.delete(e.playerId); state.delete(e.playerId); } catch (x) {} });

// ------------------------------------------------------------------ (v2.47.39, Tryoo) the new clan fighters (npc.py): the Hatamoto fights like
// the samurai, the Jonin like the ninja, the Ronin with the Iaido Flash and Crescent Moon; and Kage, the Shadow Lord - the ninja boss, his
// moves shot like a film: the camera cuts to a wide shot as he vanishes, a low shot as he falls from the sky
for (const [k, base] of [["uc:hatamoto", "uc:samurai"], ["uc:jonin", "uc:ninja"], ["uc:kage", "uc:ninja"], ["uc:ronin", "uc:samurai"]]) {
  STUN_ANIM[k] = STUN_ANIM[base]; PSTUN[k] = PSTUN[base]; REACT[k] = REACT[base]; NPC_STEP[k] = NPC_STEP[base];
  if (base !== "uc:ronin" && FACTION[base]) FACTION[k] = FACTION[base];
}
REACT["uc:jonin"] = [0.2, 0.6, 24]; REACT["uc:kage"] = [0.3, 0.65, 18]; PSTUN["uc:kage"] = [0.65, 30]; TRICK["uc:jonin"] = "ninja"; TRICK["uc:kage"] = "ninja";
SPECIALS["uc:hatamoto"] = SPECIALS["uc:samurai"]; SPECIALS["uc:jonin"] = SPECIALS["uc:ninja"];
SPECIALS["uc:ronin"] = SPECIALS["uc:shogun"].filter((o) => o.move <= 2 && !o.cond);
// (v2.47.51, Tryoo: "the bosses: their own anime-style moves, cinematics, attack patterns, counters and clashes") the masters: their weapon's
// moves and their own (anim/master_moves.py), the big one filmed in slow motion; moves chain into each other (next), a parried blow is
// answered at once (counter), and below half health they turn faster and fiercer (phase 2). The Shogun and Kage chain theirs too.
function initMasters() {                                // (v2.47.52) runs once every boss move set above and below is defined
  const CHEAT = 600;                                                    // a cinematic at most every 30 s per master
  const film = (e, s, t, side, up, len, more, slo) => { const now = system.currentTick; if (now < (s.cineAt || 0)) return; s.cineAt = now + CHEAT; cine(e, t, side, up, len, more); if (slo) slowMo(e, slo[0], slo[1]); };
  const shake = (e, r, a, b) => { try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: r })) cmd(p, `camerashake add @s ${a} ${b} positional`); } catch (x) {} };
  const burst = (e) => { const l = e.location; for (let i = 0; i < 8; i++) particle(e.dimension, "minecraft:large_explosion", { x: l.x + (Math.random() - 0.5) * 3, y: l.y + 0.2, z: l.z + (Math.random() - 0.5) * 3 }); };
  const dash = (e, s, t, k) => { s.dir = dirTo(e, t); try { e.applyKnockback({ x: s.dir.x * k, z: s.dir.z * k }, 0.05); } catch (x) {} };
  const leap = (e, s, t) => { s.dir = dirTo(e, t); const st = Math.min(2.0, s.dir.d * 0.3); try { e.applyKnockback({ x: s.dir.x * st, z: s.dir.z * st }, 0.95); } catch (x) {} };
  const M = {
    sword: [
      { move: 3, len: 18, f: 1, min: 0, max: 4, counter: true, next: 4, run(e, s, k, t) {              // Riposte
        if (k === 0) faceTo(e, t); if (k === 7) { dash(e, s, t, 1.6); sound(e, "game.player.attack.strong", 1.5, 1); }
        if (k >= 8 && k <= 12 && s.dir) hitPlayers(e, s, ahead(e, s, 1.0), 1.8, 9, 0.6, 0.1); } },
      { move: 4, len: 28, f: 1, min: 0, max: 4, next: 5, run(e, s, k, t) {                            // Whirl Cleave
        if (k === 0) faceTo(e, t); if (k === 11 || k === 19) { s.hit = new Set(); hitPlayers(e, s, e.location, 3.2, 8, 0.8, 0.2); sound(e, "game.player.attack.strong", 1.0, 1); } } },
      { move: 5, len: 40, f: 1, stun: 50, min: 2.5, max: 9, run(e, s, k, t) {                         // Champion's Verdict
        if (k === 0) { faceTo(e, t); film(e, s, t, 4, 1.2, 42, [[14, -3, 3.5], [24, 3.5, 0.4]], [22, 28]); } if (k === 12) leap(e, s, t);
        if (k === 24) { hitPlayers(e, s, e.location, 4.5, 14, 1.2, 0.45); shake(e, 14, 0.7, 0.5); burst(e); sound(e, "mob.irongolem.hit", 0.5, 1); } } }],
    yari: [
      { move: 2, len: 32, f: 1, min: 0, max: 4, counter: true, next: 3, run(e, s, k, t) {             // Hundred Thrusts
        if (k === 0) faceTo(e, t); if ([7, 11, 15, 19, 23].includes(k)) { s.dir = dirTo(e, t); s.hit = new Set(); hitPlayers(e, s, ahead(e, s, 1.8), 1.8, 4, 0.25, 0.05); sound(e, "game.player.attack.strong", 1.4 + Math.random() * 0.3, 0.8); } } },
      { move: 3, len: 24, f: 1, min: 0, max: 3.8, run(e, s, k, t) {                                    // Sweeping Moon
        if (k === 0) faceTo(e, t); if (k === 12) { hitPlayers(e, s, e.location, 3.6, 7, 0.4, 0.4, (p) => { try { p.addEffect("slowness", 60, { amplifier: 2, showParticles: false }); } catch (x) {} }); sound(e, "game.player.attack.strong", 0.8, 1); } } },
      { move: 4, len: 36, f: 1, stun: 40, min: 3, max: 12, run(e, s, k, t) {                           // Dragon Pierce
        if (k === 0) { faceTo(e, t); film(e, s, t, -4, 0.8, 38, [[12, 3.5, 1.2]], [16, 22]); } if (k === 18) { dash(e, s, t, 3.4); sound(e, "mob.enderdragon.flap", 1.4, 0.7); }
        if (k >= 18 && k <= 22 && s.dir) hitPlayers(e, s, ahead(e, s, 1.2), 2.2, 13, 1.4, 0.2); } }],
    naginata: [
      { move: 12, len: 32, f: 1, min: 0, max: 4.2, counter: true, next: 13, run(e, s, k, t) {          // Petal Storm
        if (k === 0) faceTo(e, t); if (k === 9 || k === 17 || k === 24) { s.hit = new Set(); hitPlayers(e, s, e.location, 3.8, 7, 0.7, 0.15); sound(e, "game.player.attack.strong", 1.1, 1);
          particle(e.dimension, "minecraft:cherry_leaves_particle", { x: e.location.x, y: e.location.y + 1.2, z: e.location.z }); } } },
      { move: 13, len: 24, f: 1, min: 0, max: 3.5, run(e, s, k, t) {                                   // Reaping Wind
        if (k === 0) faceTo(e, t); if (k === 11) { s.dir = dirTo(e, t); hitPlayers(e, s, ahead(e, s, 1.2), 2.4, 9, 0.3, 0.75); sound(e, "game.player.attack.strong", 1.1, 1); } } },
      { move: 14, len: 44, f: 1, stun: 60, min: 2.5, max: 10, run(e, s, k, t) {                         // Heavenly Arc
        if (k === 0) { faceTo(e, t); film(e, s, t, 4, 2.5, 46, [[16, -4, 4], [26, 3, 0.3]], [24, 30]); } if (k === 16) leap(e, s, t);
        if (k === 26) { hitPlayers(e, s, e.location, 4.5, 14, 1.2, 0.45); shake(e, 14, 0.7, 0.5); burst(e); sound(e, "mob.irongolem.hit", 0.5, 1); } } }],
    lancer: [
      { move: 2, len: 28, f: 1, min: 2, max: 9, next: 4, run(e, s, k, t) {                             // Iron Charge
        if (k === 0) faceTo(e, t); if (k === 5) { dash(e, s, t, 2.6); sound(e, "mob.horse.gallop", 0.8, 1); }
        if (k >= 10 && k <= 18 && s.dir) hitPlayers(e, s, ahead(e, s, 1.2), 1.8, 10, 1.6, 0.2); } },
      { move: 3, len: 32, f: 1, stun: 40, min: 0, max: 4, run(e, s, k, t) {                            // Impale
        if (k === 0) { faceTo(e, t); film(e, s, t, 4, 0.6, 34, [[14, -3.5, 1]], [14, 20]); } if (k === 14) { s.dir = dirTo(e, t); hitPlayers(e, s, ahead(e, s, 1.4), 2.0, 11, 0.2, 0.9); } } },
      { move: 4, len: 22, f: 1, min: 0, max: 3, counter: true, run(e, s, k, t) {                        // Bulwark
        if (k === 0) faceTo(e, t); if (k === 10) { s.dir = dirTo(e, t); hitPlayers(e, s, ahead(e, s, 1.0), 2.0, 6, 1.2, 0.2, (p) => playerStun(p, 30, e)); sound(e, "item.shield.block", 0.8, 1); } } }],
  };
  const NOD = SPECIALS["uc:shogun"].filter((o) => o.move >= 1 && o.move <= 11 && o.move !== 5 && o.move !== 11 && !o.cond);
  SPECIALS["uc:master_katana"] = NOD.map((o) => ({ ...o, next: o.move === 7 ? 8 : o.move === 1 ? 2 : undefined, counter: o.move === 2 || o.move === 8 }));
  SPECIALS["uc:master_longsword"] = NOD.map((o) => ({ ...o, next: o.move === 9 ? 10 : undefined, counter: o.move === 8 }));
  SPECIALS["uc:master_arming_sword"] = [...SPECIALS["uc:knight"], ...M.sword];
  SPECIALS["uc:master_yari"] = [...(SPECIALS["uc:samurai"] || []).filter((o) => o.move <= 1), ...M.yari];
  SPECIALS["uc:master_naginata"] = [...(SPECIALS["uc:hatamoto"] || []), ...M.naginata];
  SPECIALS["uc:master_lance"] = [...(SPECIALS["uc:knight_lancer"] || []), ...M.lancer];
  const KG = SPECIALS["uc:kage"].map((o) => ({ ...o, counter: o.move === 5, next: o.move === 5 ? 3 : undefined }));
  for (const k of ["fang", "rondel", "tanto"]) SPECIALS[`uc:master_${k}`] = KG;
  for (const o of SPECIALS["uc:shogun"]) { if (o.move === 7) o.next = 8; if (o.move === 9) o.next = 10; if (o.move === 8 || o.move === 2) o.counter = true; }   // the Shogun's patterns
  for (const o of SPECIALS["uc:kage"]) { if (o.move === 5) { o.next = 3; o.counter = true; } }
}
function npcStart(e, o, t, now) {                               // a move begins (the scheduler, a chain, a counter)
  let s = npcS.get(e.id); if (!s) { s = { cd: 0, move: 0 }; npcS.set(e.id, s); }
  s.move = o.move; s.spec = o; s.t0 = now; s.tgt = t.id; s.hit = new Set(); s.dir = null; s.lk = 0;
  try { e.setProperty("uc:move", o.move); } catch (x) {}
  try { o.run(e, s, 0, t); } catch (x) {}
}
const isMaster = (id) => id === "uc:shogun" || id === "uc:kage" || id.startsWith("uc:master_");
// (v2.47.42, Tryoo: "a proper cinematic view, smooth, with slow motion - not laggy; gone when the move ends") each shot eases in (the game
// moves the camera smoothly between them), the camera follows the move through its shots, and your own camera is back the tick it ends
function shotPos(e, t, side, up, back) {
  const d = t ? dirTo(e, t) : { x: 0, z: 1 }, sx = -d.z * side, sz = d.x * side;
  return { x: e.location.x - d.x * back + sx, y: e.location.y + up, z: e.location.z - d.z * back + sz };
}
function cine(e, t, side, up, ticks, more) {
  let ps = []; try { ps = e.dimension.getPlayers({ location: e.location, maxDistance: 28 }); } catch (x) { return; }
  const shot = (sd, u, ease) => {
    if (!ok(e)) return; const pos = shotPos(e, t, sd, u, 2.5), f = (n) => n.toFixed(2);
    for (const p of ps) if (ok(p)) cmd(p, `camera @s set minecraft:free ease ${ease} in_out_sine pos ${f(pos.x)} ${f(pos.y)} ${f(pos.z)} facing ${f(e.location.x)} ${f(e.location.y + 1.1)} ${f(e.location.z)}`);
  };
  shot(side, up, 0.45);
  for (const [k, sd, u] of (more || [])) system.runTimeout(() => shot(sd, u, 0.6), k);
  system.runTimeout(() => { for (const p of ps) if (ok(p)) { cmd(p, "camera @s clear"); try { applyCam(p); } catch (x) {} } }, ticks);
}
function slowMo(e, from, to) {                               // the blow in slow motion: the world around you slows, the view closes in
  let ps = []; try { ps = e.dimension.getPlayers({ location: e.location, maxDistance: 20 }); } catch (x) { return; }
  system.runTimeout(() => { for (const p of ps) if (ok(p)) { try { p.addEffect("slowness", to - from + 4, { amplifier: 4, showParticles: false }); } catch (x) {} cmd(p, "camera @s fov_set 52 0.2 in_out_sine"); } }, from);
  system.runTimeout(() => { for (const p of ps) if (ok(p)) cmd(p, "camera @s fov_clear 0.35 in_out_sine"); }, to);
}
function smoke(e) { const l = e.location; for (let i = 0; i < 6; i++) particle(e.dimension, "minecraft:large_explosion", { x: l.x + (Math.random() - 0.5) * 1.2, y: l.y + 0.4 + Math.random(), z: l.z + (Math.random() - 0.5) * 1.2 }); }
function behind(t, k) {
  let v = { x: 0, z: 1 }; try { const d = t.getViewDirection(); const l = Math.hypot(d.x, d.z) || 1; v = { x: d.x / l, z: d.z / l }; } catch (x) {}
  return { x: t.location.x - v.x * k, y: t.location.y, z: t.location.z - v.z * k };
}
function freeAt(e, at) { try { const b = e.dimension.getBlock(at), b2 = e.dimension.getBlock({ x: at.x, y: at.y + 1, z: at.z }); return (!b || b.isAir || b.isLiquid) && (!b2 || b2.isAir); } catch (x) { return false; } }
SPECIALS["uc:kage"] = [
  SPECIALS["uc:ninja"][0],                                                                     // Shadow Step (its old move)
  { ...SPECIALS["uc:ninja"][0], move: 5 },                                                     // Shadow Step (the new move)
  { move: 2, len: 34, f: 1, min: 4, max: 16, run(e, s, k, t) {                                 // Thousand Kunai: a fan of blades
    if (k === 0) { faceTo(e, t); sound(e, "mob.endermen.portal", 1.8, 0.8); }
    if (k >= 6 && k <= 22 && k % 4 === 2 && ok(t)) {
      const d = dirTo(e, t), side = ((k - 6) / 4 - 2) * 0.12;
      try {
        const kn = e.dimension.spawnEntity("uc:thrown_kunai", { x: e.location.x + d.x, y: e.location.y + 1.5, z: e.location.z + d.z });
        const pr = kn.getComponent("minecraft:projectile"); if (pr) { pr.owner = e; pr.shoot({ x: (d.x - d.z * side) * 1.6, y: 0.05, z: (d.z + d.x * side) * 1.6 }); }
      } catch (x) {}
      sound(e, "random.bow", 1.6, 0.8);
    }
  } },
  { move: 3, len: 44, f: 1, stun: 40, min: 0, max: 10, run(e, s, k, t) {                       // Shadow Clone Rush: three strikes from three sides
    if (k === 0) { cine(e, t, 6, 3.5, 44, [[10, -5, 2.5], [20, 5, 1.8], [30, -4, 3]]); slowMo(e, 8, 14); smoke(e); try { e.addEffect("invisibility", 44, { amplifier: 0, showParticles: false }); } catch (x) {} sound(e, "mob.endermen.portal", 1.2, 1); }
    if ((k === 8 || k === 18 || k === 28) && ok(t)) {
      const a = (k / 10) * 2.1, at = { x: t.location.x + Math.cos(a) * 1.8, y: t.location.y, z: t.location.z + Math.sin(a) * 1.8 };
      if (freeAt(e, at)) { try { e.teleport(at, { facingLocation: t.location }); } catch (x) {} }
      smoke(e); s.hit = new Set(); s.dir = dirTo(e, t);
    }
    if ([10, 11, 20, 21, 30, 31].includes(k)) hitPlayers(e, s, e.location, 2.4, 6, 0.6, 0.15);
    if (k === 40) { try { e.removeEffect("invisibility"); } catch (x) {} smoke(e); }
  } },
  { move: 4, len: 40, f: 1, stun: 60, min: 0, max: 8, phase: true, run(e, s, k, t) {          // Falling Moon: up into the sky, down on you
    if (k === 0) { faceTo(e, t); try { e.applyKnockback({ x: 0, z: 0 }, 1.6); } catch (x) {} sound(e, "item.trident.riptide_3", 1.2, 1); cine(e, t, -4, -0.2, 40, [[14, 4, 4.5]]); slowMo(e, 18, 26); }
    if (k === 12 && ok(t)) { s.dir = dirTo(e, t); try { e.addEffect("slow_falling", 6, { amplifier: 0, showParticles: false }); } catch (x) {} }
    if (k === 18 && ok(t)) { const at = { x: t.location.x, y: e.location.y, z: t.location.z }; try { e.teleport(at, { facingLocation: t.location }); e.applyKnockback({ x: 0, z: 0 }, -3); } catch (x) {} }
    if (k === 24) {
      s.hit = new Set(); hitPlayers(e, s, e.location, 4.2, 12, 1.4, 0.5);
      for (let i = 0; i < 8; i++) particle(e.dimension, "minecraft:large_explosion", { x: e.location.x + Math.cos(i * 0.8) * 2.5, y: e.location.y + 0.2, z: e.location.z + Math.sin(i * 0.8) * 2.5 });
      try { for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 16 })) cmd(p, "camerashake add @s 0.7 0.5 positional"); } catch (x) {}
      sound(e, "random.explode", 0.7, 0.9);
    }
  } }];

initMasters();
// (v2.47.88, Tryoo: "if I use that Sieged addon separately it should work with mine") Sieged PAT's performance cleaner (its Mid / Low modes)
// removes every mob it does not know that stands far from all players or crowds one: ours carry its own "leave me" tag (tags are shared by
// every addon), so the kingdom's people, the rack weapons, the seats and the masters are never taken
const SG_KEEP = "sieged:protected";
function sgKeep(e) {
  try {
    if (!e?.isValid || e.typeId === "minecraft:player" || e.hasTag(SG_KEEP)) return;
    if (e.typeId.startsWith("uc:") || e.getTags().some((t) => t.startsWith("uc_"))) e.addTag(SG_KEEP);
  } catch (x) {}
}
world.afterEvents.entitySpawn.subscribe((ev) => sgKeep(ev.entity));
world.afterEvents.entityLoad.subscribe((ev) => sgKeep(ev.entity));
system.runInterval(() => {
  for (const d of ["overworld", "nether", "the_end"]) {
    try { for (const e of world.getDimension(d).getEntities({ excludeTags: [SG_KEEP], excludeTypes: ["minecraft:player", "minecraft:item", "minecraft:arrow", "minecraft:xp_orb"] })) sgKeep(e); } catch (x) {}
  }
}, 200);
