import { system, world } from "@minecraft/server";

//system.afterEvent.scriptEventReceive.subscribe(data => {
    //const {id, sourceEntity, message} = data;
    //const entities = sourceEntity.dimension.getEntities({maxDistance: 10});

//if (entities.lengh > 0) {
    //entities.forEach(entity => {
    //entity.applyDamage();
    //entity.applyKnockback();
         //})
    //}
//}

world.afterEvents.entityHurt.subscribe(ev => {
    const hurtEntity = ev.hurtEntity;
    const damageSource = ev.damageSource;
    const cause = damageSource.cause
    const damagingEntity = damageSource.damagingEntity;
    if (damagingEntity?.typeId === "fc:classic_wyvern") {
        hurtEntity.addEffect("poison", 400, { amplifier: 1, showParticles: true });
    }
});

system.afterEvents.scriptEventReceive.subscribe(ev => {
    if (ev.id !== "fc:colossus_attack") return;

    const source = ev.sourceEntity;
    if (!source) return;

    const { x: dirX, z: dirZ } = source.getViewDirection();
    const offset = 3.5;

    const center = {
        x: source.location.x + dirX * offset,
        y: source.location.y,
        z: source.location.z + dirZ * offset
    };

    const targets = source.dimension.getEntities({
        location: center,
        maxDistance: 3.5
    });

    for (const entity of targets) {
        if (entity === source) continue;

        // 🔁 Check for tags and apply specific attack behavior
        if (source.hasTag("normal_attack")) {
            entity.applyKnockback({ x: (dirX) * (1.25), z: (dirZ) * (1.25) }, 0.5);
            entity.applyDamage(8, { cause: "entityAttack" });
            entity.addEffect("slowness", 100, { amplifier: 1, showParticles: true });
        }

        else if (source.hasTag("heavy_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 0.75);
            entity.applyDamage(12, { cause: "entityAttack" });
            entity.addEffect("slowness", 200, { amplifier: 2, showParticles: true });
        }

        else if (source.hasTag("heavy_attract_attack")) {
            entity.applyKnockback({ x: (dirX) * (-1.5), z: (dirZ) * (-1.5) }, 0.5); // Pulls them toward source
            entity.applyDamage(15, { cause: "entityAttack" });
            entity.addEffect("slowness", 150, { amplifier: 1, showParticles: true });
        }

        else if (source.hasTag("super_attack")) {
            entity.applyKnockback({ x: (dirX) * (7), z: (dirZ) * (7) }, 2);
            entity.applyDamage(10, { cause: "entityAttack" });
        }

        else if (source.hasTag("tail_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 1);
            entity.applyDamage(10, { cause: "entityAttack" });
        }

        // Default fallback if no tag
        else {
            entity.applyKnockback({ x: (dirX) * (1.5), z: (dirZ) * (1.5) }, 0.5);
            entity.applyDamage(12, { cause: "entityAttack" });
            entity.addEffect("slowness", 200, { amplifier: 2, showParticles: true });
        }
    }
});

system.afterEvents.scriptEventReceive.subscribe(ev => {
    if (ev.id !== "fc:fire_drake_attack") return;

    const source = ev.sourceEntity;
    if (!source) return;

    const { x: dirX, z: dirZ } = source.getViewDirection();
    const offset = 5;

    const center = {
        x: source.location.x + dirX * offset,
        y: source.location.y,
        z: source.location.z + dirZ * offset
    };

    const targets = source.dimension.getEntities({
        location: center,
        maxDistance: 5
    });

    for (const entity of targets) {
        if (entity === source) continue;

        // 🔁 Check for tags and apply specific attack behavior
        if (source.hasTag("normal_attack")) {
            entity.applyKnockback({ x: (dirX) * (1.25), z: (dirZ) * (1.25) }, 0.5);
            entity.applyDamage(8, { cause: "entityAttack" });
            entity.addEffect("slowness", 100, { amplifier: 1, showParticles: true });
        }

        else if (source.hasTag("heavy_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 0.75);
            entity.applyDamage(12, { cause: "entityAttack" });
            entity.addEffect("slowness", 200, { amplifier: 2, showParticles: true });
        }

        else if (source.hasTag("heavy_attract_attack")) {
            entity.applyKnockback({ x: (dirX) * (-1.5), z: (dirZ) * (-1.5) }, 0.5); // Pulls them toward source
            entity.applyDamage(15, { cause: "entityAttack" });
            entity.addEffect("slowness", 150, { amplifier: 1, showParticles: true });
        }

        else if (source.hasTag("super_attack")) {
            entity.applyKnockback({ x: (dirX) * (7), z: (dirZ) * (7) }, 2);
            entity.applyDamage(10, { cause: "entityAttack" });
        }

        else if (source.hasTag("tail_attack")) {
            entity.applyKnockback({ x: (dirX) * (1.2), z: (dirZ) * (1.2) }, 0.7);
            entity.applyDamage(10, { cause: "entityAttack" });
        }

        // Default fallback if no tag
        else {
            entity.applyKnockback({ x: (dirX) * (1.5), z: (dirZ) * (1.5) }, 0.5);
            entity.applyDamage(12, { cause: "entityAttack" });
            entity.addEffect("slowness", 200, { amplifier: 2, showParticles: true });
        }
    }
});

system.afterEvents.scriptEventReceive.subscribe(ev => {
    if (ev.id !== "fc:orc_warlord_attack") return;

    const source = ev.sourceEntity;
    if (!source) return;

    const { x: dirX, z: dirZ } = source.getViewDirection();
    const offset = 3.5;

    const center = {
        x: source.location.x + dirX * offset,
        y: source.location.y,
        z: source.location.z + dirZ * offset
    };

    const targets = source.dimension.getEntities({
        location: center,
        maxDistance: 3.5
    });

    for (const entity of targets) {
        if (entity === source) continue;

        // 🔁 Check for tags and apply specific attack behavior
        if (source.hasTag("normal_attack")) {
            entity.applyKnockback({ x: (dirX) * (1.25), z: (dirZ) * (1.25) }, 0.5);
            entity.applyDamage(16, { cause: "entityAttack" });
            entity.addEffect("slowness", 100, { amplifier: 1, showParticles: true });
        }
        
        else if (source.hasTag("step_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 0.7);
            entity.applyDamage(10, { cause: "entityAttack" });
            entity.addEffect("slowness", 150, { amplifier: 1, showParticles: true });
        }
        
        else if (source.hasTag("step_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 0.7);
            entity.applyDamage(10, { cause: "entityAttack" });
            entity.addEffect("slowness", 150, { amplifier: 1, showParticles: true });
        }

        // Default fallback if no tag
        else {
            entity.applyKnockback({ x: (dirX) * (1.5), z: (dirZ) * (1.5) }, 0.5);
            entity.applyDamage(12, { cause: "entityAttack" });
            entity.addEffect("slowness", 200, { amplifier: 2, showParticles: true });
        }
    }
});

system.afterEvents.scriptEventReceive.subscribe(ev => {
    if (ev.id !== "fc:orc_warlord_shockwave_attack") return;

    const source = ev.sourceEntity;
    if (!source) return;

    const { x: dirX, z: dirZ } = source.getViewDirection();
    const offset = 6;

    const center = {
        x: source.location.x + dirX * offset,
        y: source.location.y,
        z: source.location.z + dirZ * offset
    };

    const targets = source.dimension.getEntities({
        location: center,
        maxDistance: 6
    });

    for (const entity of targets) {
        if (entity === source) continue;

        // 🔁 Check for tags and apply specific attack behavior
        if (source.hasTag("normal_attack")) {
            entity.applyKnockback({ x: (dirX) * (1.25), z: (dirZ) * (1.25) }, 0.5);
            entity.applyDamage(16, { cause: "entityAttack" });
            entity.addEffect("slowness", 100, { amplifier: 1, showParticles: true });
        }
        
        else if (source.hasTag("step_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 0.7);
            entity.applyDamage(10, { cause: "entityAttack" });
            entity.addEffect("slowness", 150, { amplifier: 1, showParticles: true });
        }
        
        else if (source.hasTag("shockwave_attack")) {
            entity.applyKnockback({ x: (dirX) * (1), z: (dirZ) * (1) }, 0.7);
            entity.applyDamage(10, { cause: "entityAttack" });
            entity.addEffect("slowness", 150, { amplifier: 1, showParticles: true });
        }

        // Default fallback if no tag
        else {
            entity.applyKnockback({ x: (dirX) * (1.5), z: (dirZ) * (1.5) }, 0.5);
            entity.applyDamage(12, { cause: "entityAttack" });
            entity.addEffect("slowness", 200, { amplifier: 2, showParticles: true });
        }
    }
});




const FIRE_STICK = "minecraft:stick";

// REPLACE THIS WITH YOUR PROJECTILE ID
const PROJECTILE = "fc:fire_breath_drakes_tamed";

// Duration in ticks
const BREATH_DURATION = 85; // 4.25 seconds

// Interval between shots
const SHOOT_INTERVAL = 2;

// Delay before shooting starts
const STARTUP_DELAY = 20; // 1.5 seconds

// Prevent spam
const cooldown = new Map();

world.beforeEvents.itemUse.subscribe((event) => {

    const player = event.source;

    if (!player || player.typeId !== "minecraft:player") return;

    const item = event.itemStack;

    if (!item || item.typeId !== FIRE_STICK) return;

    // Cooldown
    if (cooldown.has(player.id)) return;

    // Get ridden entity
    const rideComponent = player.getComponent("minecraft:riding");

    if (!rideComponent) return;

    const entity = rideComponent.entityRidingOn;

    if (!entity) return;

    // PLAY ANIMATION
    try {
        entity.runCommand("playanimation @s fire_breath_ground");
    } catch (e) {}

    cooldown.set(player.id, true);

    // Delay before actual fire starts
    system.runTimeout(() => {

        let ticks = 0;

        const runId = system.runInterval(() => {

            // Entity/player validity check
            if (!entity.isValid || !player.isValid) {
                system.clearRun(runId);
                cooldown.delete(player.id);
                return;
            }

            // Stop after duration
            if (ticks >= BREATH_DURATION) {
                system.clearRun(runId);
                cooldown.delete(player.id);
                return;
            }

            try {

                const direction = player.getViewDirection();

                const x = direction.x;
                const y = direction.y;
                const z = direction.z;

                // Spawn position
                const location = entity.location;

                const forwardOffset = 10;

                const spawnX = location.x + (x * forwardOffset);
                const spawnY = location.y + 5 + (y * forwardOffset);
                const spawnZ = location.z + (z * forwardOffset);

                // Spawn projectile directly
                const projectile = entity.dimension.spawnEntity(
                    PROJECTILE,
                    {
                        x: spawnX,
                        y: spawnY,
                        z: spawnZ
                    }
                );

                // Reset previous motion
                projectile.clearVelocity();

                // Push projectile forward
                projectile.applyImpulse({
                    x: x * 1.25,
                    y: y * 1.75,
                    z: z * 1.25
                });

            } catch (e) {}

            ticks += SHOOT_INTERVAL;

        }, SHOOT_INTERVAL);

    }, STARTUP_DELAY);

});


const CAIRN_WIGHT = "fc:cairn_wight";
const SOUL_FEEDING_PARTICLE = "fc:soul_feeding";

const SOUL_FEEDING_DAMAGE = 6;
const PARTICLE_DISTANCE = 1.2;

world.afterEvents.entityHitEntity.subscribe((event) => {
    const wight = event.damagingEntity;
    const target = event.hitEntity;

    if (wight.typeId !== CAIRN_WIGHT) return;

    // Get the direction the Cairn Wight is facing.
    const direction = wight.getViewDirection();
    const location = wight.location;

    // Put the particle in front of the Wight.
    wight.dimension.spawnParticle(
        SOUL_FEEDING_PARTICLE,
        {
            x: location.x + direction.x * PARTICLE_DISTANCE,
            y: location.y + 1.0 + direction.y * PARTICLE_DISTANCE,
            z: location.z + direction.z * PARTICLE_DISTANCE
        }
    );

    // Override damage ignores normal damage mitigation.
    try {
        target.runCommand(
            `damage @s ${SOUL_FEEDING_DAMAGE} override`
        );
    } catch (error) {
        console.warn(
            `[Cairn Wight] Failed to apply soul feeding damage: ${error}`
        );
    }
});