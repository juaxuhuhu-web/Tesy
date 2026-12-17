// Dark Age Tactics (by Acvi), moved to our script API (@minecraft/server 2.x): its three files in one.
// - runCommandAsync -> runCommand (after the event, outside before-event restrictions)
// - its chat commands (!legion, !faction, !legionsetting) were beta-only chat events: now the slash commands
//   /dat:legion, /dat:faction and /dat:legionsetting
// - legions are kept on the player (dynamic property), so they survive leaving and rejoining the world
import { world, system, CommandPermissionLevel, CustomCommandStatus } from "@minecraft/server";
import { ActionFormData, ModalFormData, MessageFormData } from "@minecraft/server-ui";

const cmd = (e, c) => { try { e.runCommand(c); } catch { } };
const say = (p, t) => cmd(p, `tellraw @s {"rawtext":[{"text":"${t}"}]}`);

// ---- legions, per player
function legionsOf(player) {
    try { return JSON.parse(player.getDynamicProperty("dat:legions") ?? "{}"); } catch { return {}; }
}
function saveLegions(player, L) { player.setDynamicProperty("dat:legions", JSON.stringify(L)); }

// ---- items (main.js)
world.beforeEvents.itemUse.subscribe((ev) => {
    const player = ev.source, id = ev.itemStack.typeId;
    system.run(() => {
        if (id == "dat:red1_war_horn") {
            if (player.hasTag("has_team")) player.addTag("legionUI");
            else say(player, "§pYou have not joined any faction yet!");
        }
        if (id == "dat:build_1") {
            cmd(player, `event entity @e[type=dat:system,r=1] kill`);
            cmd(player, `summon dat:system ~~~ ~~ open`);
        }
        if (id == "dat:set_team") {
            cmd(player, `event entity @e[type=dat:system2,r=1] kill`);
            cmd(player, `summon dat:system2 ~~~ ~~ open`);
        }
        if (["dat:rus1_soldier_spawn_egg", "dat:rus1_cavalry_spawn_egg", "dat:rus1_crossbow_spawn_egg", "dat:ger1_cavalry_spawn_egg", "dat:ger1_soldier_spawn_egg",
             "dat:ger1_bow_spawn_egg", "dat:mon_cavalry_spawn_egg", "dat:mon_infantry_spawn_egg"].includes(id)) player.addTag("recruitUI");
    });
});

// ---- commands (dat_command.js): the old chat commands as slash commands
system.beforeEvents.startup.subscribe(({ customCommandRegistry: R }) => {
    const reg = (name, description, run) => R.registerCommand({ name, description, permissionLevel: CommandPermissionLevel.Any, cheatsRequired: false }, (origin) => {
        const player = origin.sourceEntity;
        if (!player || player.typeId != "minecraft:player") return { status: CustomCommandStatus.Failure, message: "Players only" };
        system.run(() => run(player));
        return { status: CustomCommandStatus.Success };
    });
    reg("dat:legion", "Dark Age Tactics: command your legions", (player) => {
        if (player.hasTag("has_team")) { say(player, "§pPlease close the chat UI"); system.runTimeout(() => player.addTag("legionUI"), 40); }
        else say(player, "§pYou have not joined any faction yet!");
    });
    reg("dat:faction", "Dark Age Tactics: choose your faction", (player) => {
        if (!player.hasTag("has_team")) {
            say(player, "§pPlease close the chat UI");
            system.runTimeout(() => { cmd(player, `event entity @e[type=dat:system2,r=1] kill`); cmd(player, `summon dat:system2 ~~~ ~~ open`); }, 40);
        } else say(player, "§pYou have joined a faction!");
    });
    reg("dat:legionsetting", "Dark Age Tactics: create or remove a legion", (player) => {
        if (player.hasTag("has_team")) { say(player, "§pPlease close the chat UI"); system.runTimeout(() => player.addTag("legion:setting"), 40); }
        else say(player, "§pYou have not joined any faction yet!");
    });
});

// ---- legions (legion.js)
world.afterEvents.playerSpawn.subscribe(({ initialSpawn }) => {
    if (!initialSpawn) return;
    try { world.scoreboard.addObjective("legions:data", "Legions Data"); } catch { }
});

system.runInterval(() => {
    for (const player of world.getPlayers()) {
        if (player.hasTag("legionUI")) {
            player.removeTag("legionUI");
            if (player.hasTag("rus1")) legionUI(player, "rus1");
            else if (player.hasTag("ger1")) legionUI(player, "ger1");
            else if (player.hasTag("mon")) legionUI(player, "mon");
        }
        if (player.hasTag("legion:setting")) { player.removeTag("legion:setting"); legionGUI(player); }
        if (player.hasTag("recruitUI")) { player.removeTag("recruitUI"); legionRecruit(player); }
    }
});

function legionGUI(player) {
    new ActionFormData().title("Legion Settings").body("").button("Create Legion").button("Remove Legion").show(player).then((res) => {
        if (res.selection === 0) createLegion(player);
        if (res.selection === 1) removeLegion(player);
    });
}

function createLegion(player) {
    new ModalFormData().title("Create Legion").textField("Legion Name:", "").show(player).then((res) => {
        if (res.canceled || !res.formValues[0]) return;
        const legionName = `§e${player.name}§7-§l§e${String(res.formValues[0]).replace('"', "'")}`;
        const L = legionsOf(player);
        if (legionName in L) { player.sendMessage(`§7[§eLEGION§7]§c Creation failed: Legion name "${legionName}" is already in use by you!`); return; }
        L[legionName] = legionName; saveLegions(player, L);
        player.sendMessage(`§7[§eLEGION§7]§a Legion created successfully: ${legionName}`);
    });
}

function removeLegion(player) {
    const L = legionsOf(player), names = Object.keys(L);
    if (!names.length) { player.sendMessage(`§7[§eLEGION§7]§c You have no legions to remove!`); return; }
    const form = new ActionFormData().title("Remove Legion");
    for (const n of names) form.button(n);
    form.show(player).then((res) => {
        if (res.canceled) return;
        const legionName = names[res.selection];
        new MessageFormData().title(`Remove Legion`).body(`§r§cAre you sure you want to delete this army forever?§r\n§8Legion Name: §7${legionName}`)
            .button1("No").button2("Yes, definitely").show(player).then((r) => {
                if (r.selection === 1) {
                    cmd(player, `kill @e[name="${legionName}"]`);
                    const L2 = legionsOf(player); delete L2[legionName]; saveLegions(player, L2);
                    player.sendMessage(`§7[§eLEGION§7]§r§e Legion deleted: ${legionName}`);
                } else player.sendMessage(`§7[§eLEGION§7]§b Cancel legion deletion: "${legionName}"!§r`);
            });
    });
}

// each faction's orders: its war horn, how long the formation takes to gather, and its battle cry
const FACTION = {
    rus1: { horn: "war_horn.blowing1", formation: 360, cry: [["strength", 60]], cryText: "§5+STRENGTH/60s" },
    ger1: { horn: "war_horn.blowing2", formation: 200, cry: [["resistance", 50]], cryText: "§5+RESISTANCE/50s" },
    mon: { horn: "war_horn.blowing4", formation: 300, cry: [["resistance", 20], ["speed", 25]], cryText: "§5+RESISTANCE/20s\\n§6+SPEED/25s", modes: true },
};

function legionUI(player, fac) {
    const F = FACTION[fac], L = legionsOf(player), names = Object.keys(L);
    if (!names.length) { player.sendMessage(`§7[§eLEGION§7]§c You don't own any legions!`); return; }
    const form = new ActionFormData().title("Your Legion").body("");
    for (const n of names) form.button(n);
    form.show(player).then((res) => {
        if (res.canceled) return;
        const legionName = names[res.selection];
        const count = player.dimension.getEntities({ name: legionName }).length;
        const f = new ActionFormData().title(`${legionName} - Commands`).body(`Number of troops: ${count}`)
            .button("Attack!").button("Defend!").button("Special Mode §6[Cavalry Only]");
        if (F.modes) f.button("Mode");
        f.button("Formation").button("Battle Cry");
        f.show(player).then((r) => {
            if (r.canceled) return;
            let s = r.selection;
            if (s === 0) {
                cmd(player, `playsound commander.attack @a[r=20]`);
                system.runTimeout(() => { cmd(player, `tag @e[name="${legionName}"] add attack`); cmd(player, `playsound ${F.horn} @a[r=80]`); }, 42);
            }
            if (s === 1) cmd(player, `tag @e[name="${legionName}"] remove attack`);
            if (s === 2) { if (F.modes) monModeUI(player, legionName, "run_"); else cmd(player, `event entity @e[name="${legionName}"] attack1`); }
            if (F.modes) { if (s === 3) { monModeUI(player, legionName, ""); return; } s -= 1; }
            if (s === 3) {
                say(player, `§eExecuting command.... ${F.formation / 20} seconds left!`);
                const at = player.location;
                system.runTimeout(() => { cmd(player, `tag @e[name="${legionName}"] add move_here`); moveEntitiesToPosition(player.dimension, legionName, at); }, F.formation);
            }
            if (s === 4) {
                cmd(player, `effect @s instant_damage 1 0 true`);
                cmd(player, `playsound commander.war_cry @a[r=18]`);
                system.runTimeout(() => {
                    say(player, F.cryText);
                    for (const [eff, sec] of F.cry) cmd(player, `effect @e[name="${legionName}"] ${eff} ${sec} 0 true`);
                    cmd(player, `playanimation @e[name="${legionName}"] animation.soldier.yelling`);
                    cmd(player, `execute as @e[name="${legionName}",c=1] at @s run playsound soldier.yelling @a[r=30]`);
                }, 42);
            }
        });
    });
}

// Aqua: melee / ranged (and the cavalry's special run in either)
function monModeUI(player, legionName, pre) {
    new ActionFormData().title(`${legionName} - Mode Selection`).button("Melee").button("Ranged").show(player).then((res) => {
        if (res.canceled) return;
        cmd(player, `event entity @e[name="${legionName}"] ${pre}${res.selection === 0 ? "melee_mode" : "ranged_mode"}`);
    });
}

function moveEntitiesToPosition(dimension, legionName, target) {
    system.runTimeout(() => {
        let i = 0;
        for (const e of dimension.getEntities({ tags: ["move_here"], name: legionName })) {
            if (!e?.isValid) continue;
            const p = findValidPosition(dimension, target.x + (i % 10), target.y, target.z + Math.floor(i / 10));
            try { e.teleport(p, { keepVelocity: false }); } catch { }
            e.removeTag("move_here"); i++;
        }
    }, 5);
}
function findValidPosition(dimension, x, y, z) {
    for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) if (isPositionValid(dimension, x + dx, y, z + dz)) return { x: x + dx, y, z: z + dz };
    return { x, y, z };
}
function isPositionValid(dimension, x, y, z) {
    let at, below;
    try { at = dimension.getBlock({ x, y, z }); below = dimension.getBlock({ x, y: y - 1, z }); } catch { return false; }
    if (!at || !below) return false;
    if (["minecraft:lava", "minecraft:water", "minecraft:fire"].includes(at.typeId)) return false;
    if (["minecraft:lava", "minecraft:water", "minecraft:fire", "minecraft:air"].includes(below.typeId)) return false;
    return true;
}

// recruit: the spawn egg in hand takes the chosen legion's name, so the soldier it hatches joins that legion
function legionRecruit(player) {
    const L = legionsOf(player), names = Object.keys(L);
    if (!names.length) { player.sendMessage(`§7[§eLEGION§7]§c You don't own any legions!`); return; }
    const form = new ActionFormData().title("Legion Recruit").body("");
    for (const n of names) form.button(n);
    form.show(player).then((res) => {
        if (res.canceled) return;
        const inv = player.getComponent("inventory").container, item = inv.getItem(player.selectedSlotIndex);
        if (item) { item.nameTag = names[res.selection]; inv.setItem(player.selectedSlotIndex, item); }
    });
}
