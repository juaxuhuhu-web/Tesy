import { system } from "@minecraft/server";

// Remounting after combat is handled by minecraft:behavior.find_mount
// on the entity itself (it walks back to a nearby horse organically) —
// this script only handles the initial spawn-already-mounted sequence
// for new patrol captains, which still needs to be instant.
system.afterEvents.scriptEventReceive.subscribe((event) => {

    if (event.id !== "knights:spawn_mounted_samurai") return;

    const source = event.sourceEntity;
    if (!source || !source.isValid) return;

    const dimension = source.dimension;
    const location = source.location;

    // unique pairing tag so this captain's horse can be told apart from
    // other captains' horses if ever needed
    const pairTag = "mount_of_" + source.id;

    // Spawn the horse at the captain's location
    const horse = dimension.spawnEntity(
        "knights:war_horse",
        location
    );

    horse.addTag("mounted_horse");
    horse.addTag(pairTag);
    source.addTag("mounted_samurai");
    source.addTag(pairTag);

    const setup = () => {
        if (!horse.isValid || !source.isValid) return;

        // Tame it (needed so it accepts a saddle) — horse_tamed's
        // rideable family_types includes the knight factions too,
        // so this doesn't block non-player riders from mounting
        horse.runCommand("event entity @s minecraft:on_tame");

        // Saddle it
        horse.runCommand("replaceitem entity @s slot.saddle 0 saddle");

        // Mount the captain that triggered this event — not a new rider
        source.runCommand(
            `ride @s start_riding @e[type=knights:war_horse,tag=${pairTag},c=1,r=3] teleport_rider`
        );
    };

    // A freshly spawned horse (770+ lines of component groups, age/tame
    // state, etc.) can take more than one tick to fully settle before
    // it reliably accepts commands — running this once at 5 ticks with
    // a second safety-net pass at 20 ticks in case the first still races
    system.runTimeout(setup, 5);
    system.runTimeout(setup, 20);

});
