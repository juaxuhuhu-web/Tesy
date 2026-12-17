import { world, system, BlockPermutation } from "@minecraft/server";

const SPAWNER_BLOCK = "fc:spider_nest_closed";
const CUSTOM_ENTITY = "fc:cave_spiderling";
const SPAWN_RADIUS = 2;
const SPAWN_COUNT = 5;
const MIN_Y = -62;
const MAX_Y = 319;
const SAFE_TAG = "SafeTest";
const WARNING_MESSAGE = "Entity Has Spawned";

system.runInterval(() => {
  for (const player of world.getPlayers()) {
    if (player.isSneaking) continue;
    if (player.hasTag(SAFE_TAG)) continue;

    const { x: px, y: py, z: pz } = player.location;
    const dimension = player.dimension;

    const minY = Math.max(py - SPAWN_RADIUS, MIN_Y);
    const maxY = Math.min(py + SPAWN_RADIUS, MAX_Y);

    let entitySpawned = false;

    for (let x = Math.floor(px - SPAWN_RADIUS); x <= Math.ceil(px + SPAWN_RADIUS); x++) {
      for (let z = Math.floor(pz - SPAWN_RADIUS); z <= Math.ceil(pz + SPAWN_RADIUS); z++) {
        for (let y = minY; y <= maxY; y++) {
          try {
            const block = dimension.getBlock({ x, y, z });
            if (block?.typeId === SPAWNER_BLOCK) {
              for (let i = 0; i < SPAWN_COUNT; i++) {
                dimension.spawnEntity(CUSTOM_ENTITY, {
                  x,
                  y: y + Math.random() + 0.5,
                  z,
                });
              }

              dimension.runCommand(`setblock ${x} ${y} ${z} fc:spider_nest_opened`);

              entitySpawned = true;
            }
          } catch (error) {
            console.warn(`Error at (${x}, ${y}, ${z}): ${error}`);
          }
        }
      }
    }
  }
}, 20);





// Map of dummy → entity
const STRUCTURE_DUMMIES = {
  "fc:wild_orc_dummy": "fc:wild_orc",
  "fc:orc_berserker_dummy": "fc:orc_berserker",
  "fc:orc_ringleader_dummy": "fc:orc_ringleader",
  "fc:fc_warg_dummy": "fc:fc_warg",
  "fc:snagarc_dummy": "fc:snagarc",
  "fc:fc_cave_spider_matriarch_dummy": "fc:fc_cave_spider_matriarch",
  "fc:fc_bandit_dummy": "uc:bandit"
};

system.beforeEvents.startup.subscribe((event) => {
  const registry = event.blockComponentRegistry;

  registry.registerCustomComponent(
    "fc:structure_dummy_logic",
    {
      onTick(e) {
        const block = e.block;
        if (!block) return;

        const entityId = STRUCTURE_DUMMIES[block.typeId];
        if (!entityId) return;

        // DEV WORLD CHECK
        const devPlayers = world.getPlayers({
          tags: ["fc:dev_world"]
        });
        if (devPlayers.length > 0) return;

        const dim = block.dimension;
        const { x, y, z } = block.location;

        dim.spawnEntity(entityId, {
          x: x + 0.5,
          y: y + 1,
          z: z + 0.5
        });

        // Remove dummy block after spawn
        block.setPermutation(
          BlockPermutation.resolve("minecraft:air")
        );
      }
    }
  );
});


const HATCH_STAGE = "fc:hatch_stage";

const MAX_STAGE = 10;

// The block ticks once every 20 ticks = approximately once per second.
// 10 stages therefore gives a 10-second incubation in this example.
const HATCH_TIME = 1;

export const wyvernEggComponent = {
  onTick(event) {
    const { block } = event;
    const stage = block.permutation.getState(HATCH_STAGE);

    // Egg has finished incubating.
    if (stage >= MAX_STAGE) {
      const { x, y, z } = block.location;
      const dimension = block.dimension;

      // Hatch particles
      dimension.spawnParticle(
        "minecraft:villager_happy",
        {
          x: x + 0.5,
          y: y + 0.7,
          z: z + 0.5
        }
      );

      // Spawn the Wyvern above the egg.
      const wyvern = dimension.spawnEntity(
        "fc:fc_wyvern",
        {
          x: block.location.x + 0.5,
          y: block.location.y + 1,
          z: block.location.z + 0.5
        }
      );

      wyvern.triggerEvent("fc:become_baby");

      // Remove the egg.
      block.setPermutation(
        BlockPermutation.resolve("minecraft:air")
      );

      return;
    }

    // Advance incubation.
    const nextStage = stage + 1;

    block.setPermutation(
      block.permutation.withState(
        HATCH_STAGE,
        nextStage
      )
    );

    // Egg center.
    const particleLocation = {
      x: block.location.x + 0.5,
      y: block.location.y + 0.6,
      z: block.location.z + 0.5
    };

    // Small smoke effect while incubating.
    block.dimension.spawnParticle(
      "minecraft:villager_happy",
      particleLocation
    );

    // Occasional flame/heat particle.
    if (nextStage % 2 === 0) {
      block.dimension.spawnParticle(
        "minecraft:villager_happy",
        {
          x: particleLocation.x,
          y: particleLocation.y + 0.15,
          z: particleLocation.z
        }
      );
    }

    // More intense effect during the final stages.
    if (nextStage >= 7) {
      block.dimension.spawnParticle(
        "minecraft:villager_happy",
        {
          x: particleLocation.x + 0.15,
          y: particleLocation.y + 0.1,
          z: particleLocation.z
        }
      );

      block.dimension.spawnParticle(
        "minecraft:villager_happy",
        {
          x: particleLocation.x - 0.15,
          y: particleLocation.y + 0.1,
          z: particleLocation.z
        }
      );
    }
  }
};