import { world, Player, } from "@minecraft/server";

import { swordEffects } from "./on_hit_effects.js";

world.afterEvents.entityHitEntity.subscribe(
    ({ damagingEntity, hitEntity }) => {
        if (damagingEntity instanceof Player) {
            swordEffects(damagingEntity, hitEntity);
        };
    }
);