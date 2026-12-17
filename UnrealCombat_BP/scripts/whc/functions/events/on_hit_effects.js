import { EntityEquippableComponent, TicksPerSecond, EquipmentSlot } from '@minecraft/server';
/**
 * @param { import("@minecraft/server").Player } player
 * @param { import("@minecraft/server").Entity } hitEntity
 */
export function swordEffects(player, hitEntity) {
    const equippable = player.getComponent(EntityEquippableComponent.componentId);
    const mainhand = equippable.getEquipment(EquipmentSlot.Mainhand);
    if (mainhand == undefined)
        return;
    switch (mainhand.typeId) {
        case "knights:rogues_saber": hitEntity.setOnFire(4, true); break;
        case "knights:corrupted_longsword": hitEntity.addEffect("wither", TicksPerSecond * 3); break;
    };
};
