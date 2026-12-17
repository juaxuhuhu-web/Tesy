import { system } from "@minecraft/server";
import { randomFloat, clampNumber, relativeDirection, angleToDegrees } from "../utils/utils";

export function recalculateDamage(item, amount) {
    if (!amount || amount < 0.0) return;
    const SmiteLevel = item.getComponent("enchantable")?.getEnchantment("smite")?.level;
    const BaneOfArthropodsLevel = item.getComponent("enchantable")?.getEnchantment("bane_of_arthropods")?.level;

    if (SmiteLevel) {
        return amount += 2 * SmiteLevel;
    } else if (BaneOfArthropodsLevel) {
        return amount += 2.5 * BaneOfArthropodsLevel;
    } else {
        return amount;
    }
};


export function floatingDamage(entity, amount) {
    if (!entity || !amount || amount <= 0.0) return;
    const dimension = entity.dimension;
    const location = {
      x: entity.location.x + randomFloat(-0.3, 0.3),
      y: entity.location.y + randomFloat(0.4, 0.9),
      z: entity.location.z + randomFloat(-0.3, 0.3)
    };
    const totalDamage = amount.toFixed(1);
    const newEntity = dimension.spawnEntity("knights:damage_indicator", { x: location.x, y: location.y, z: location.z });
    newEntity.nameTag = totalDamage;
};

function getHurtAngle(hurtEntity, entity) {
    if (entity !== undefined) {
        const getDirection = relativeDirection(hurtEntity.location, entity.location);
        const yaw = hurtEntity.getRotation().y;
        const dx = getDirection.x;
        const dz = getDirection.z;

        return (angleToDegrees(Math.atan2(dz, dx)) - yaw + 360) % 360;
    } else {
        return undefined;
    }
};

export function setAngleAnimation(entity, attacker) {
    const hurtAngle = getHurtAngle(entity, attacker);

    if (hurtAngle !== undefined) {
        entity?.setProperty("trainingdummy:hurt_direction", "undefined");
        system.runTimeout(() => {
            if (hurtAngle >= 337.5 || hurtAngle < 22.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "right");
            } else if (hurtAngle >= 22.5 && hurtAngle < 67.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "back_right");
            } else if (hurtAngle >= 67.5 && hurtAngle < 112.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "back");
            } else if (hurtAngle >= 112.5 && hurtAngle < 157.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "back_left");
            } else if (hurtAngle >= 157.5 && hurtAngle < 202.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "left");
            } else if (hurtAngle >= 202.5 && hurtAngle < 247.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "front_left");
            } else if (hurtAngle >= 247.5 && hurtAngle < 292.5) {
                entity?.setProperty("trainingdummy:hurt_direction", "front");
            } else {
                entity?.setProperty("trainingdummy:hurt_direction", "front_right");
            }
        }, 1);
    } else {
        entity?.triggerEvent("on_hurt_entity");
    }
};