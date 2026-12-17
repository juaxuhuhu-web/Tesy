tickingarea remove uc_castle_a
tickingarea remove uc_castle_b
tickingarea add ~-84 0 ~-84 ~83 0 ~-1 uc_castle_a true
tickingarea add ~-84 0 ~0 ~83 0 ~83 uc_castle_b true
tellraw @s {"rawtext":[{"text":"§6The ground for the castle is loading. Wait about 5 seconds, stay on this spot, then run §e/function uc/castle"}]}
