import { EntityDamageCause } from "@minecraft/server";
import { Component } from "../../libraries/Component";
import { afterEvents } from "../../libraries/utils";
const component = new Component('lua_ma:critic', 'onHitEntity', { chance: 50, dmg_calc: 'percentage' });
afterEvents.entityHurt.subscribe(({ hurtEntity: target, damage, damageSource: { cause, damagingEntity: player } }) => {
    if (cause !== EntityDamageCause.entityAttack || !player?.isPlayer())
        return;
    const hand = player.getMainhand();
    if (!hand)
        return;
    const params = component.getParamsFrom(hand);
    if (params === null || Math.random() * 100 > params.chance)
        return;
    target.applyDamage(params.dmg_calc === 'static' ? params.damage ?? damage : (damage * (params.damage ?? 100)) / 100, {
        cause: EntityDamageCause.override,
        damagingEntity: player,
    });
});
export default component;
