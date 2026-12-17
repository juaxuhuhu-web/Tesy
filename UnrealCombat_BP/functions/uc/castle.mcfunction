structure load uc:kingdom_0_0 ~-84 ~-15 ~-84
structure load uc:kingdom_0_1 ~-84 ~-15 ~-28
structure load uc:kingdom_0_2 ~-84 ~-15 ~28
structure load uc:kingdom_1_0 ~-28 ~-15 ~-84
structure load uc:kingdom_1_1 ~-28 ~-15 ~-28
structure load uc:kingdom_1_2 ~-28 ~-15 ~28
structure load uc:kingdom_2_0 ~28 ~-15 ~-84
structure load uc:kingdom_2_1 ~28 ~-15 ~-28
structure load uc:kingdom_2_2 ~28 ~-15 ~28
fill ~-84 ~-15 ~-84 ~83 ~-15 ~83 dirt replace jigsaw
tickingarea remove uc_castle_a
tickingarea remove uc_castle_b
tellraw @s {"rawtext":[{"text":"§6The castle is placed round you (the gate to the north). If a part is missing, run §e/function uc/castle_prepare§6, wait, and run §e/function uc/castle§6 again from the same spot."}]}
