import { EquipmentSlot, system, world } from "@minecraft/server";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:single_handed', '', { look_for_item_id: [], look_for_item_tag: [] });
system.run(Run);
function Run() {
    const players = world.getPlayers();
    for (const player of players) {
        if (!player.isValid)
            continue;
        const equippable = player.equippable;
        const mainhand = equippable.getEquipment(EquipmentSlot.Mainhand);
        const offhand = equippable.getEquipment(EquipmentSlot.Offhand);
        if (!mainhand || !offhand)
            continue;
        const component1 = mainhand.getComponent(component.id);
        if (component1) {
            const params = component1.customComponentParameters.params;
            const tags = offhand.getTags();
            if ([params.look_for_item_id].flat().some(id => offhand.typeId === id) ||
                [params.look_for_item_tag].flat().some(t => tags.includes(t))) {
                const { effect_id, duration, amplifier, show_particles } = params.on_trigger;
                player.addEffect(effect_id, duration, { amplifier, showParticles: show_particles });
            }
        }
        const component2 = offhand.getComponent(component.id);
        if (component2) {
            const params = component2.customComponentParameters.params;
            const tags = mainhand.getTags();
            if ([params.look_for_item_id].flat().some(id => mainhand.typeId === id) ||
                [params.look_for_item_tag].flat().some(t => tags.includes(t))) {
                const { effect_id, duration, amplifier, show_particles } = params.on_trigger;
                player.addEffect(effect_id, duration, { amplifier, showParticles: show_particles });
            }
        }
    }
    system.run(Run);
}
export default component;
