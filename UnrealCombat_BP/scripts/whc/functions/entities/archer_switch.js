import {
    world,
    system
} from "@minecraft/server";


// =============================
// SETTINGS
// =============================

const CHECK_INTERVAL = 10;

const CLOSE_RANGE = 8;
const FAR_RANGE = 12;


// =============================
// TARGET SEARCH
// =============================

function getNearestTarget(archer) {

    const dimension = archer.dimension;

    const targets = dimension.getEntities({
        location: archer.location,
        maxDistance: 64
    });


    let closest = undefined;
    let closestDistance = Infinity;


    for (const entity of targets) {

        if (entity === archer)
            continue;


        const family = entity.getComponent("minecraft:type_family");

        if (!family)
            continue;


        const families = family.getTypeFamily();


        if (
            !families.includes("player") &&
            !families.includes("allied_knight") &&
            !families.includes("villager") &&
            !families.includes("irongolem")
        )
            continue;


        const dx =
            entity.location.x -
            archer.location.x;

        const dy =
            entity.location.y -
            archer.location.y;

        const dz =
            entity.location.z -
            archer.location.z;


        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy +
                dz * dz
            );


        if (distance < closestDistance) {

            closestDistance = distance;
            closest = entity;

        }

    }


    return {
        entity: closest,
        distance: closestDistance
    };

}


// =============================
// SWITCH LOGIC
// =============================

system.runInterval(() => {


    const dimension =
        world.getDimension("overworld");


    const archers =
        dimension.getEntities({
            type: "knights:enemy_archer"
        });


    for (const archer of archers) {


        const result =
            getNearestTarget(archer);


        if (!result.entity)
            continue;



        const distance =
            result.distance;



        // -------------------------
        // SWITCH TO SWORD
        // -------------------------

        if (
            distance <= CLOSE_RANGE &&
            !archer.hasTag("using_sword")
        ) {


            archer.triggerEvent(
                "switch_to_sword"
            );


            archer.addTag(
                "using_sword"
            );


            archer.removeTag(
                "using_bow"
            );

        }



        // -------------------------
        // SWITCH TO BOW
        // -------------------------

        if (
            distance >= FAR_RANGE &&
            !archer.hasTag("using_bow")
        ) {


            archer.triggerEvent(
                "switch_to_bow"
            );


            archer.addTag(
                "using_bow"
            );


            archer.removeTag(
                "using_sword"
            );

        }


    }


}, CHECK_INTERVAL);