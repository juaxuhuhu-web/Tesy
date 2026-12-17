import { world, system } from "@minecraft/server";

/* =========================================
   DEBUG
========================================= */
const DEBUG = true;

/* =========================================
   UTIL
========================================= */
function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/* =========================================
   NAME GENERATION
========================================= */
const nameStart = [
    "Nobu","Yoshi","Masa","Tada","Kiyo","Katsu","Moto","Hide","Toshi","Yori",
    "Naga","Kane","Tsune","Ichi","Taka","Haru","Aki","Michi","Sada","Teru"
];

const nameEnd = [
    "hiro","mune","naga","yuki","tora","katsu","masa","tada","moto","suke",
    "nobu","yoshi","kuni","hide","taka","nori","tsune","aki","haru","mori"
];

function generateBaseName() {
    return randomFrom(nameStart) + randomFrom(nameEnd);
}

/* =========================================
   PROCEDURAL REGION GENERATOR
========================================= */

const regionRoots = [
    "Aka","Ashi","Fuku","Haya","Hira","Ichi","Iwa","Kawa","Kiyo",
    "Kuro","Matsu","Naga","Oda","Saka","Shira","Taka","Tama",
    "Tani","Yama","Yoshi","Kane","Hoshi","Mori","Sugi","Take",
    "Uda","Yabe","Kita","Minami","Higashi","Nishi","Tsuki","Haru",
    "Roku","Sora","Kage","Kumo","Rai"
];

const regionSuffixes = [
    "shima","mura","yama","gawa","hara","zaki","tani","saka"
];

function generatePlaceName() {

    let root = randomFrom(regionRoots);
    let suffix = randomFrom(regionSuffixes);

    if (root.endsWith("yama") && suffix === "yama") suffix = "gawa";
    if (root.endsWith("mura") && suffix === "mura") suffix = "shima";
    if (root.endsWith("shima") && suffix === "shima") suffix = "mura";

    return root + suffix;
}

/* =========================================
   TITLE GENERATION
========================================= */

const naturalForces = ["Storm","Tempest","Lightning","Thunder"];

function generateForceBattleTitle() {
    return `The ${randomFrom(naturalForces)} of the Battle of ${generatePlaceName()}`;
}

const adjectives = [
    "Silent","Undying","Unyielding","Iron","Golden","Crimson",
    "Burning","Radiant","Obsidian","Eternal","Ancient","Black"
];

const nouns = [
    "Blade","Tempest","Wind","Katana","Storm","Strike",
    "Flame","Lightning","Steel","Daimyo","Hatamoto","Kensei"
];

function generateEpicTitle() {
    if (Math.random() < 0.30) {
        return generateForceBattleTitle();
    }
    return `The ${randomFrom(adjectives)} ${randomFrom(nouns)} of ${generatePlaceName()}`;
}

/* =========================================
   HIGH HONOR TITLES
========================================= */

const alliedHighHonorTitles = [
    { name:"The Shogun's Chosen", effects:[
        {id:"minecraft:strength",amp:3},
        {id:"minecraft:resistance",amp:3},
        {id:"minecraft:absorption",amp:2}
    ]},
    { name:"The Daimyo's Guard", effects:[
        {id:"minecraft:resistance",amp:2},
        {id:"minecraft:strength",amp:1}
    ]},
    { name:"The First Blade", effects:[
        {id:"minecraft:strength",amp:2},
        {id:"minecraft:speed",amp:1}
    ]}
];

const enemyHighHonorTitles = [
    { name:"The Iron General", effects:[
        {id:"minecraft:strength",amp:3},
        {id:"minecraft:resistance",amp:2}
    ]},
    { name:"The Raging Warlord", effects:[
        {id:"minecraft:strength",amp:3},
        {id:"minecraft:speed",amp:2}
    ]},
    { name:"The Undying Samurai", effects:[
        {id:"minecraft:strength",amp:3},
        {id:"minecraft:resistance",amp:3}
    ]}
];

/* =========================================
   APPLY EFFECTS
========================================= */

function applyEffects(entity, effects) {

    for (const e of effects) {

        try {
            entity.addEffect(e.id, 999999, {
                amplifier: e.amp,
                showParticles: false
            });
        } catch {}
    }
}

/* =========================================
   STORM SYSTEM
========================================= */

const stormSamurai = new Set();

function registerStormSamurai(entity, title) {

    if (!title) return;

    const lower = title.toLowerCase();

    if (
        lower.includes("storm") ||
        lower.includes("tempest") ||
        lower.includes("lightning") ||
        lower.includes("thunder")
    ) {

        stormSamurai.add(entity);

        if (DEBUG) {
            world.sendMessage("§b[DEBUG] Storm Samurai Registered");
        }
    }
}

/* =========================================
   SAFE WORLD LOAD START
========================================= */

world.afterEvents.worldLoad.subscribe(() => {

    if (DEBUG) {
        world.sendMessage("§a[DEBUG] Script Loaded");
    }

    system.runInterval(() => {

        for (const entity of stormSamurai) {

            if (!entity || !entity.isValid) {
                stormSamurai.delete(entity);
                continue;
            }

            const dimension = entity.dimension;
            if (!dimension) continue;

            const pos = entity.location;

            const x = Math.floor(pos.x + (Math.random() * 6 - 3));
            const y = Math.floor(pos.y);
            const z = Math.floor(pos.z + (Math.random() * 6 - 3));

            try {

                dimension.runCommand(
                    `summon lightning_bolt ${x} ${y} ${z}`
                );

                if (DEBUG) {
                    world.sendMessage("§b[DEBUG] Lightning Spawned");
                }

            } catch (e) {

                if (DEBUG) {
                    world.sendMessage("§c[DEBUG] Lightning Error: " + e);
                }
            }
        }

    }, 100);

});

/* =========================================
   SPAWN HANDLER
========================================= */

world.afterEvents.entitySpawn.subscribe((event) => {

    const entity = event.entity;

    if (
        entity.typeId !== "knights:enemy_daimyo" &&
        entity.typeId !== "knights:allied_daimyo"
    ) return;

    const GOLD = "§6";
    const GRAY = "§7";
    const YELLOW = "§e";
    const BOLD = "§l";
    const RESET = "§r";

    const baseName = generateBaseName();
    const role = entity.typeId === "knights:enemy_daimyo"
        ? "Lord"
        : "Lord";

    let title;
    let effects = [];

    if (Math.random() < 0.05) {

        const rare = entity.typeId === "knights:enemy_daimyo"
            ? randomFrom(enemyHighHonorTitles)
            : randomFrom(alliedHighHonorTitles);

        title = rare.name;
        effects = rare.effects;

        entity.nameTag =
            `${GOLD}${role} ${baseName}\n${BOLD}${YELLOW}${title}${RESET}`;

    } else {

        title = generateEpicTitle();

        entity.nameTag =
            `${GOLD}${role} ${baseName}\n${GRAY}${title}`;
    }

    applyEffects(entity, effects);
    registerStormSamurai(entity, title);

    if (DEBUG) {
        world.sendMessage(`§a[DEBUG] Spawned: ${entity.nameTag}`);
    }
});