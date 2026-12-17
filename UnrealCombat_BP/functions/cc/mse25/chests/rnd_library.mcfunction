setblock ~ ~ ~ air
scoreboard players random cc_mse25_rnd cc_mse25_rnd_chest 1 5
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 1 run function cc/mse25/chests/library/chest1
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 2 run function cc/mse25/chests/library/chest2
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 3 run function cc/mse25/chests/library/chest3
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 4 run function cc/mse25/chests/library/chest4
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 5 run function cc/mse25/chests/library/chest5