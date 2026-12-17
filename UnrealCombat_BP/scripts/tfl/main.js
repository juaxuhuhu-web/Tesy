
import { world, Player, system } from "@minecraft/server";
// (orc hordes left out)
import "./items/handler.js";
import "./items/special_abilities.js";
import "./entities/area_attacks.js"
import "./items/special_abilities.js";
import "./items/durability.js";
import "./items/food.js";
import "./entities/status_effects.js";
import "./entities/spider_matriarch_attacks.js";
import "./magic/necromancer_scythe.js";
import "./blocks/decor.js"
import "./blocks/ore_xp_rewards.js"
import { Vec3 } from "./Vec3.js";
import { wyvernEggComponent } from "./blocks/decor.js";

system.beforeEvents.startup.subscribe((event) => {
    const { blockComponentRegistry } = event;

    blockComponentRegistry.registerCustomComponent(
        "fc:wyvern_egg",
        wyvernEggComponent
    );
});

/*
 * ============================================================
 * FC MERCENARY — IMMERSIVE STATE COMMENTS
 * ============================================================
 *
 * Script events:
 *
 *   /scriptevent fc:mercenary_sitting
 *   /scriptevent fc:mercenary_following
 *
 * These can be triggered from your entity JSON using:
 *
 *   "event": "fc:mercenary_sitting"
 *
 * and
 *
 *   "event": "fc:mercenary_following"
 *
 * ============================================================
 */

const SITTING_COMMENTS = [
    "§7Mercenary§r: §fFinally, a moment to rest.",
    "§7Mercenary§r: §fI'll keep my eyes open. You never know what lurks nearby.",
    "§7Mercenary§r: §fMy feet needed this.",
    "§7Mercenary§r: §fWake me if we're moving out.",
    "§7Mercenary§r: §fA quiet camp is a rare thing these days.",
    "§7Mercenary§r: §fI'll stand by. Just don't wander too far.",
    "§7Mercenary§r: §fFor once, nobody's trying to kill us.",
    "§7Mercenary§r: §fI've slept in worse places.",
    "§7Mercenary§r: §fI'll take the chance to catch my breath.",
    "§7Mercenary§r: §fVery well. I'll wait here."
];

const FOLLOWING_COMMENTS = [
    "§7Mercenary§r: §fLead on. I'll watch your back.",
    "§7Mercenary§r: §fI'm with you.",
    "§7Mercenary§r: §fWhere you go, I go.",
    "§7Mercenary§r: §fKeep moving. I'll handle anything that follows us.",
    "§7Mercenary§r: §fRight behind you.",
    "§7Mercenary§r: §fLet's see what trouble you've found this time.",
    "§7Mercenary§r: §fStay ahead. I'll cover the rear.",
    "§7Mercenary§r: §fNo need to ask twice.",
    "§7Mercenary§r: §fI'm ready when you are.",
    "§7Mercenary§r: §fLead the way. I've got your back."
];


/**
 * Selects a random comment from an array.
 */
function randomComment(comments) {
    return comments[Math.floor(Math.random() * comments.length)];
}


/**
 * Handles incoming /scriptevent commands.
 */
system.afterEvents.scriptEventReceive.subscribe((event) => {

    switch (event.id) {

        case "fc:mercenary_sitting": {
            const comment = randomComment(SITTING_COMMENTS);

            sendComment(comment);
            break;
        }

        case "fc:mercenary_following": {
            const comment = randomComment(FOLLOWING_COMMENTS);

            sendComment(comment);
            break;
        }
    }
});


/**
 * Sends the comment to the chat.
 */
function sendComment(message) {
    system.run(() => {
        // Use the world message system so everyone nearby
        // can see the mercenary's remark.
        import("@minecraft/server").then(({ world }) => {
            world.sendMessage(message);
        });
    });
}