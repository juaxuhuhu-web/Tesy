setblock ~ ~ ~ air
scoreboard players random cc_mse25_rnd cc_mse25_rnd_chest 1 2
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 1 run function cc/mse25/chests/metal/chest1
execute if score cc_mse25_rnd cc_mse25_rnd_chest matches 2 run function cc/mse25/chests/metal/chest2