import { world, ItemStack, GameMode } from "@minecraft/server";

world.afterEvents.playerBreakBlock.subscribe((evd) => {
    const { player, itemStackBeforeBreak: itemUsed } = evd;

    // Ensure the item exists and the player is not in Creative mode
    if (!itemUsed || player.matches({ gameMode: GameMode.Creative })) return;

    // Check if the item has a durability component
    const durabilityComp = itemUsed.getComponent("durability");
    if (!durabilityComp) return;

    // Handle Unbreaking enchantment if the item is enchantable
    const enchantableComp = itemUsed.getComponent("enchantable");
    const unbreakingLevel = enchantableComp?.getEnchantment("unbreaking")?.level ?? 0;

    // Calculate damage chance (vanilla formula)
    const damageChance = 100 / (unbreakingLevel + 1);
    const randomRoll = Math.random() * 100;

    // Damage the item only if the random roll is within the damage chance
    if (randomRoll <= damageChance) {
        durabilityComp.damage += 1; // Apply 1 durability damage

        // Check if the item is broken
        if (durabilityComp.damage >= durabilityComp.maxDurability) {
            // Remove the item from the player's inventory and play breaking sound
            player.getComponent("equippable")?.setEquipment("Mainhand", new ItemStack("minecraft:air", 1));
            player.playSound?.("random.break", { location: player.location });
        } else {
            // Update the item in the player's inventory
            player.getComponent("equippable")?.setEquipment("Mainhand", itemUsed);
        }
    }
});
