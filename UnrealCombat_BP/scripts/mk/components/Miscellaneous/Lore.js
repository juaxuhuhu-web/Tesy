import { system, world } from "@minecraft/server";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:lore', '');
system.runJob(SetLore());
function* SetLore() {
    const players = world.getPlayers();
    for (const player of players) {
        if (!player.isValid)
            continue;
        const inv = player.inventory?.container;
        for (let i = 0; i < inv.size; i++) {
            const slot = inv.getSlot(i);
            if (!slot.hasItem())
                continue;
            const component = slot.getItem().getComponent('lua_ma:lore');
            if (!component)
                continue;
            const lore = component.customComponentParameters.params;
            if (Array.isArray(lore)) {
                const parsed = [];
                for (const line of lore) {
                    try {
                        parsed.push(JSON.parse(line));
                    }
                    catch (e) {
                        parsed.push(line);
                    }
                }
                slot.setLore(parsed);
                continue;
            }
            const item = slot.getItem();
            const components = item.getComponents().filter(c => c.typeId.startsWith('lua_ma:') && c.typeId !== component.typeId);
            slot.setLore(components.map(c => ({ translate: `component.${c.typeId}.lore` })));
        }
        yield;
    }
    system.runJob(SetLore());
}
export default component;
