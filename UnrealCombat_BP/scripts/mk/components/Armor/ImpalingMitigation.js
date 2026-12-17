import { EquipmentSlot } from "@minecraft/server";
import { afterEvents, getWeapon } from "../../libraries/utils";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:impaling_mitigation', '', {});
afterEvents.entityHurt.subscribe(({ hurtEntity: player, damageSource: { damagingProjectile: projectile, damagingEntity: attacker }, damage }) => {
    if (!player.isPlayer())
        return;
    if (projectile) {
        if (projectile.typeId !== 'minecraft:thrown_trident')
            return;
    }
    else if (attacker) {
        if (getWeapon(attacker)?.typeId !== 'minecraft:trident')
            return;
    }
    else
        return;
    const equippable = player.equippable;
    let modifier = 0;
    Object.values(EquipmentSlot).forEach(s => {
        if (['Mainhand', 'Offhand'].includes(s))
            return;
        const item = equippable.getEquipment(s);
        if (!item)
            return;
        const params = component.getParamsFrom(item);
        modifier += params?.value ?? 0;
    });
    if (!modifier)
        return;
    const health = player.health;
    health.setCurrentValue(health.currentValue + Math.min(modifier, damage));
});
export default component;
