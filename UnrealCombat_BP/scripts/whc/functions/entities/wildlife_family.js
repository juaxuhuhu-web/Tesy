import { system } from "@minecraft/server";

// When a cub is hurt, instantly alert any nearby adult bears — they go
// straight to "warning" (facing/seeking) rather than waiting to notice
// the threat on their own via proximity.
system.afterEvents.scriptEventReceive.subscribe((event) => {
    if (event.id !== "knights:cub_threatened") return;

    const cub = event.sourceEntity;
    if (!cub || !cub.isValid) return;

    const dimension = cub.dimension;
    const location = cub.location;

    const mothers = dimension.getEntities({
        location: location,
        maxDistance: 16,
        families: ["bear"],
        excludeFamilies: ["bear_cub"]
    });

    for (const mother of mothers) {
        if (!mother.isValid) continue;
        mother.runCommand("event entity @s warning");
    }
});

// Deer herd alert — when any deer is hurt, nearby herd members react.
// Stags confront the threat (ram attack); does/fawns flee immediately.
// This decision is made HERE in script rather than via a BP "randomize"
// event, because randomize appears to pick a weighted-random branch
// first and only THEN check that branch's filter — meaning even with
// mutually-exclusive is_stag filters, the wrong (non-matching) branch
// can get picked and the event silently no-ops for that instance. That
// was causing stags to sometimes flee instead of confronting. Deciding
// in script guarantees correctness regardless of that behavior.
system.afterEvents.scriptEventReceive.subscribe((event) => {
    if (event.id !== "knights:deer_threatened") return;

    const victim = event.sourceEntity;
    if (!victim || !victim.isValid) return;

    const dimension = victim.dimension;
    const location = victim.location;

    const herd = dimension.getEntities({
        location: location,
        maxDistance: 14,
        families: ["deer"]
    });

    for (const deer of herd) {
        if (!deer.isValid) continue;

        let isStag = false;
        try {
            isStag = deer.getProperty("knights:is_stag") ?? false;
        } catch {}

        deer.runCommand(isStag ? "event entity @s confront" : "event entity @s flee");
    }
});
