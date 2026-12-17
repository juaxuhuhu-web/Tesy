import { world, EntityDamageCause, system, EquipmentSlot } from "@minecraft/server";

system.beforeEvents.startup.subscribe(initEvent => {
    initEvent.itemComponentRegistry.registerCustomComponent('fc:silver_extra_damage', {
        onHitEntity: e => {
            const { hitEntity } = e;
            if (hitEntity.matches({ families: ['undead'] })) {
                hitEntity.applyDamage(4, { cause: 'override' });
            }
        }
    })
})

world.afterEvents.itemUse.subscribe((data) => {
    const player = data.source;
    const inventory = player.getComponent("minecraft:inventory")?.container;

    if (!inventory) return;

    const selectedItem = player.getComponent("equippable")?.getEquipment("Mainhand");

    if (selectedItem?.typeId === "fc:spider_eggs") {
        // Summon spiders
        player.runCommand("summon fc:cave_spiderling ~2.5 ~ ~-1.5 ~ ~ fc:friendly");
        player.runCommand("summon fc:cave_spiderling ~2.5 ~ ~1.5 ~ ~ fc:friendly");
        player.runCommand("summon fc:cave_spiderling ~-2.5 ~ ~-1.5 ~ ~ fc:friendly");
        player.runCommand("summon fc:cave_spiderling ~-2.5 ~ ~1.5 ~ ~ fc:friendly");
        player.runCommand("summon fc:cave_spiderling ~ ~ ~2.5 ~ ~ fc:friendly");
        player.runCommand("summon fc:cave_spiderling ~ ~ ~-2.5 ~ ~ fc:friendly");

        // Reduce item stack by 1
        for (let i = 0; i < inventory.size; i++) {
            const item = inventory.getItem(i);
            if (item && item.typeId === "fc:spider_eggs") {
                if (item.amount > 1) {
                    item.amount--;
                    inventory.setItem(i, item);
                } else {
                    inventory.setItem(i, undefined); // Remove the item if only one left
                }
                break;
            }
        }
    }
});

world.afterEvents.entityHitEntity.subscribe(({ damagingEntity, hitEntity }) => {
    if (!damagingEntity || !damagingEntity.typeId.includes("player")) return;

    const heldItem = damagingEntity.getComponent("equippable")?.getEquipment("Mainhand");
    const dimension = hitEntity?.dimension; // Get entity's dimension
    if (!heldItem || !dimension) return; // Ensure valid item and dimension

    const hitLocation = hitEntity.location; // Get location of the hit entity

    // Silver (Silver Magic effect)
    if (heldItem.getTags().includes("fc:is_silver")) {
        if (hitEntity.matches({ families: ['undead'] })) {
            hitEntity.applyDamage(4, { cause: 'override' });

            dimension.spawnParticle("minecraft:critical_hit_emitter", {
                x: hitLocation.x,
                y: hitLocation.y + 1,
                z: hitLocation.z
            });
        }
    }
    // Swords (Bleeding effect)
    if (heldItem.getTags().includes("minecraft:is_sword")) {
        if (Math.random() <= 0.2) { // 20% chance
            if (!hitEntity.matches({ families: ['undead'] })) { // Ignore undead
                hitEntity.applyDamage(4, {
                    cause: EntityDamageCause.magic, // Simulate bleeding
                    damagingEntity: damagingEntity,
                });

                // Spawn blood effect (Adjusted Y position for better visibility)
                dimension.spawnParticle("fc:bleeding_effect", {
                    x: hitLocation.x,
                    y: hitLocation.y + 1,
                    z: hitLocation.z
                });
            }
        }
    }

    // Maces (Stun effect)
    if (heldItem.getTags().includes("minecraft:is_mace")) {
        if (Math.random() <= 0.4) { // 40% chance
            hitEntity.addEffect("slowness", 40, { amplifier: 4, showParticles: true }); // Slow movement

            // Spawn explosion effect (Adjusted Y position for impact feel)
            dimension.spawnParticle("fc:stunned_particles", {
                x: hitLocation.x,
                y: hitLocation.y + 1,
                z: hitLocation.z
            });
        }
    }
    // Axes (weakness effect)
    if (heldItem.getTags().includes("minecraft:is_axe")) {
        if (Math.random() <= 0.3) { // 30% chance
            hitEntity.addEffect("weakness", 40, { amplifier: 1, showParticles: true }); // Slow movement

            // Spawn explosion effect (Adjusted Y position for impact feel)
            dimension.spawnParticle("minecraft:critical_hit_emitter", {
                x: hitLocation.x,
                y: hitLocation.y + 1,
                z: hitLocation.z
            });
        }
    }
});

const DAMAGE_REDUCTION = 0.35; // 35% reduction
const SILVER_TAG = "fc:is_silver";

world.afterEvents.entityHurt.subscribe(data => {
    const entity = data.hurtEntity;
    const damage = data.damage;

    // Must be player with health and positive damage
    if (!entity || entity.typeId !== "minecraft:player" || !entity.getComponent("minecraft:health") || damage <= 0) return;

    const attacker = data.damageSource?.damagingEntity;
    // Only trigger on undead attacker
    if (!attacker || attacker.isValid === false || !attacker.matches({ families: ["undead"] })) return;

    const inventory = entity.getComponent("minecraft:equippable");
    if (!inventory) return;

    // Check if player is wearing at least 1 silver armor piece
    const armorSlots = [
        EquipmentSlot.Head,
        EquipmentSlot.Chest,
        EquipmentSlot.Legs,
        EquipmentSlot.Feet
    ];

    let wearingSilver = false;

    for (const slot of armorSlots) {
        const item = inventory.getEquipment(slot);
        if (item?.hasTag(SILVER_TAG)) {
            wearingSilver = true;
            break;
        }
    }

    if (!wearingSilver) return; // No silver armor, no reduction

    // Calculate mitigation
    const mitigation = damage * DAMAGE_REDUCTION;

    const health = entity.getComponent("minecraft:health");
    const maxHealth = health.effectiveMax;

    // Restore mitigated damage as health
    const restoredHealth = Math.min(health.currentValue + mitigation, maxHealth);
    health.setCurrentValue(restoredHealth);

    // Optional: debug log
    // console.warn(`💡 Silver armor reduced ${mitigation.toFixed(2)} damage from undead.`);
});



/* ===============================
   Necromancer Identifiers
================================ */
const NECRO_SCYTHE = "fc:necromancer_scythe";
const NECRO_HOOD = "fc:necromancer_hood";
const NECRO_ROBES = "fc:necromancer_robes";
const NECRO_BOOTS = "fc:necromancer_boots";

/* ===============================
   Life Drain Cooldown
================================ */
const LIFE_DRAIN_COOLDOWN_TICKS = 20 * 6; // 6 seconds
const lifeDrainCooldown = new Map(); // playerId -> lastHealTick

/* ===============================
   Helper: Count Necromancer Set
================================ */
function getNecroSetCount(player) {
    const eq = player.getComponent("equippable");
    if (!eq) return 0;

    let count = 0;
    if (eq.getEquipment(EquipmentSlot.Head)?.typeId === NECRO_HOOD) count++;
    if (eq.getEquipment(EquipmentSlot.Chest)?.typeId === NECRO_ROBES) count++;
    if (eq.getEquipment(EquipmentSlot.Feet)?.typeId === NECRO_BOOTS) count++;

    return count;
}

/* ===============================
   Necromancer Scythe Logic
================================ */
world.afterEvents.entityHitEntity.subscribe(({ damagingEntity, hitEntity }) => {
    if (!damagingEntity || damagingEntity.typeId !== "minecraft:player") return;
    if (!hitEntity || hitEntity.matches({ families: ["undead"] })) return;

    const heldItem = damagingEntity
        .getComponent("equippable")
        ?.getEquipment("Mainhand");

    if (!heldItem || heldItem.typeId !== NECRO_SCYTHE) return;

    const dimension = hitEntity.dimension;
    const hitLocation = hitEntity.location;

    /* ===============================
       Base Effect: Soul Drain Damage
    ================================ */
    hitEntity.applyDamage(3, {
        cause: EntityDamageCause.magic,
        damagingEntity
    });

    dimension.spawnParticle("minecraft:soul_particle", {
        x: hitLocation.x,
        y: hitLocation.y + 1,
        z: hitLocation.z
    });

    const setCount = getNecroSetCount(damagingEntity);

    /* ===============================
       Robes Bonus: Wither
    ================================ */
    if (setCount >= 1) {
        hitEntity.addEffect("wither", 60, {
            amplifier: 0,
            showParticles: true
        });
    }

    /* ===============================
       Full Set Bonus: Life Drain Heal (Cooldown)
    ================================ */
    if (setCount === 3) {
        const now = system.currentTick;
        const lastHeal = lifeDrainCooldown.get(damagingEntity.id) ?? 0;

        if (now - lastHeal >= LIFE_DRAIN_COOLDOWN_TICKS) {
            const health = damagingEntity.getComponent("minecraft:health");
            if (health) {
                health.setCurrentValue(
                    Math.min(health.currentValue + 4, health.effectiveMax)
                );
            }

            dimension.spawnParticle("minecraft:totem_particle", {
                x: damagingEntity.location.x,
                y: damagingEntity.location.y + 1,
                z: damagingEntity.location.z
            });

            lifeDrainCooldown.set(damagingEntity.id, now);
        }
    }
});

/* =========================================================
   WARLORD RELICS SYSTEM
========================================================= */

/* =========================================================
   CONFIG
========================================================= */

const HELMET_ID =
    "fc:warlord_helmet";

const SWORD_ID =
    "fc:warlord_sword";

/* =========================================================
   HELPERS
========================================================= */

function hasHelmet(player) {

    try {

        const equipment =
            player.getComponent(
                "minecraft:equippable"
            );

        if (!equipment) return false;

        const helmet =
            equipment.getEquipment(
                EquipmentSlot.Head
            );

        if (!helmet) return false;

        return (
            helmet.typeId === HELMET_ID
        );

    } catch (e) {

        return false;
    }
}

function getHeldItem(player) {

    try {

        const inventory =
            player.getComponent(
                "minecraft:inventory"
            )?.container;

        if (!inventory) return null;

        return inventory.getItem(
            player.selectedSlotIndex
        );

    } catch (e) {

        return null;
    }
}

function isHoldingSword(player) {

    const item =
        getHeldItem(player);

    if (!item) return false;

    return item.typeId === SWORD_ID;
}

/* =========================================================
   AURA OF FEAR
   Family-Based System
========================================================= */



/* =========================================================
   ORC ALLIANCE
========================================================= */

/* =========================================================
   WARLORD SWORD
========================================================= */

world.afterEvents.entityHitEntity.subscribe((event) => {

    const attacker =
        event.damagingEntity;

    const victim =
        event.hitEntity;

    if (!attacker) return;

    if (
        attacker.typeId !==
        "minecraft:player"
    ) return;

    if (
        !isHoldingSword(attacker)
    ) return;

    /* =========================
       BLOODRAGE
    ========================= */

    if (
        Math.random() < 0.18
    ) {

        try {

            attacker.addEffect(

                "strength",

                80,

                {
                    amplifier: 0,
                    showParticles: true
                }
            );

            attacker.dimension.spawnParticle(

                "minecraft:lava_particle",

                victim.location
            );

            attacker.playSound?.(
                "mob.evocation_illager.prepare_attack"
            );

        } catch (e) { }
    }

    /* =========================
       MINOR HEAL
    ========================= */

    if (
        Math.random() < 0.10
    ) {

        try {

            attacker.addEffect(

                "regeneration",

                40,

                {
                    amplifier: 0,
                    showParticles: false
                }
            );

        } catch (e) { }
    }
});

/* =========================================================
   EXECUTION EFFECT
========================================================= */

world.afterEvents.entityDie.subscribe((event) => {

    const dead =
        event.deadEntity; if (!dead || dead.isValid === false) return;

    const killer =
        event.damageSource
            ?.damagingEntity;

    if (!killer) return;

    if (
        killer.typeId !==
        "minecraft:player"
    ) return;

    if (
        !isHoldingSword(killer)
    ) return;

    /* =========================
       MOMENTUM BUFF
    ========================= */

    try {

        killer.addEffect(

            "speed",

            60,

            {
                amplifier: 0,
                showParticles: false
            }
        );

        killer.dimension.spawnParticle(

            "fc:bleeding_effect",

            dead.location
        );

        killer.playSound?.(
            "mob.evocation_illager.prepare_attack"
        );

    } catch (e) { }
});



/* =========================================================
   ADVENTURER LIGHT ARMOR
   =========================================================
   
   FULL SET BONUS:
   - Speed I
   - Jump Boost I

   The armor is intended to be a mobility/exploration set,
   rather than a stronger alternative to diamond/netherite.
   ========================================================= */


/* =========================================================
   ARMOR IDENTIFIERS
   ========================================================= */

// Chest
const ADVENTURER_CHEST =
    "fc:adventurer_light_armor_chest";

// Legs
const ADVENTURER_LEGS =
    new Set([
        "fc:adventurer_light_armor_gray_leggings",
        "fc:adventurer_light_armor_blue_leggings",
        "fc:adventurer_light_armor_yellow_leggings",
        "fc:adventurer_light_armor_green_leggings",
        "fc:adventurer_light_armor_red_leggings",
        "fc:adventurer_light_armor_black_leggings"
    ]);

// Boots
const ADVENTURER_BOOTS =
    "fc:adventurer_light_armor_boots";

// Head
const ADVENTURER_HEADS =
    new Set([
        "fc:adventurer_light_armor_gray_hood",
        "fc:adventurer_light_armor_blue_hood",
        "fc:adventurer_light_armor_yellow_hood",
        "fc:adventurer_light_armor_green_hood",
        "fc:adventurer_light_armor_red_hood",
        "fc:adventurer_light_armor_black_hood"
    ]);


/* =========================================================
   CHECK FULL ADVENTURER SET
   ========================================================= */

function hasCompleteAdventurerSet(player) {

    const equipment =
        player.getComponent("minecraft:equippable");

    if (!equipment) return false;

    const head =
        equipment.getEquipment(EquipmentSlot.Head);

    const chest =
        equipment.getEquipment(EquipmentSlot.Chest);

    const legs =
        equipment.getEquipment(EquipmentSlot.Legs);

    const boots =
        equipment.getEquipment(EquipmentSlot.Feet);

    if (!head || !ADVENTURER_HEADS.has(head.typeId)) {
        return false;
    }

    if (!chest || chest.typeId !== ADVENTURER_CHEST) {
        return false;
    }

    if (!legs || !ADVENTURER_LEGS.has(legs.typeId)) {
        return false;
    }

    if (!boots || boots.typeId !== ADVENTURER_BOOTS) {
        return false;
    }

    return true;
}



/* =========================================================
   EFFECT SETTINGS
   ========================================================= */

const EFFECT_DURATION = 80; // 4 seconds

const SPEED_AMPLIFIER = 0;  // Speed I
const JUMP_AMPLIFIER = 0;   // Jump Boost I



/* =========================================================
   APPLY SET BONUS
   ========================================================= */

system.runInterval(() => {

    for (const player of world.getPlayers()) {

        if (!hasHelmet(player)) continue;

        const nearby =
            player.dimension.getEntities({

                location:
                    player.location,

                maxDistance: 16

            });

        for (const entity of nearby) {

            if (!entity?.isValid) continue;

            if (
                entity.id === player.id
            ) continue;

            try {

                const families =
                    entity.getComponent(
                        "minecraft:type_family"
                    );

                if (!families) continue;

                const values =
                    families.componentGroups ??
                    families.familyTypes ??
                    [];

                /* =========================
                   ORCS RESPECT WARLORD
                ========================= */

                if (
                    values.includes("orc")
                ) {

                    if (
                        Math.random() < 0.35
                    ) {

                        entity.addEffect(

                            "weakness",

                            60,

                            {
                                amplifier: 0,
                                showParticles: false
                            }
                        );
                    }

                    continue;
                }

                /* =========================
                   UNDEAD FEAR
                ========================= */

                if (
                    values.includes("undead")
                ) {

                    entity.addEffect(

                        "weakness",

                        80,

                        {
                            amplifier: 0,
                            showParticles: false
                        }
                    );

                    if (
                        Math.random() < 0.3
                    ) {

                        entity.addEffect(

                            "slowness",

                            40,

                            {
                                amplifier: 0,
                                showParticles: false
                            }
                        );
                    }
                }

            } catch (e) {}
        }
    }

    for (const player of world.getPlayers()) {

        try {

            if (!hasCompleteAdventurerSet(player)) {
                continue;
            }


            /* =========================
               SWIFTNESS
            ========================= */

            player.addEffect(
                "speed",
                EFFECT_DURATION,
                {
                    amplifier: SPEED_AMPLIFIER,
                    showParticles: false
                }
            );


            /* =========================
               LIGHT FOOTED
            ========================= */

            player.addEffect(
                "jump_boost",
                EFFECT_DURATION,
                {
                    amplifier: JUMP_AMPLIFIER,
                    showParticles: false
                }
            );

        } catch (error) {
            // Ignore invalid players/entities.
        }
    }

}, 40); // Check every 2 seconds