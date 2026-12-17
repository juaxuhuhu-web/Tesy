import { world, system, BlockPermutation } from "@minecraft/server";

const LOWER = "knights:pampas_grass_tall";
const UPPER = "knights:pampas_grass_tall";

world.afterEvents.playerPlaceBlock.subscribe((event) => {
  const { block, dimension } = event;
  if (block.typeId !== LOWER) return;
  if (block.permutation.getState("knights:half") !== "lower") return;

  const above = block.above();
  if (!above || !above.isAir) {
    dimension.getBlock(block.location).setType("minecraft:air");
    dimension.spawnItem({ typeId: "knights:pampas_grass_tall_item", amount: 1 }, block.location);
    return;
  }

  above.setPermutation(
    BlockPermutation.resolve(UPPER, { "knights:half": "upper" })
  );
});

world.beforeEvents.playerBreakBlock.subscribe((event) => {
  const { block, dimension } = event;
  if (block.typeId !== LOWER && block.typeId !== UPPER) return;

  const half = block.permutation.getState("knights:half");
  const pair = half === "lower" ? block.above() : block.below();

  if (pair && pair.typeId === LOWER && pair.permutation.getState("knights:half") !== half) {
    system.run(() => {
      dimension.getBlock(pair.location).setType("minecraft:air");
    });
  }
});
