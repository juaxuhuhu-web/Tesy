import { world, system } from "@minecraft/server";

// Define main item and offhand tome effects
const available_items = new Set(["fc:necromancer_scythe"]);
const cooldowns = new Map(); // Stores player cooldowns

const tomeActions = {
    "fc:nekros_colossus_tome": (player, location) => {
        if (isOnCooldown(player, "nekros_colossus")) return;
        startCooldown(player, "nekros_colossus", 60);
        summonEntity(player, "fc:nekros_colossus", { x: location.x + 2, y: location.y, z: location.z }, "conjured_friendly"); // Ensure event is passed
    },
    "fc:ochi_nekros_tome": (player, location) => {
        if (isOnCooldown(player, "ochi_nekros")) return;
        startCooldown(player, "ochi_nekros", 45);
        summonEntity(player, "fc:ochi_nekros", { x: location.x + 1, y: location.y, z: location.z }, "fc:friendly");
        summonEntity(player, "fc:ochi_nekros", { x: location.x, y: location.y, z: location.z + 1 }, "fc:friendly");
        summonEntity(player, "fc:ochi_nekros", { x: location.x - 1, y: location.y, z: location.z }, "fc:friendly");
        summonEntity(player, "fc:ochi_nekros", { x: location.x, y: location.y, z: location.z - 1 }, "fc:friendly");
    },
};

// **FIXED**: Now correctly applies the event
function summonEntity(player, entityType, location, event) {
    try {
        const dimension = player.dimension;
        const entity = dimension.spawnEntity(entityType, location);
        system.run(() => {
            entity.setRotation(player.getRotation());
            if (event) entity.triggerEvent(event); // **Apply the event after spawning**
        });
    } catch (error) {
        console.warn(`Error summoning ${entityType}: ${error}`);
    }
}

// Cooldown Functions
function isOnCooldown(player, spell) {
    const cooldown = cooldowns.get(player.id)?.[spell];
    if (cooldown && Date.now() < cooldown) {
        player.sendMessage(`§cI need to rest!`);
        return true;
    }
    return false;
}

function startCooldown(player, spell, duration) {
    if (!cooldowns.has(player.id)) cooldowns.set(player.id, {});
    cooldowns.get(player.id)[spell] = Date.now() + duration * 1000;
}

// Main event handling for item use
world.afterEvents.itemUse.subscribe((event) => {
    const player = event.source;
    if (!player || !player.hasComponent("equippable")) return;

    const mainHandItem = player.getComponent("equippable").getEquipment("Mainhand");
    const offhandItem = player.getComponent("equippable").getEquipment("Offhand");

    if (!mainHandItem || !available_items.has(mainHandItem.typeId)) return;

    const { x, y, z } = player.location;

    if (player.isSneaking) {
        // Sneaking: Check offhand item and execute its action
        if (offhandItem && tomeActions[offhandItem.typeId]) {
            tomeActions[offhandItem.typeId](player, { x, y, z });
        } else {
            player.sendMessage("This is not a magic tome, you fool!");
        }
    } else {
        // Not Sneaking: Default necromancer attack with cooldown
        if (isOnCooldown(player, "necromancer_fangs")) return;
        startCooldown(player, "necromancer_fangs", 8);
        summonEntity(player, "fc:necromancer_player_fangs", { x: x + 1.5, y, z });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x - 1.5, y, z });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x + 3.5, y, z });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x - 3.5, y, z });
        summonEntity(player, "fc:necromancer_player_fangs", { x, y, z: z + 1.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x + 1.5, y, z: z + 1.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x - 1.5, y, z: z - 1.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x - 1.5, y, z: z + 1.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x, y, z: z + 1.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x: x + 1.5, y, z: z - 1.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x, y, z: z + 3.5 });
        summonEntity(player, "fc:necromancer_player_fangs", { x, y, z: z - 3.5 });
    }
});
