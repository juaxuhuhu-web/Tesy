import { world, system } from "@minecraft/server";

system.afterEvents.scriptEventReceive.subscribe((fire) => {
    const { id, sourceEntity } = fire;

    // this was previously unconditional — every scriptevent in the pack
    // (mount spawning, oni stomp, ronin ambush, etc.) was setting the
    // nearest entity on fire as a side effect. Properly gated now.
    if (id !== "knights:flaming_hit") return;
    if (!sourceEntity || !sourceEntity.isValid) return;

    const entity = sourceEntity.dimension.getEntities({
        closest: 1,
        location: sourceEntity.location,
        excludeTypes: ["knights:rogue_hit", "knights:rogue_swordsman", "knights:rogue_spinning"]
    });

    for (const e of entity) {
        e.setOnFire(3, false);
    }
});
