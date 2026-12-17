// oni_dialogue.js

import {
    world,
    system,
    GameMode
} from "@minecraft/server";


const ONI_ID = "knights:the_oni";


// =====================
// SETTINGS
// =====================

const ONI_DETECTION_RADIUS = 20;


// =====================
// ENTITY VALID CHECK
// =====================

function isEntityValid(entity) {

    try {

        entity.location;
        return true;

    } catch {

        return false;

    }

}



// =====================
// ONI STATES
// =====================

const ONI_STATES = {

    IDLE: "idle",

    INTRO: "intro",

    COMBAT: "combat"

};



// =====================
// CREATIVE FILTER
// =====================

function isCreative(player) {

    return player.getGameMode() === GameMode.Creative;

}



// =====================
// ONI STATE STORAGE
// =====================

const oniStates = new Map();



function setOniState(entity, state) {

    oniStates.set(
        entity.id,
        state
    );

}



function getOniState(entity) {

    return (

        oniStates.get(entity.id)
        ??
        ONI_STATES.IDLE

    );

}



// =====================
// TARGET STORAGE
// =====================

const oniTargets = new Map();



function setOniTarget(entity, player) {

    oniTargets.set(

        entity.id,
        player.id

    );

}



function getOniTarget(entity) {

    const playerId =
        oniTargets.get(entity.id);


    if (!playerId)
        return undefined;



    return entity.dimension
        .getPlayers()
        .find(
            player =>
                player.id === playerId &&
                !isCreative(player)
        );

}



// =====================
// COMBAT TRACKING
// =====================

const oniCombat = new Map();



function setOniCombat(entity) {

    oniCombat.set(

        entity.id,

        system.currentTick + 200

    );

}



function isOniInCombat(entity) {

    const timer =
        oniCombat.get(entity.id);


    if (!timer)
        return false;


    return system.currentTick < timer;

}



// Remove expired combat

system.runInterval(() => {


    for (const [id, time] of oniCombat) {


        if (system.currentTick > time) {


            oniCombat.delete(id);


        }


    }


}, 100);

// =====================
// DIALOGUE MEMORY
// =====================

const oniMemories = new Map();



function getOniMemory(entity) {


    if (!oniMemories.has(entity.id)) {


        oniMemories.set(

            entity.id,

            {

                taunts: new Set(),

                phaseTwo: new Set(),

                death: new Set(),

                kills: new Set(),

                phaseTwoTriggered: false,

                finalPhaseTriggered: false

            }

        );


    }


    return oniMemories.get(entity.id);

}



// =====================
// UNIQUE LINE SYSTEM
// =====================

function getUniqueLine(lines, usedLines) {


    if (usedLines.size >= lines.length) {

        usedLines.clear();

    }



    let line;



    do {


        line =
            lines[
                Math.floor(
                    Math.random() * lines.length
                )
            ];



    } while (usedLines.has(line));



    usedLines.add(line);


    return line;

}



// =====================
// LOCAL ONI MESSAGE
// =====================

function oniMessage(entity, message) {


    if (!isEntityValid(entity))
        return;



    const players =
        entity.dimension.getPlayers({

            location: entity.location,

            maxDistance: 20

        });



    for (const player of players) {


        if (isCreative(player))
            continue;



        player.sendMessage(

            `§4[The Oni] §r${message}`

        );


    }

}



// =====================
// LOCAL TITLE
// =====================

function oniTitle(entity, title, subtitle) {


    if (!isEntityValid(entity))
        return;



    const players =
        entity.dimension.getPlayers({

            location: entity.location,

            maxDistance: 20

        });



    for (const player of players) {


        if (isCreative(player))
            continue;



        player.runCommand(

            `titleraw @s title {"rawtext":[{"text":"${title}"}]}`

        );



        player.runCommand(

            `titleraw @s subtitle {"rawtext":[{"text":"${subtitle}"}]}`

        );


    }

}



// =====================
// FIND NEAREST PLAYER
// =====================

function getNearestPlayer(entity) {


    const players =
        entity.dimension.getPlayers({

            location: entity.location,

            maxDistance: ONI_DETECTION_RADIUS

        });



    for (const player of players) {


        if (!isCreative(player)) {


            return player;


        }


    }



    return undefined;

}



// =====================
// FACE PLAYER
// =====================

function facePlayer(entity, player) {


    if (!isEntityValid(entity))
        return;



    const dx =
        player.location.x -
        entity.location.x;



    const dz =
        player.location.z -
        entity.location.z;



    const yaw =
        Math.atan2(

            -dx,

            dz

        ) *
        (180 / Math.PI);



    try {


        entity.setRotation({

            x: 0,

            y: yaw

        });


    } catch {}

}



// =====================
// INTRO PROTECTION EVENTS
// =====================

function enableOniIntroProtection(entity) {


    try {

        entity.triggerEvent(
            "knights:oni_intro_start"
        );


    } catch {}

}



function disableOniIntroProtection(entity) {


    try {

        entity.triggerEvent(
            "knights:oni_intro_end"
        );


    } catch {}

}



// =====================
// INTRO TRACKING
// =====================

const oniIntrosPlayed = new Set();



// =====================
// ONI INTRO SEQUENCE
// =====================

function oniIntro(entity) {


    if (!isEntityValid(entity))
        return;



    setOniState(

        entity,

        ONI_STATES.INTRO

    );



    enableOniIntroProtection(entity);



    const target =
        getOniTarget(entity);



    if (target) {


        facePlayer(

            entity,

            target

        );


    }



    // Roar animation + sound

    try {

        entity.triggerEvent(

            "knights:oni_intro_roar"

        );


    } catch {}



    oniTitle(

        entity,

        "§4THE ONI",

        "§6The Demon Warlord of Ishikari Plain"

    );



    system.runTimeout(() => {


        if (!isEntityValid(entity))
            return;



        oniMessage(

            entity,

            "Your courage has brought you here."

        );


    },40);




    system.runTimeout(() => {


        if (!isEntityValid(entity))
            return;



        oniMessage(

            entity,

            "I am the flame that consumes all who challenge me."

        );


    },100);




    system.runTimeout(() => {


        if (!isEntityValid(entity))
            return;



        try {


            entity.triggerEvent(

                "knights:oni_draw_weapon"

            );


        } catch {}



        oniMessage(

            entity,

            "Draw your sword."

        );


    },140);




    // Begin fight

    system.runTimeout(() => {


        if (!isEntityValid(entity))
            return;



        disableOniIntroProtection(entity);



        setOniState(

            entity,

            ONI_STATES.COMBAT

        );



        setOniCombat(entity);



        try {


            entity.triggerEvent(

                "knights:oni_combat_start"

            );


        } catch {}



        startOniDialogue(entity);



    },200);


}

// =====================
// TAUNT DIALOGUE
// =====================

const tauntLines = [

    "The end approaches.",
    "Come closer.",
    "Do not hide behind your courage.",
    "Show me your resolve.",
    "Prove that you are different.",
    "Impress me.",
    "Survive if you can.",
    "Stand and fight!",
    "Too slow.",
    "Your blade will break before mine.",
    "You cannot escape the flames.",
    "Kneel before the Burning Warlord.",
    "Your courage will turn to ash.",
    "I have burned warriors greater than you.",
    "The fire within me cannot be extinguished.",
    "You disappoint me.",
    "Pathetic.",
    "Is this the limit of your mastery?",
    "Your fear betrays you.",
    "The flames grow hungry."

];




// =====================
// TAUNT TIMER
// =====================

const oniDialogueTimers = new Map();



function startOniDialogue(entity) {


    if (oniDialogueTimers.has(entity.id))
        return;



    function scheduleNextTaunt() {


        const delay =
            Math.floor(
                Math.random() * 201
            ) + 300;
        // 15-25 seconds



        const timer =
            system.runTimeout(() => {



                if (!isEntityValid(entity)) {


                    oniDialogueTimers.delete(entity.id);

                    return;

                }




                const health =
                    entity.getComponent(
                        "minecraft:health"
                    );



                if (
                    !health ||
                    health.currentValue <= 0
                ) {


                    oniDialogueTimers.delete(entity.id);

                    return;

                }




                // Only speak during combat

                if (
                    getOniState(entity)
                    !==
                    ONI_STATES.COMBAT
                ) {


                    scheduleNextTaunt();

                    return;

                }




                const memory =
                    getOniMemory(entity);



                oniMessage(

                    entity,

                    getUniqueLine(

                        tauntLines,

                        memory.taunts

                    )

                );



                scheduleNextTaunt();



            }, delay);



        oniDialogueTimers.set(

            entity.id,

            timer

        );


    }



    scheduleNextTaunt();

}



// =====================
// PHASE 2 DIALOGUE
// =====================

const phaseTwoLines = [

    "The flames grow stronger!",
    "You have awakened my fury.",
    "I will burn this land to ash.",
    "Witness the true power of the Oni.",
    "You have pushed me too far.",
    "The fire only burns brighter!",
    "My true power has been unleashed.",
    "Now you face the wrath of the Burning Warlord.",
    "The flames will consume everything!",
    "I have abandoned mercy.",
    "The battlefield will become your grave.",
    "Your struggle only feeds the fire.",
    "Every strike against me makes me stronger.",
    "You have seen my strength. Now witness my fury.",
    "I am the storm. I am the flame.",
    "Your final moments begin now.",
    "The earth will tremble beneath my feet.",
    "No warrior escapes the burning storm.",
    "Rise, flames of destruction!",
    "This battle ends in ash."

];



// =====================
// ONI AWARENESS SYSTEM
// =====================

function checkOniAwareness(entity) {


    if (!isEntityValid(entity))
        return;



    // Already fighting or in intro

    if (
        getOniState(entity)
        !==
        ONI_STATES.IDLE
    )
        return;



    const player =
        getNearestPlayer(entity);



    if (!player)
        return;



    setOniTarget(

        entity,

        player

    );



    oniIntrosPlayed.add(

        entity.id

    );



    oniIntro(entity);



}



// =====================
// ARENA CHECK LOOP
// =====================

system.runInterval(() => {


    const dimensions = [

        world.getDimension("overworld"),

        world.getDimension("nether"),

        world.getDimension("the_end")

    ];



    for (const dimension of dimensions) {


        for (const entity of dimension.getEntities({

            type: ONI_ID

        })) {



            checkOniAwareness(entity);



        }


    }



},20);



// =====================
// DAMAGE HANDLING
// =====================


// Prevent damage during intro

world.beforeEvents.entityHurt.subscribe(event => {


    const entity =
        event.hurtEntity;



    if (entity.typeId !== ONI_ID)
        return;



    if (

        getOniState(entity)
        ===
        ONI_STATES.INTRO

    ) {


        event.cancel = true;


    }


});



// =====================
// COMBAT + PHASE TRACKING
// =====================

world.afterEvents.entityHurt.subscribe(event => {


    const entity =
        event.hurtEntity;



    const attacker =
        event.damageSource.damagingEntity;




    // Oni damaged

    if (entity.typeId === ONI_ID) {


        setOniCombat(entity);



        const health =
            entity.getComponent(
                "minecraft:health"
            );



        if (!health)
            return;



        const memory =
            getOniMemory(entity);




        // Phase 2

        if (

            health.currentValue <=
            health.defaultValue * 0.5

            &&

            !memory.phaseTwoTriggered

        ) {



            memory.phaseTwoTriggered = true;



            system.runTimeout(() => {



                if (
                    !isEntityValid(entity)
                    ||
                    getOniState(entity)
                    !==
                    ONI_STATES.COMBAT
                )
                    return;



                oniMessage(

                    entity,

                    getUniqueLine(

                        phaseTwoLines,

                        memory.phaseTwo

                    )

                );



                try {


                    entity.triggerEvent(

                        "knights:oni_phase_two"

                    );


                } catch {}



            },40);


        }



    }




    // Oni damages something

    if (

        attacker &&
        attacker.typeId === ONI_ID

    ) {


        setOniCombat(attacker);


    }


});

// =====================
// FINAL PHASE
// =====================

world.afterEvents.entityHurt.subscribe(event => {


    const entity =
        event.hurtEntity;



    if (entity.typeId !== ONI_ID)
        return;



    const health =
        entity.getComponent(
            "minecraft:health"
        );



    if (!health)
        return;



    const memory =
        getOniMemory(entity);



    if (

        health.currentValue <=
        health.defaultValue * 0.15

        &&

        !memory.finalPhaseTriggered

    ) {



        memory.finalPhaseTriggered = true;



        system.runTimeout(() => {



            if (
                !isEntityValid(entity)
                ||
                getOniState(entity)
                !==
                ONI_STATES.COMBAT
            )
                return;



            oniMessage(

                entity,

                "Witness the final flames!"

            );



            try {


                entity.dimension.runCommand(

                    `playsound mob.the_oni.rage @a[r=20] ${entity.location.x} ${entity.location.y} ${entity.location.z} 1 1`

                );


            } catch {}



            try {


                entity.triggerEvent(

                    "knights:oni_final_phase"

                );


            } catch {}



        },20);


    }


});




// =====================
// KILL DIALOGUE
// =====================

const killLines = [

    "Another falls before the Burning Warlord.",
    "Your strength was never enough.",
    "The flames claim another soul.",
    "You fought well... but you were still beneath me.",
    "Another warrior joins the forgotten.",
    "The battlefield grows quiet once more.",
    "Your legend ends here.",
    "The fire consumes all who challenge me.",
    "Another name added to my victories.",
    "You were brave. It changed nothing.",
    "The Oni remains undefeated.",
    "Your defeat will be remembered by no one.",
    "The flames take what they are owed.",
    "Another battle. Another victory.",
    "The battlefield belongs to me.",
    "One less warrior stands before my banner.",
    "My victories continue to grow."

];



function getUniqueKillLine(entity) {


    const memory =
        getOniMemory(entity);



    return getUniqueLine(

        killLines,

        memory.kills

    );


}



// =====================
// ONI KILLS ENTITY
// =====================

world.afterEvents.entityDie.subscribe(event => {


    const killer =
        event.damageSource.damagingEntity;



    if (!killer)
        return;



    if (killer.typeId !== ONI_ID)
        return;



    if (!isEntityValid(killer))
        return;



    // Only combat Oni speaks

    if (

        getOniState(killer)
        !==
        ONI_STATES.COMBAT

    )
        return;



    setOniCombat(killer);



    const victim =
        event.deadEntity; if (!victim || victim.isValid === false) return;



    if (

        victim.typeId === "minecraft:player"

        &&

        isCreative(victim)

    ) {

        return;

    }



    oniMessage(

        killer,

        getUniqueKillLine(killer)

    );


});




// =====================
// DEATH DIALOGUE
// =====================

const deathLines = [

    "Impossible...",
    "A mortal has defeated the flame...",
    "My fire... fades...",
    "I die with honor...",
    "The Burning Warlord... falls...",
    "The general has fallen."

];




// =====================
// ONI DEATH EVENT
// =====================

world.afterEvents.entityDie.subscribe(event => {


    const entity =
        event.deadEntity; if (!entity || entity.isValid === false) return;



    if (entity.typeId !== ONI_ID)
        return;



    const location =
        entity.location;



    const dimension =
        entity.dimension;



    const memory =
        getOniMemory(entity);




    // Stop taunts

    if (

        oniDialogueTimers.has(entity.id)

    ) {


        system.clearRun(

            oniDialogueTimers.get(entity.id)

        );


        oniDialogueTimers.delete(

            entity.id

        );


    }



    // Death message

    system.runTimeout(() => {



        const players =
            dimension.getPlayers({

                location,

                maxDistance:20

            });



        const message =
            getUniqueLine(

                deathLines,

                memory.death

            );



        for (const player of players) {


            if (isCreative(player))
                continue;



            player.sendMessage(

                `§4[The Oni] §r${message}`

            );


        }



    },10);



    cleanupOni(entity.id);


}) // =====================
// CLEANUP FUNCTION
// =====================

function cleanupOni(id) {


    oniCombat.delete(id);


    oniStates.delete(id);


    oniTargets.delete(id);


    oniMemories.delete(id);


    oniIntrosPlayed.delete(id);



    if (

        oniDialogueTimers.has(id)

    ) {


        system.clearRun(

            oniDialogueTimers.get(id)

        );


        oniDialogueTimers.delete(id);


    }


}



// =====================
// SAFETY CLEANUP
// =====================

// Prevents memory leaks if an Oni
// is removed without dying

system.runInterval(() => {



    const dimensions = [

        world.getDimension("overworld"),

        world.getDimension("nether"),

        world.getDimension("the_end")

    ];



    for (const id of oniStates.keys()) {



        let exists = false;



        for (const dimension of dimensions) {



            const oni =
                dimension.getEntities({

                    type: ONI_ID

                }).find(

                    entity =>
                        entity.id === id

                );



            if (oni) {


                exists = true;

                break;


            }


        }



        if (!exists) {


            cleanupOni(id);


        }


    }



},600);