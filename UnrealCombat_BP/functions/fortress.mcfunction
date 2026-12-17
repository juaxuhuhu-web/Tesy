execute as @s at @s if blocks ~-17~~-17 ~17~6~17 ~~1~ masked run tag @s add can_build
tellraw @s[tag=!can_build] {"rawtext":[{"text":"§3Cannot build due to terrain!"}]}
tellraw @s[tag=can_build,tag=ger1] {"rawtext":[{"text":"§a Start building [500s]"}]}
tellraw @s[tag=can_build,tag=!ger1] {"rawtext":[{"text":"§a Start building [800s]"}]}
execute as @s[tag=ger1,tag=can_build] at @s run structure load mystructure:fotress ~-17 ~ ~-17 0_degrees none block_by_block 500
execute as @s[tag=!ger1,tag=can_build] at @s run structure load mystructure:fotress ~-17 ~ ~-17 0_degrees none block_by_block 800
clear @s[tag=can_build] dat:build_1 0 1