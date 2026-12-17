import { world, system } from "@minecraft/server";

const ARCHER_IDS = [
    "knights:allied_ashigaru_archer",
    "knights:enemy_ashigaru_archer"
];

const WARNING_DELAY = 12; // 0.6 seconds
const WARNING_RADIUS = 24;
const COOLDOWN = 50; // 2.5 seconds

const chargingArchers = new Map();
const cooldowns = new Map();


system.runInterval(() => {

    const dimensions = [
        world.getDimension("overworld"),
        world.getDimension("nether"),
        world.getDimension("the_end")
    ];

    for (const dimension of dimensions) {

        for (const archerId of ARCHER_IDS) {

            const archers = dimension.getEntities({
                type: archerId
            });

            for (const archer of archers) {

                if (!archer.isValid) continue;

                const id = archer.id;


                // Cooldown
                if (cooldowns.has(id)) {
                    const remaining = cooldowns.get(id) - 1;

                    if (remaining <= 0) {
                        cooldowns.delete(id);
                    } else {
                        cooldowns.set(id, remaining);
                    }
                }


                // Detect bow charging
                if (
                    archer.isUsingItem &&
                    !chargingArchers.has(id) &&
                    !cooldowns.has(id)
                ) {

                    chargingArchers.set(id, true);


                    system.runTimeout(() => {

                        if (!archer.isValid) return;


                        // Cancel if they stopped drawing
                        if (!archer.isUsingItem) {
                            chargingArchers.delete(id);
                            return;
                        }


                        let message;

                        if (archer.typeId === "knights:enemy_ashigaru_archer") {
                            message = "§4Ashigaru Archer: §fDOSHO!";
                        } else {
                            message = "§6Ashigaru Archer: §fDOSHO!";
                        }


                        archer.runCommand(
                            `tellraw @a[r=${WARNING_RADIUS}] {"rawtext":[{"text":"${message}"}]}`
                        );


                        cooldowns.set(id, COOLDOWN);
                        chargingArchers.delete(id);


                    }, WARNING_DELAY);
                }


                if (!archer.isUsingItem) {
                    chargingArchers.delete(id);
                }
            }
        }
    }

}, 2);