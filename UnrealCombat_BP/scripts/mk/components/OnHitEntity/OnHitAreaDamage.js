import { EntityDamageCause, system } from "@minecraft/server";
import { Components } from "../../main";
import { Component } from "../../libraries/Component";
import { Vector } from "../../libraries/utils";
const component = new Component('lua_ma:on_hit_area_damage', 'onHitEntity');
const cooldown = new Map();
component.subscribe((data, params) => {
    const { hitEntity: target, attackingEntity: attacker, itemStack: item } = data;
    if (!target?.isValid || cooldown.has(attacker.id))
        return;
    if (params.cooldown && params.cooldown > 0)
        cooldown.set(attacker.id, system.runTimeout(() => cooldown.delete(attacker.id), params.cooldown));
    const { dimension, location } = target;
    const area = dimension.getEntities({
        location: Vector.add(location, params.offset ?? {}),
        maxDistance: params.area_size ?? 3,
        families: params.affect_all_family_filter,
        excludeFamilies: params.ignore_family_filter,
        excludeTypes: ['minecraft:item'],
    });
    // @ts-ignore
    const extras = item.getComponents().flatMap(c => c.customComponentParameters?.params.enable_area ? c : []);
    const all = Components.get(component.event);
    for (const entity of area) {
        if (!entity.isValid || entity.id === target.id || !params.hurt_owner && entity.id === attacker.id)
            continue;
        if (!params.hurt_owner_pets && entity.getComponent('tameable')?.tamedToPlayerId === attacker.id)
            continue;
        const families = entity.getComponent('type_family');
        const filter = params.affect_any_family_filter;
        if (filter && !families?.getTypeFamilies().some(f => filter.includes(f)))
            continue;
        entity.applyDamage(params.area_damage ?? 3, {
            damagingEntity: attacker,
            cause: EntityDamageCause.entityAttack,
        });
        if (!entity.isValid)
            continue;
        for (const extra of extras) {
            if (extra.typeId === component.id)
                continue;
            const component_ = all.find(c => c.id === extra.typeId);
            if (!component_)
                continue;
            component_.run({ ...data, hitEntity: entity }, extra.customComponentParameters.params);
        }
    }
});
export default component;
