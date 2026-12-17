import { EquipmentSlot, ItemStack, system, world } from "@minecraft/server";
import { afterEvents } from "../../libraries/utils";
afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
    if (!initialSpawn)
        return;
    /* (UnrealCombat) no guide book on joining */
    /* (UnrealCombat) no update book on joining */
});
system.beforeEvents.startup.subscribe(({ itemComponentRegistry: ItemRegistry }) => {
    ItemRegistry.registerCustomComponent('lua_ma:guide_book', {
        onUseOn: async ({ block: origin, blockFace, source: player }) => {
            // @ts-ignore
            const block = origin[blockFace.toLowerCase().replace('up', 'above').replace('down', 'below')]();
            origin.dimension.spawnEntity('lua_ma:guide_book', block.bottomCenter());
            // entity.setRotation({ x: 0, y: (Math.round(player.getRotation().y / 22.5) * 22.5) + 180 });
            player.equippable?.setEquipment(EquipmentSlot.Mainhand);
        }
    });
});
