import { system, world } from "@minecraft/server";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:is_attachable', '');
system.runInterval(() => {
    const players = world.getPlayers();
    for (const player of players) {
        const hand = player.getMainhand();
        if (!hand || !component.getParamsFrom(hand)) {
            player.removeTag('lua_ma:holding_attachable');
            continue;
        }
        player.addTag('lua_ma:holding_attachable');
    }
});
export default component;
