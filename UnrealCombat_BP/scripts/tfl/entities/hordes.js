import {
    world,
    system,
    EquipmentSlot
} from "@minecraft/server";

/* =========================================================
   ORC HORDE SYSTEM
   Persistent + Optimized Version
   Minecraft Bedrock Script API
========================================================= */

/* =========================================================
   CONFIG
========================================================= */

/* =========================================================
   CONFIG
========================================================= */

const DEBUG = true;

/* =========================
   PERFORMANCE
========================= */

const SCAN_INTERVAL = 80;
const WORLD_LOOP_INTERVAL = 1200;

/* =========================
   RAID SETTINGS
========================= */

const RAID_COOLDOWN = 7200;

// 10 minutes
const AMBUSH_COOLDOWN = 12000;

// 20 minutes
const PATROL_COOLDOWN = 24000;

/* =========================
   RANDOM EVENT CHANCES
========================= */

// Checked once every WORLD_LOOP_INTERVAL.
// 0.015 = 1.5%
const PATROL_CHANCE = 0.015;

// 0.0075 = 0.75%
const AMBUSH_CHANCE = 0.0075;

/* =========================
   SPAWN LOCATION SETTINGS
========================= */

// Maximum number of random locations checked before
// giving up on spawning the event.
const GRASS_LOCATION_ATTEMPTS = 8;

// Patrol distance from player.
const PATROL_MIN_DISTANCE = 50;
const PATROL_MAX_DISTANCE = 90;

// Ambush distance from player.
const AMBUSH_MIN_DISTANCE = 18;
const AMBUSH_MAX_DISTANCE = 30;

/* =========================
   RAID SETTINGS
========================= */


/* =========================
   DYNAMIC PROPERTY KEYS
========================= */

const DP_AGGRESSION = "fc:aggression";
const DP_LAST_RAID = "fc:last_raid";
const DP_LAST_AMBUSH = "fc:last_ambush";
const INIT_TAG = "fc:configured";
const DP_LAST_PATROL = "fc:last_patrol";

/* =========================================================
   VALID HORDE ENTITIES
========================================================= */

const VALID_ENTITIES = [

    "fc:wild_orc",
    "fc:orc_berserker",
    "fc:orc_ringleader",
    "fc:orc_warlord",
    "fc:fc_warg",
    "fc:snagarc",
    "fc:fc_fire_drake"

];

/* =========================================================
   UNITS
========================================================= */

const AMBUSH_UNITS = [

    "fc:wild_orc",
    "fc:snagarc",
    "fc:fc_warg"

];

const RAID_UNITS = [

    "fc:wild_orc",
    "fc:orc_berserker",
    "fc:snagarc",
    "fc:fc_warg"

];

const PATROL_UNITS = [

    "fc:wild_orc",
    "fc:snagarc"

];

/* =========================================================
   HELPERS
========================================================= */


/* =========================================================
   GRASS SPAWN LOCATION
========================================================= */

function findGrassSpawnPosition(
    dimension,
    base,
    minDistance,
    maxDistance,
    attempts = GRASS_LOCATION_ATTEMPTS
) {

    for (let attempt = 0; attempt < attempts; attempt++) {

        const angle =
            Math.random() *
            Math.PI * 2;

        const distance =
            randomBetween(
                minDistance,
                maxDistance
            );

        const x =
            base.x +
            Math.cos(angle) * distance;

        const z =
            base.z +
            Math.sin(angle) * distance;

        const y =
            findGround(
                dimension,
                x,
                base.y + 50,
                z
            );

        const ground =
            dimension.getBlock({
                x: Math.floor(x),
                y: y - 1,
                z: Math.floor(z)
            });

        if (!ground) continue;

        // Only allow natural grass blocks.
        if (
            ground.typeId !==
            "minecraft:grass_block"
        ) {
            continue;
        }

        // Make sure the entity has room to spawn.
        const feet =
            dimension.getBlock({
                x: Math.floor(x),
                y: y,
                z: Math.floor(z)
            });

        const head =
            dimension.getBlock({
                x: Math.floor(x),
                y: y + 1,
                z: Math.floor(z)
            });

        if (!feet || !head) continue;

        if (
            feet.typeId !== "minecraft:air" ||
            head.typeId !== "minecraft:air"
        ) {
            continue;
        }

        return {
            x: Math.floor(x) + 0.5,
            y: y,
            z: Math.floor(z) + 0.5
        };
    }

    return undefined;
}

function getLastPatrol(player) {

    return getNumberDP(
        player,
        DP_LAST_PATROL,
        0
    );
}

function setLastPatrol(
    player,
    value
) {

    setNumberDP(
        player,
        DP_LAST_PATROL,
        value
    );
}

function randomBetween(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

function randomChoice(array) {

    return array[
        Math.floor(
            Math.random() * array.length
        )
    ];
}

function isValidOrc(entity) {

    return VALID_ENTITIES.includes(
        entity.typeId
    );
}

/* =========================================================
   DYNAMIC PROPERTY HELPERS
========================================================= */

function getNumberDP(
    player,
    key,
    fallback = 0
) {

    const value =
        player.getDynamicProperty(key);

    return typeof value === "number"
        ? value
        : fallback;
}

function setNumberDP(
    player,
    key,
    value
) {

    player.setDynamicProperty(
        key,
        value
    );
}

function getAggression(player) {

    return getNumberDP(
        player,
        DP_AGGRESSION,
        0
    );
}

function setAggression(
    player,
    value
) {

    setNumberDP(
        player,
        DP_AGGRESSION,
        value
    );
}

function getLastRaid(player) {

    return getNumberDP(
        player,
        DP_LAST_RAID,
        0
    );
}

function setLastRaid(
    player,
    value
) {

    setNumberDP(
        player,
        DP_LAST_RAID,
        value
    );
}

function getLastAmbush(player) {

    return getNumberDP(
        player,
        DP_LAST_AMBUSH,
        0
    );
}

function setLastAmbush(
    player,
    value
) {

    setNumberDP(
        player,
        DP_LAST_AMBUSH,
        value
    );
}

/* =========================================================
   GROUND DETECTION
========================================================= */

function findGround(
    dimension,
    x,
    startY,
    z
) {

    for (let y = startY; y > -64; y--) {

        const block =
            dimension.getBlock({

                x: Math.floor(x),
                y: Math.floor(y),
                z: Math.floor(z)

            });

        if (!block) continue;

        if (
            block.typeId !==
            "minecraft:air"
        ) {

            return y + 1;
        }
    }

    return startY;
}

/* =========================================================
   ENTITY CONFIGURATION
========================================================= */

function configureEntity(
    entity,
    mode
) {

    if (!entity?.isValid) return;

    switch (mode) {

        case "patrol":

            entity.addTag("patrol");

        break;

        case "ambush":

            entity.addTag("ambush");
            entity.addTag("hunter");

            entity.nameTag =
                "§6AMBUSH";

        break;

        case "raid":

            entity.addTag("raid");
            entity.addTag("hunter");
            entity.addTag("horde");

            entity.nameTag =
                "§cHORDE";

        break;

        case "warlord":

            entity.addTag("raid");
            entity.addTag("hunter");
            entity.addTag("boss");
            entity.addTag("warlord");

            entity.nameTag =
                "§4WARLORD";

        break;
    }

    applyState(entity);
}

/* =========================================================
   APPLY STATES
========================================================= */

function applyState(entity) {

    if (!entity?.isValid) return;

    // Already initialized
    if (entity.hasTag("fc:configured")) return;

    entity.addTag("fc:configured");

    try {

        if (entity.hasTag("patrol")) {

            entity.triggerEvent("fc:set_patrol");
            return;
        }

        if (entity.hasTag("ambush")) {

            entity.triggerEvent("fc:set_ambush");
            return;
        }

        if (entity.hasTag("warlord")) {

            entity.triggerEvent("fc:set_warlord");
            return;
        }

        if (
            entity.hasTag("raid") &&
            !entity.hasTag("boss")
        ) {

            entity.triggerEvent("fc:set_raid");
            return;
        }

    } catch (e) {

        if (DEBUG) {
            console.warn(`Failed applying state to ${entity.typeId}`);
        }
    }
}

/* =========================================================
   PASSIVE SCANNER
========================================================= */

system.runInterval(() => {

    for (const player of world.getPlayers()) {

        const nearby =
            player.dimension.getEntities({

                location:
                    player.location,

                maxDistance: 128,

                excludeTypes: [
                    "minecraft:item",
                    "minecraft:xp_orb"
                ]

            });

        for (const entity of nearby) {

            if (!entity?.isValid) continue;

            if (!isValidOrc(entity)) continue;

            applyState(entity);
        }
    }

}, SCAN_INTERVAL);

/* =========================================================
   ENTITY SPAWNING
========================================================= */

function spawnConfiguredEntity(
    entityId,
    dimension,
    location,
    mode
) {

    try {

        const entity =
            dimension.spawnEntity(
                entityId,
                location
            );

        configureEntity(
            entity,
            mode
        );

        return entity;

    } catch (e) {

        if (DEBUG) {

            console.warn(
                `Failed spawning ${entityId}`
            );
        }
    }
}

/* =========================================================
   ATMOSPHERE
========================================================= */

function playRaidHorn(player) {

    try {

        player.runCommand(
            "playsound raid.horn @a[r=128]"
        );

    } catch (e) {}
}

function startStorm() {

    try {

        world
            .getDimension("overworld")
            .runCommand(
                "weather thunder"
            );

    } catch (e) {}
}

/* =========================================================
   PATROLS
========================================================= */

function spawnPatrol(player) {

    const dimension =
        player.dimension;

    const base =
        player.location;

    const amount =
        randomBetween(2, 5);

    let spawned = 0;

    for (let i = 0; i < amount; i++) {

        const location =
            findGrassSpawnPosition(
                dimension,
                base,
                PATROL_MIN_DISTANCE,
                PATROL_MAX_DISTANCE
            );

        // No suitable grass location.
        if (!location) continue;

        spawnConfiguredEntity(

            randomChoice(
                PATROL_UNITS
            ),

            dimension,

            location,

            "patrol"
        );

        spawned++;
    }

    // Don't announce a patrol that couldn't spawn.
    if (spawned <= 0) return;

    setLastPatrol(
        player,
        system.currentTick
    );

    player.onScreenDisplay
        .setActionBar(
            "§7Movement appears in the distance..."
        );
}

/* =========================================================
   AMBUSH
========================================================= */

function startAmbush(player) {

    const current =
        system.currentTick;

    const lastAmbush =
        getLastAmbush(player);

    if (
        current - lastAmbush <
        AMBUSH_COOLDOWN
    ) return;

    const dimension =
        player.dimension;

    const base =
        player.location;

    // Find a suitable grass location before starting
    // the ambush warning.
    const spawnLocation =
        findGrassSpawnPosition(
            dimension,
            base,
            AMBUSH_MIN_DISTANCE,
            AMBUSH_MAX_DISTANCE
        );

    if (!spawnLocation) return;

    setLastAmbush(
        player,
        current
    );

    player.onScreenDisplay
        .setActionBar(
            "§6You feel watched..."
        );

    try {

        player.runCommand(
            "playsound mob.wolf.growl @a[r=48]"
        );

    } catch (e) {}

    system.runTimeout(() => {

        const amount =
            randomBetween(3, 6);

        for (let i = 0; i < amount; i++) {

            const location =
                findGrassSpawnPosition(
                    dimension,
                    base,
                    AMBUSH_MIN_DISTANCE,
                    AMBUSH_MAX_DISTANCE
                );

            if (!location) continue;

            spawnConfiguredEntity(

                randomChoice(
                    AMBUSH_UNITS
                ),

                dimension,

                location,

                "ambush"
            );
        }

        player.sendMessage(
            "§6An ambush emerges nearby."
        );

    }, 120);
}

/* =========================================================
   RAID WAVE
========================================================= */

function spawnRaidWave(
    player,
    amount
) {

    const dimension =
        player.dimension;

    const base =
        player.location;

    for (let i = 0; i < amount; i++) {

        const angle =
            Math.random() *
            Math.PI * 2;

        const distance =
            randomBetween(45, 90);

        const x =
            base.x +
            Math.cos(angle) * distance;

        const z =
            base.z +
            Math.sin(angle) * distance;

        const y =
            findGround(
                dimension,
                x,
                base.y + 60,
                z
            );

        spawnConfiguredEntity(

            randomChoice(
                RAID_UNITS
            ),

            dimension,

            {
                x: x,
                y: y,
                z: z
            },

            "raid"
        );
    }
}

/* =========================================================
   BOSSES
========================================================= */

function spawnRingleader(player) {

    const dimension =
        player.dimension;

    const base =
        player.location;

    const x =
        base.x +
        randomBetween(30, 45);

    const z =
        base.z +
        randomBetween(30, 45);

    const y =
        findGround(
            dimension,
            x,
            base.y + 60,
            z
        );

    spawnConfiguredEntity(

        "fc:orc_ringleader",

        dimension,

        {
            x: x,
            y: y,
            z: z
        },

        "raid"
    );
}

function spawnWarlord(player) {

    const dimension =
        player.dimension;

    const base =
        player.location;

    const x =
        base.x +
        randomBetween(40, 60);

    const z =
        base.z +
        randomBetween(40, 60);

    const y =
        findGround(
            dimension,
            x,
            base.y + 60,
            z
        );

    spawnConfiguredEntity(

        "fc:orc_warlord",

        dimension,

        {
            x: x,
            y: y,
            z: z
        },

        "warlord"
    );
}

function spawnFireDrake(player) {

    const dimension =
        player.dimension;

    const base =
        player.location;

    const angle =
        Math.random() *
        Math.PI * 2;

    const distance =
        randomBetween(55, 80);

    const x =
        base.x +
        Math.cos(angle) * distance;

    const z =
        base.z +
        Math.sin(angle) * distance;

    const y =
        findGround(
            dimension,
            x,
            base.y + 80,
            z
        );

    spawnConfiguredEntity(

        "fc:fc_fire_drake",

        dimension,

        {
            x: x,
            y: y + 8,
            z: z
        },

        "raid"
    );
}

/* =========================================================
   RAIDS
========================================================= */

function startRaid(
    player,
    warlord = false
) {

    const current =
        system.currentTick;

    const lastRaid =
        getLastRaid(player);

    if (
        current - lastRaid <
        RAID_COOLDOWN
    ) {

        player.sendMessage(
            "§cThe Horde is regrouping..."
        );

        return;
    }

    setLastRaid(
        player,
        current
    );

    playRaidHorn(player);

    startStorm();

    player.onScreenDisplay
        .setTitle(

            "§4§lORC HORDE",

            {
                fadeInDuration: 30,
                stayDuration: 180,
                fadeOutDuration: 40,

                subtitle:
                    "§cWar drums echo across the land..."
            }
        );

    player.sendMessage(
        "§4§lAn Orc Horde approaches."
    );

    /* =========================
       WAVE 1
    ========================= */

    system.runTimeout(() => {

        spawnRaidWave(
            player,
            randomBetween(8, 14)
        );

    }, 160);

    /* =========================
       WAVE 2
    ========================= */

    system.runTimeout(() => {

        playRaidHorn(player);

        player.sendMessage(
            "§6More warbands emerge nearby..."
        );

        spawnRaidWave(
            player,
            randomBetween(12, 18)
        );

    }, 700);

    /* =========================
       WAVE 3
    ========================= */

    system.runTimeout(() => {

        player.sendMessage(
            "§cThe Horde grows stronger..."
        );

        spawnRaidWave(
            player,
            randomBetween(14, 22)
        );

    }, 1300);

    /* =========================
       BOSSES
    ========================= */

    system.runTimeout(() => {

        spawnRingleader(player);

        player.sendMessage(
            "§cAn Orc Ringleader commands the Horde!"
        );

        if (warlord) {

            system.runTimeout(() => {

                playRaidHorn(player);

                player.onScreenDisplay
                    .setTitle(

                        "§4§lWARLORD",

                        {
                            fadeInDuration: 20,
                            stayDuration: 120,
                            fadeOutDuration: 20,

                            subtitle:
                                "§cThe Horde Leader enters battle"
                        }
                    );

                spawnWarlord(player);

                spawnFireDrake(player);

                player.sendMessage(
                    "§4A Fire Drake descends from the skies!"
                );

            }, 400);
        }

    }, 1800);
}

/* =========================================================
   WORLD LOOP
========================================================= */

system.runInterval(() => {

    const current =
        system.currentTick;

    for (const player of world.getPlayers()) {

        const aggression =
            getAggression(player);

        /* =========================
           RANDOM PATROLS
        ========================= */

        const lastPatrol =
            getLastPatrol(player);

        if (
            current - lastPatrol >=
            PATROL_COOLDOWN
        ) {

            if (
                Math.random() <
                PATROL_CHANCE
            ) {

                spawnPatrol(player);
            }
        }

        /* =========================
           NIGHT AMBUSHES
        ========================= */

        const night =
            world.getTimeOfDay() > 13000;

        if (
            night &&
            Math.random() <
            AMBUSH_CHANCE
        ) {

            startAmbush(player);
        }
    }

}, WORLD_LOOP_INTERVAL);

/* =========================================================
   AGGRESSION
========================================================= */

world.afterEvents.entityDie.subscribe((event) => {

    const dead =
        event.deadEntity; if (!dead || dead.isValid === false) return;

    const source =
        event.damageSource
            ?.damagingEntity;

    if (!source) return;

    if (
        source.typeId !==
        "minecraft:player"
    ) return;

    const player = source;

    if (

        dead.typeId === "fc:wild_orc" ||
        dead.typeId === "fc:orc_berserker" ||
        dead.typeId === "fc:orc_ringleader" ||
        dead.typeId === "fc:orc_warlord" ||
        dead.typeId === "fc:fc_warg" ||
        dead.typeId === "fc:snagarc" ||
        dead.typeId === "fc:fc_fire_drake"

    ) {

        let aggression =
            getAggression(player);

        aggression += 1;

        setAggression(
            player,
            aggression
        );

        if (aggression === 25) {

            player.sendMessage(
                "§6The Horde has noticed your actions..."
            );
        }

        if (aggression === 50) {

            player.sendMessage(
                "§4§lThe Horde seeks vengeance."
            );
        }
    }
});

/* =========================================================
   DEV TEST EVENTS
========================================================= */

system.afterEvents
.scriptEventReceive.subscribe((event) => {

    const player =
        event.sourceEntity;

    if (!player) return;

    if (
        player.typeId !==
        "minecraft:player"
    ) return;

    switch (event.id) {

        case "fc:test_ambush":

            startAmbush(player);

        break;

        case "fc:test_raid":

            startRaid(
                player,
                false
            );

        break;

        case "fc:test_warlord":

            startRaid(
                player,
                true
            );

        break;

        case "fc:test_patrol":

            spawnPatrol(player);

        break;
    }
});




world.afterEvents.itemUse.subscribe((event) => {

    const player = event.source;
    const item = event.itemStack;

    if (item.typeId !== "fc:warlords_effigy") return;

    const inventory =
        player.getComponent(
            "minecraft:inventory"
        )?.container;

    if (!inventory) return;

    const selectedSlot =
        player.selectedSlotIndex;

    const stack =
        inventory.getItem(
            selectedSlot
        );

    if (!stack) return;

    if (stack.amount <= 1) {

        inventory.setItem(
            selectedSlot,
            undefined
        );

    } else {

        stack.amount -= 1;

        inventory.setItem(
            selectedSlot,
            stack
        );
    }

    const aggression =
        getAggression(player);

    startRaid(
        player,
        aggression >= 25
    );
});