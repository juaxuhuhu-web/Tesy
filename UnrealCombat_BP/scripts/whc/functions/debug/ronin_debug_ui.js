import { world, system } from "@minecraft/server";

// ============================================================
// DEBUG ONLY — duel-AI state display
// Shows each tracked mob's current AI state (and, where
// relevant, its type/loadout) as a floating nametag
// (minecraft:nameable always_show is already set on all of
// these entities, so this is visible without sneaking).
//
// Remove this import from functions/index.js and delete this
// file before shipping — this is for testing the duel AI.
// ============================================================

const STATE_LABEL = {
    idle: "§7Idle (patrolling)",
    duel_stance: "§eCircling / On Guard",
    engaged: "§cEngaged (striking)",
    disengage: "§6Stepping Back"
};

const RONIN_TYPE_LABEL = {
    wanderer: "§fWanderer",
    bandit: "§cBandit",
    veteran: "§bVeteran",
    master: "§dMaster"
};

// each tracked entity type: how to read its state property,
// and how to build its "type" label (left half of the nametag)
const TRACKED_TYPES = [
    {
        type: "knights:ronin",
        stateProperty: "knights:debug_state",
        getTypeLabel: (entity) => {
            let roninType = "wanderer";
            try { roninType = entity.getProperty("knights:ronin_type") ?? "wanderer"; } catch {}
            return RONIN_TYPE_LABEL[roninType] ?? `§7${roninType}`;
        }
    },
    {
        type: "knights:enemy_samurai_swordsman",
        stateProperty: "knights:combat_state",
        getTypeLabel: () => "§cSamurai (Enemy)"
    },
    {
        type: "knights:enemy_ashen_samurai",
        stateProperty: "knights:combat_state",
        getTypeLabel: () => "§5Ashen Samurai (Enemy)"
    },
    {
        type: "knights:allied_samurai_swordsman",
        stateProperty: "knights:combat_state",
        getTypeLabel: () => "§bSamurai (Allied)"
    },
    {
        type: "knights:enemy_ashigaru_swordsman",
        stateProperty: "knights:combat_state",
        getTypeLabel: (entity) => {
            let hasSpear = false;
            try { hasSpear = entity.getProperty("knights:has_spear") ?? false; } catch {}
            return hasSpear ? "§cAshigaru Spear (Enemy)" : "§cAshigaru Sword (Enemy)";
        }
    },
    {
        type: "knights:allied_ashigaru_swordsman",
        stateProperty: "knights:combat_state",
        getTypeLabel: (entity) => {
            let hasSpear = false;
            try { hasSpear = entity.getProperty("knights:has_spear") ?? false; } catch {}
            return hasSpear ? "§bAshigaru Spear (Allied)" : "§bAshigaru Sword (Allied)";
        }
    }
];

system.runInterval(() => {

    for (const dimensionId of ["overworld", "nether", "the_end"]) {

        let dimension;

        try {
            dimension = world.getDimension(dimensionId);
        } catch {
            continue;
        }

        for (const tracked of TRACKED_TYPES) {

            let entities;

            try {
                entities = dimension.getEntities({ type: tracked.type });
            } catch {
                continue;
            }

            for (const entity of entities) {

                if (!entity.isValid)
                    continue;

                let state = "idle";

                try {
                    state = entity.getProperty(tracked.stateProperty) ?? "idle";
                } catch {}

                const stateLabel = STATE_LABEL[state] ?? `§7${state}`;
                const typeLabel = tracked.getTypeLabel(entity);

                entity.nameTag = `${typeLabel} §f| ${stateLabel}`;

            }

        }

    }

}, 5);
