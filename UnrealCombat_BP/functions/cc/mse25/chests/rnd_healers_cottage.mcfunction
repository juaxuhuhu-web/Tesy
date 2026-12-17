setblock ~ ~ ~ air
scoreboard players random cc_mse25_rnd cc_mse25_rnd_chest 1 3
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 1 run function cc/mse25/chests/healers_cottage/chest1
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 2 run function cc/mse25/chests/healers_cottage/chest2
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 3 run function cc/mse25/chests/healers_cottage/chest3