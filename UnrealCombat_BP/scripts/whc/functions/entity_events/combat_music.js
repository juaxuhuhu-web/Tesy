import { world, system } from "@minecraft/server";

const MUSIC = "music.samurai_combat";
const COMBAT_RADIUS = 48;
const COMBAT_TIMEOUT = 160; // 8 seconds
const combatZones = [];
const playersPlayingMusic = new Set();
function isCombatant(entity) {
    if (!entity?.isValid) return false;
    return entity.matches({
        families: [
            "enemy_knight",
            "allied_knight",
            "ashen",
            "ronin"
        ]
    });
}
function addCombatZone(location) {
    for (const zone of combatZones) {
        const dx = zone.x - location.x;
        const dy = zone.y - location.y;
        const dz = zone.z - location.z;
        if (dx * dx + dy * dy + dz * dz < 100) {
            zone.lastTick = system.currentTick;
            return;
        }
    }
    combatZones.push({
        x: location.x,
        y: location.y,
        z: location.z,
        lastTick: system.currentTick
    });
}
world.afterEvents.entityHurt.subscribe((event) => {
    const attacker = event.damageSource.damagingEntity;
    const victim = event.hurtEntity;
    // Player attacking enemy
    if (
        attacker?.typeId === "minecraft:player" &&
        isCombatant(victim)
    ) {
        addCombatZone(victim.location);
    }
    // Enemy attacking player
    if (
        victim?.typeId === "minecraft:player" &&
        isCombatant(attacker)
    ) {
        addCombatZone(attacker.location);
    }

});
system.runInterval(() => {
    // Remove expired combat zones
    for (let i = combatZones.length - 1; i >= 0; i--) {
        if (
            system.currentTick - combatZones[i].lastTick >
            COMBAT_TIMEOUT
        ) {
            combatZones.splice(i, 1);
        }
    }
    for (const player of world.getPlayers()) {
        if (!player.isValid) continue;
        let inCombat = false;
        for (const zone of combatZones) {
            const dx = player.location.x - zone.x;
            const dy = player.location.y - zone.y;
            const dz = player.location.z - zone.z;
            if (
                dx * dx +
                dy * dy +
                dz * dz <=
                COMBAT_RADIUS * COMBAT_RADIUS
            ) {
                inCombat = true;
                break;
            }
        }
        const hasMusic = playersPlayingMusic.has(player.id);
        // Enter combat
        if (inCombat && !hasMusic) {
            playersPlayingMusic.add(player.id);
            player.runCommand(
                `music play ${MUSIC} 1.5 2 loop`
            );
        }
        // Leave combat
        if (!inCombat && hasMusic) {
            playersPlayingMusic.delete(player.id);
            player.runCommand(
                "music stop 5"
            );
        }

    }


}, 20);