setblock ~ ~ ~ air
scoreboard players random cc_mse25_rnd cc_mse25_rnd_chest 1 4
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 1 run function cc/mse25/chests/fletcher/chest1
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 2 run function cc/mse25/chests/fletcher/chest2
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 3 run function cc/mse25/chests/fletcher/chest3
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 4 run function cc/mse25/chests/fletcher/chest4