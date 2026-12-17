import { world } from "@minecraft/server";
import { recalculateDamage, floatingDamage, setAngleAnimation } from "./EntityManager";

world.afterEvents.entityHurt.subscribe((event) => {
    const attacker = event.damageSource.damagingEntity;
    const hurtEntity = event.hurtEntity;
    const damageAmount = event.damage;

    if (hurtEntity?.typeId === "knights:training_dummy") {
        if (attacker?.typeId === "minecraft:player") {
            const itemUsed = attacker?.getComponent("equippable")?.getEquipment("Mainhand");
            
            if (itemUsed) {
                const newDamageAmount = recalculateDamage(itemUsed, damageAmount);
                floatingDamage(hurtEntity, newDamageAmount);
            } else {
                floatingDamage(hurtEntity, damageAmount);
            }
        } else {
            floatingDamage(hurtEntity, damageAmount);
        }
        setAngleAnimation(hurtEntity, attacker);
    }
});

world.afterEvents.projectileHitEntity.subscribe((event) => {
    const attacker = event.source;
    const entityHit = event.getEntityHit().entity;
    const projectile = event.projectile;

    if (entityHit?.typeId === "knights:training_dummy" && projectile?.typeId.includes("arrow")) {
        if (attacker?.typeId === "minecraft:player") {
            attacker.playSound?.("mob.player.bow_ding");
        }
    }
});