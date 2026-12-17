import { system } from "@minecraft/server";
import { afterEvents } from "../../libraries/utils";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:on_hit_bleed', 'onHitEntity', { chance: null });
const Bleeding = new Map();
component.subscribe(({ hitEntity: target, itemStack: item }, { chance, duration, damage }) => {
    if (chance !== null && Math.random() > (chance / 100))
        return;
    const current = Bleeding.get(target) ?? { chance, duration, damage, last: null, start: null };
    const sharpness = item?.enchantable?.getEnchantment('sharpness')?.level ?? 0;
    // if (target.isPlayer()) target.onScreenDisplay.setActionBar({ translate: `trueweapons.bleeding.line${getRandomInt(1, 4)}` });
    Bleeding.set(target, {
        chance,
        last: current.last ?? system.currentTick,
        start: current.start ?? system.currentTick,
        damage: Math.max(current.damage, damage + sharpness),
        duration: Math.max(current.duration, duration),
    });
});
system.runInterval(() => {
    const tick = system.currentTick;
    for (const [target, params] of Bleeding.entries()) {
        const left = tick - params.start;
        if (left > params.duration || !target.isValid) {
            Bleeding.delete(target);
            continue;
        }
        if (!target.isSprinting && target.isSneaking)
            continue;
        if (tick - params.last < 20)
            continue;
        target.applyDamage(params.damage);
        const { dimension, location } = target;
        dimension.spawnParticle('minecraft:lava_drip_particle', location);
    }
});
afterEvents.entityDie.subscribe(({ deadEntity: target }) => Bleeding.delete(target));
export default component;
