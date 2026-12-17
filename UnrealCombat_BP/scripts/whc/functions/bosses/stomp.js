import {
    world,
    system
} from "@minecraft/server";


const CHECK_INTERVAL = 20;
const COOLDOWN = 450;

const STOMP_RADIUS = 8;
const TRIGGER_RADIUS = 10;



// ----------------------
// Automatic stomp trigger
// ----------------------

system.runInterval(() => {

    const overworld = world.getDimension("overworld");


    for (const oni of overworld.getEntities({
        type: "knights:the_oni"
    })) {


        if (!oni.isValid)
            continue;


        if (oni.hasTag("oni_busy"))
            continue;


        if (oni.hasTag("oni_stomp_cd"))
            continue;



        const health =
            oni.getComponent("minecraft:health");


        if (!health)
            continue;



        // Only activate below 75% health

        if (health.currentValue > health.defaultValue * 0.75)
            continue;



        const target =
            overworld.getEntities({

                location: oni.location,
                maxDistance: TRIGGER_RADIUS

            }).find(entity => {


                if (!entity.isValid)
                    return false;


                if (entity.id === oni.id)
                    return false;


                if (!entity.getComponent("minecraft:health"))
                    return false;



                if (entity.typeId === "minecraft:player") {

                    const gm = entity.getGameMode?.();


                    if (
                        gm === "creative" ||
                        gm === "spectator"
                    )
                        return false;

                }


                return true;

            });



        if (!target)
            continue;



        startStomp(oni);

    }


}, CHECK_INTERVAL);





// ----------------------
// Manual start event
// ----------------------

system.afterEvents.scriptEventReceive.subscribe(event => {


    if (event.id !== "knights:start_stomp")
        return;



    const oni = event.sourceEntity;


    if (!oni)
        return;



    if (oni.typeId !== "knights:the_oni")
        return;



    if (oni.hasTag("oni_busy"))
        return;



    startStomp(oni);


});





// ----------------------
// Start stomp
// ----------------------

function startStomp(oni) {


    console.warn(
        "§c[ONI DEBUG] Starting stomp"
    );


    oni.addTag("oni_busy");
    oni.addTag("oni_stomp_cd");
    oni.addTag("oni_uninterruptable");



    // Invincible during charge

    oni.addEffect("minecraft:resistance", 120, {

        amplifier: 255,
        showParticles: false

    });



    oni.addEffect("minecraft:fire_resistance", 120, {

        showParticles: false

    });



    oni.addEffect("minecraft:slowness", 120, {

        amplifier: 255,
        showParticles: false

    });



    oni.clearVelocity();



    oni.triggerEvent("stomp_start");



    oni.dimension.runCommand(
        `tellraw @a[r=20] {"rawtext":[{"text":"§4${oni.nameTag}: The earth itself will break beneath you!"}]}`
    );





    // ----------------------
    // Failsafe
    // ----------------------

    system.runTimeout(() => {


        if (!oni.isValid)
            return;



        if (oni.hasTag("oni_busy")) {


            console.warn(
                "§e[ONI DEBUG] Failsafe ending stomp"
            );


            oni.triggerEvent("stomp_end");


            oni.removeTag("oni_busy");
            oni.removeTag("oni_uninterruptable");



            oni.removeEffect("minecraft:resistance");
            oni.removeEffect("minecraft:fire_resistance");
            oni.removeEffect("minecraft:slowness");


        }


    }, 100);





    // Cooldown

    system.runTimeout(() => {


        if (oni.isValid)
            oni.removeTag("oni_stomp_cd");


    }, COOLDOWN);


}

function finishImpact(oni) {

    console.warn("§c[ONI DEBUG] finishImpact() STARTED");


    if (!oni) {
        console.warn("§c[ONI DEBUG] No Oni passed");
        return;
    }


    if (!oni.isValid) {
        console.warn("§c[ONI DEBUG] Oni invalid");
        return;
    }


    if (oni.hasTag("oni_impact_done")) {

        console.warn(
            "§e[ONI DEBUG] Impact already completed"
        );

        return;

    }



    oni.addTag("oni_impact_done");


    const dim = oni.dimension;
    const pos = oni.location;



    console.warn(
        `§a[ONI DEBUG] Impact position ${pos.x}, ${pos.y}, ${pos.z}`
    );




    // ----------------------
    // Effects
    // ----------------------

    console.warn(
        "§b[ONI DEBUG] Creating impact effects"
    );


    try {


        dim.runCommand(
            `playsound random.explode @a[r=24] ${pos.x} ${pos.y} ${pos.z} 1 0.8`
        );


        dim.runCommand(
            `particle minecraft:explosion_emitter ${pos.x} ${pos.y + 1} ${pos.z}`
        );


        dim.runCommand(
            `particle minecraft:campfire_tall_smoke_particle ${pos.x} ${pos.y + 1} ${pos.z}`
        );


        dim.runCommand(
            `particle minecraft:lava_particle ${pos.x} ${pos.y + 0.3} ${pos.z}`
        );


        dim.runCommand(
            `camerashake add @a[r=12] 2 1 positional`
        );


        console.warn(
            "§a[ONI DEBUG] Effects complete"
        );


    } catch(e) {

        console.warn(
            "§c[ONI DEBUG] Effect error " + e
        );

    }




    // ----------------------
    // Damage + Knockback
    // ----------------------

    console.warn(
        "§b[ONI DEBUG] Damage scan"
    );


    let hits = 0;



    for (const entity of dim.getEntities({

        location: pos,
        maxDistance: STOMP_RADIUS

    })) {



        if (!entity.isValid)
            continue;


        if (entity.id === oni.id)
            continue;


        if (entity.typeId === "knights:oni_marker")
            continue;



        const health =
            entity.getComponent("minecraft:health");



        if (!health)
            continue;



        hits++;



        const dx =
            entity.location.x - pos.x;


        const dz =
            entity.location.z - pos.z;



        const distance =
            Math.sqrt(
                dx * dx + dz * dz
            );



        const ratio =
            Math.min(
                distance / STOMP_RADIUS,
                1
            );



        const damage =
            Math.round(
                20 - (14 * ratio)
            );



        console.warn(
            `§e[ONI DEBUG] Damaging ${entity.typeId} for ${damage}`
        );



        try {


            entity.applyDamage(damage, {

                cause: "entityAttack",
                damagingEntity: oni

            });



        } catch(e) {

            console.warn(
                "§c[ONI DEBUG] Damage error " + e
            );

        }




        // Fixed Bedrock 1.21.130 knockback

        if (distance > 0) {


            try {


                entity.applyKnockback(

                    {
                        x: (dx / distance) * 5,
                        z: (dz / distance) * 5
                    },

                    0.9

                );



                console.warn(
                    `§a[ONI DEBUG] Knockback applied ${entity.typeId}`
                );



            } catch(e) {


                console.warn(
                    "§c[ONI DEBUG] Knockback error " + e
                );


            }

        }


    }



    console.warn(
        `§a[ONI DEBUG] Entities hit: ${hits}`
    );




    // ----------------------
    // Fire ring
    // ----------------------

    console.warn(
        "§b[ONI DEBUG] Creating fire ring"
    );


    createFireRing(dim, pos);



    console.warn(
        "§a[ONI DEBUG] Fire ring complete"
    );





    // ----------------------
    // End stomp
    // ----------------------

    console.warn(
        "§b[ONI DEBUG] Ending stomp"
    );


    oni.removeEffect("minecraft:resistance");
    oni.removeEffect("minecraft:fire_resistance");
    oni.removeEffect("minecraft:slowness");



    oni.triggerEvent("stomp_end");



    oni.removeTag("oni_busy");
    oni.removeTag("oni_uninterruptable");
    oni.removeTag("oni_impact_done");



    console.warn(
        "§a[ONI DEBUG] finishImpact COMPLETE"
    );

} // ----------------------
// Animation impact event
// ----------------------

system.afterEvents.scriptEventReceive.subscribe(event => {


    if (event.id !== "knights:oni_stomp")
        return;



    const oni = event.sourceEntity;



    if (!oni) {

        console.warn(
            "§c[ONI DEBUG] No entity for stomp impact event"
        );

        return;

    }



    if (oni.typeId !== "knights:the_oni") {

        console.warn(
            "§c[ONI DEBUG] Event source is not Oni"
        );

        return;

    }



    finishImpact(oni);


});





// ----------------------
// Fire ring
// ----------------------

function createFireRing(dim, pos) {


    const ring = [

        [3, 0],
        [2, 2],
        [0, 3],
        [-2, 2],
        [-3, 0],
        [-2, -2],
        [0, -3],
        [2, -2],

        [3, 1],
        [3, -1],

        [-3, 1],
        [-3, -1],

        [1, 3],
        [-1, 3],

        [1, -3],
        [-1, -3]

    ];



    for (const [x, z] of ring) {


        try {


            dim.runCommand(
                `setblock ${Math.floor(pos.x + x)} ${Math.floor(pos.y)} ${Math.floor(pos.z + z)} fire keep`
            );



        } catch(e) {


            console.warn(
                "§c[ONI DEBUG] Fire ring error " + e
            );


        }


    }


}