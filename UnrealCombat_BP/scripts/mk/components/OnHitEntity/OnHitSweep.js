import { EntityDamageCause, EquipmentSlot } from "@minecraft/server";
import SweepMitigation from "../Armor/SweepMitigation";
import { Component } from "../../libraries/Component";
import { Vector } from "../../libraries/utils";
const component = new Component('lua_ma:on_hit_sweep', 'onHitEntity', { radius: 3, damage: 1 });
component.subscribe(({ attackingEntity: player, hitEntity }, params) => {
    if (params.radius < 0)
        params.radius = 0;
    const { dimension, location } = player;
    const head = new Vector(player.getHeadLocation());
    const view = new Vector(player.getViewDirection());
    const distance = Vector.distance(location, hitEntity.location);
    const direction = Vector.subtract(hitEntity.location, location).normalize();
    if (params.sound)
        dimension.playSound(params.sound, location);
    if (params.particle)
        dimension.spawnParticle(Array.isArray(params.particle) ? params.particle[Math.floor(Math.random() * params.particle.length)] : params.particle, head.add(view.multiply(distance)));
    const offset = Math.PI / (params.radius * 2.2);
    const initial = -offset * (params.radius - 1) / 2;
    for (let i = 0; i < Math.floor(params.radius); i++) {
        const angle = initial + i * offset;
        const subdirection = Vector.multiply(Vector.rotate(direction, angle), distance);
        const position = subdirection.add(location);
        const targets = dimension.getEntities({ location: position, maxDistance: 1 });
        for (const target of targets) {
            if ([hitEntity.id, player.id].includes(target.id))
                continue;
            const families = target.getComponent('type_family');
            if (!families || families.hasTypeFamily('inanimate'))
                continue;
            const equippable = player.equippable;
            let reduction = 0;
            if (equippable)
                Object.values(EquipmentSlot).forEach(s => {
                    if (['Mainhand', 'Offhand'].includes(s))
                        return;
                    const item = equippable.getEquipment(s);
                    if (!item)
                        return;
                    const params = SweepMitigation.getParamsFrom(item);
                    reduction += params?.value ?? 0;
                });
            const total = Math.max(params.damage - reduction, 0);
            if (total <= 0)
                continue;
            target.applyDamage(total, {
                cause: EntityDamageCause.entityAttack,
                damagingEntity: player
            });
        }
    }
});
export default component;
