import { world, BlockTypes, ItemStack, Player } from "@minecraft/server";

const customHoeTypeId = "fc:silver_hoe"; // Replace with your hoe's identifier

world.beforeEvents.playerInteractWithBlock.subscribe((eventData) => {
    const { player, block, blockFace, itemStack } = eventData;

    // Ensure the player is not in Creative mode
    if (player.matches({ gameMode: "creative" })) return;

    // Check if the item in hand is the custom hoe
    if (itemStack?.typeId !== customHoeTypeId) return;

    // Define blocks that can be tilled
    const tillableBlocks = [
        BlockTypes.grass,
        BlockTypes.dirt,
        BlockTypes.dirt_with_roots
    ];

    // Check if the interacted block is tillable
    if (!tillableBlocks.includes(block.type)) return;

    // Get the block's location and update it to farmland
    const blockLocation = block.location;

    // Replace the block with farmland
    block.dimension.setBlock(blockLocation, BlockTypes.farmland);

    // Play the hoeing sound
    player.playSound?.("item.hoe.till", { location: blockLocation });

    // Damage the hoe (optional)
    damageHoe(player, itemStack);
});

// Function to damage the hoe
function damageHoe(player, hoeItem) {
    const durabilityComp = hoeItem.getComponent("durability");
    if (!durabilityComp) return;

    // Reduce durability by 1
    durabilityComp.damage += 1;

    // Check if the hoe is broken
    if (durabilityComp.damage >= durabilityComp.maxDurability) {
        player.getComponent("equippable").setEquipment("Mainhand", new ItemStack("minecraft:air", 1));
        player.playSound?.("random.break", { location: player.location });
    } else {
        player.getComponent("equippable").setEquipment("Mainhand", hoeItem);
    }
}
