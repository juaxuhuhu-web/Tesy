import {
    world,
    system,
    ItemStack
} from "@minecraft/server";


// =============================
// SETTINGS
// =============================

const CHECK_INTERVAL = 600;

const AMBUSH_CHANCE = 0.08;

const MIN_RONIN = 3;
const MAX_RONIN = 6;


// =============================
// MUSIC SETTINGS
// =============================

const AMBUSH_MUSIC_RADIUS = 48;

const AMBUSH_MUSIC =
    "music.ronin_ambush";


// =============================
// SPAWN SETTINGS
// =============================

const MIN_AMBUSH_RADIUS = 8;
const MAX_AMBUSH_RADIUS = 12;


// =============================
// THIEF SETTINGS
// =============================

const RONIN_STEAL_CHANCE = 0.5;

// 5 seconds
const THIEF_DELAY = 100;

const THIEF_CIRCLE_RADIUS = 7;

const THIEF_ESCAPE_TIME = 80;


// =============================
// AMBUSH SETTINGS
// =============================

const RONIN_MARK_DISTANCE = 10;

const AMBUSH_END_RADIUS = 48;


// 5 minutes
const AMBUSH_TIMEOUT = 6000;


// 7 minutes
const AMBUSH_COOLDOWN = 8400;


const REQUIRED_BIOME =
    "knights:fir_forest";


// =============================
// ACTIVE EVENTS
// =============================

const activeAmbushes = new Map();

const ambushCooldowns = new Map();

let nextAmbushId = 0;



// =============================
// AUTOMATIC AMBUSH CHECK
// =============================

system.runInterval(() => {

    for (const player of world.getPlayers()) {


        if (
            activeAmbushes.has(player.id)
        )
            continue;



        const cooldown =
            ambushCooldowns.get(player.id);



        if (
            cooldown &&
            system.currentTick < cooldown
        )
            continue;



        const biome =
            player.dimension.getBiome(
                player.location
            );



        if (!biome)
            continue;



        if (
            biome.id !== REQUIRED_BIOME
        )
            continue;



        if (
            Math.random() > AMBUSH_CHANCE
        )
            continue;



        startRoninAmbush(player);

    }


}, CHECK_INTERVAL);




// =============================
// MANUAL TRIGGER
// /scriptevent knights:ronin_ambush
// =============================

system.afterEvents.scriptEventReceive.subscribe(event => {


    if (
        event.id !==
        "knights:ronin_ambush"
    )
        return;



    const player =
        event.sourceEntity;



    if (!player)
        return;



    startRoninAmbush(player);

});

// =============================
// START AMBUSH
// =============================

function startRoninAmbush(player) {


    if (
        activeAmbushes.has(player.id)
    )
        return;



    const id =
        nextAmbushId++;



    const tag =
        `ronin_ambush_${id}`;



    const ambushLocation = {

        x: player.location.x,

        y: player.location.y,

        z: player.location.z

    };



    activeAmbushes.set(
        player.id,
        {

            id,

            tag,

            total: 0,

            remaining: 0,


            startTick:
                system.currentTick,


            location:
                ambushLocation

        }
    );



    player.sendMessage(
        "§7A cold wind passes through the fir trees..."
    );



    player.playSound?.(
        "mob.wither.spawn",
        {
            volume: 1,
            pitch: 0.8
        }
    );



    // Play music for nearby players

    playAmbushMusicNearby(
        ambushLocation
    );



    system.runTimeout(() => {


        spawnRonin(
            player,
            tag
        );



        startAmbushCounter(
            player,
            tag
        );



        player.sendMessage(
            "§cRonin Ambush!"
        );


    }, 60);


}




// =============================
// SPAWN RONIN
// =============================

function spawnRonin(
    player,
    ambushTag
){

    const dimension =
        player.dimension;



    const ambush =
        activeAmbushes.get(
            player.id
        );



    if (!ambush)
        return;



    const count =
        Math.floor(
            Math.random() *
            (
                MAX_RONIN -
                MIN_RONIN +
                1
            )
        )
        +
        MIN_RONIN;



    for (
        let i = 0;
        i < count;
        i++
    ){


        const angle =
            Math.random() *
            Math.PI *
            2;



        const distance =
            MIN_AMBUSH_RADIUS +
            Math.random() *
            (
                MAX_AMBUSH_RADIUS -
                MIN_AMBUSH_RADIUS
            );



        const location = {

            x:
                Math.floor(
                    player.location.x +
                    Math.cos(angle) *
                    distance +
                    (Math.random() - 0.5) * 8
                ),


            y:
                Math.floor(
                    player.location.y + 2
                ),


            z:
                Math.floor(
                    player.location.z +
                    Math.sin(angle) *
                    distance +
                    (Math.random() - 0.5) * 8
                )

        };



        const ronin =
            dimension.spawnEntity(
                "knights:ronin",
                location
            );



        ronin.triggerEvent(
            "knights:ambush_spawn"
        );



        ronin.addTag(
            "ronin_ambush"
        );


        ronin.addTag(
            ambushTag
        );

    }



    ambush.total =
        dimension.getEntities({

            tags:[
                ambushTag
            ]

        }).length;



    ambush.remaining =
        ambush.total;



    activeAmbushes.set(
        player.id,
        ambush
    );



    assignRoninThief(
        player,
        ambushTag
    );

}




// =============================
// AMBUSH MUSIC
// =============================

function playAmbushMusicNearby(location) {

    for (
        const player of world.getPlayers()
    ){

        const dx =
            player.location.x - location.x;

        const dy =
            player.location.y - location.y;

        const dz =
            player.location.z - location.z;



        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy +
                dz * dz
            );



        if (
            distance <= AMBUSH_MUSIC_RADIUS
        ){

            player.playMusic(
                AMBUSH_MUSIC,
                {
                    volume: 1,
                    fade: 1,
                    loop: true
                }
            );

        }

    }

}

// =============================
// THIEF SELECTION
// =============================

function assignRoninThief(
    player,
    ambushTag
){

    if (
        Math.random() >
        RONIN_STEAL_CHANCE
    )
        return;



    const ronin =
        player.dimension.getEntities({

            tags:[
                ambushTag
            ]

        });



    if (
        ronin.length === 0
    )
        return;



    const thief =
        ronin[
            Math.floor(
                Math.random() *
                ronin.length
            )
        ];



    thief.addTag(
        "ronin_thief"
    );


    thief.addTag(
        "ronin_pending_steal"
    );



    thief.addTag(
        "ambush_player_" +
        player.id
    );



    thief.nameTag =
        "§8Watching Ronin";



    player.sendMessage(
        "§8You feel as though someone is watching..."
    );



    system.runTimeout(()=>{


        if (
            !thief.isValid
        )
            return;



        if (
            !player.isValid
        )
            return;



        if (
            !thief.hasTag(
                "ronin_pending_steal"
            )
        )
            return;



        const stolen =
            stealRandomItem(
                player
            );



        if (
            !stolen
        ){

            thief.removeTag(
                "ronin_pending_steal"
            );

            return;

        }



        thief.removeTag(
            "ronin_pending_steal"
        );



        thief.addTag(
            "ronin_has_stolen_item"
        );



        thief.addTag(
            "ronin_running"
        );



        thief.nameTag =
            "§cThief Ronin";



        thief.addTag(
            "stolen_item_" +
            stolen.typeId.replace(
                "minecraft:",
                ""
            )
        );



        thief.addTag(
            "amount_" +
            stolen.amount
        );



        player.playSound?.(
            "random.pop",
            {
                volume:1,
                pitch:1.2
            }
        );



        player.sendMessage(
            "§cA ronin stole your "
            +
            stolen.typeId.replace(
                "minecraft:",
                ""
            )
            +
            "!"
        );



        system.runTimeout(()=>{


            if (
                thief.isValid
            ){

                thief.removeTag(
                    "ronin_running"
                );

            }


        }, THIEF_ESCAPE_TIME);



    }, THIEF_DELAY);


}




// =============================
// REMOVE RANDOM INVENTORY ITEM
// =============================

function stealRandomItem(
    player
){

    const inventory =
        player.getComponent(
            "minecraft:inventory"
        );



    if (
        !inventory
    )
        return null;



    const container =
        inventory.container;



    const slots = [];



    for (
        let i = 9;
        i < container.size;
        i++
    ){

        const item =
            container.getItem(i);



        if (
            item
        ){

            slots.push(i);

        }

    }



    if (
        slots.length === 0
    )
        return null;



    const slot =
        slots[
            Math.floor(
                Math.random() *
                slots.length
            )
        ];



    const item =
        container.getItem(slot);



    container.setItem(
        slot,
        undefined
    );



    return item;

}




// =============================
// THIEF KILLED BEFORE STEALING
// =============================

world.afterEvents.entityDie.subscribe(event=>{


    const entity =
        event.deadEntity; if (!entity || entity.isValid === false) return;



    if (
        !entity.hasTag(
            "ronin_pending_steal"
        )
    )
        return;



    for (
        const player of world.getPlayers()
    ){


        if (
            entity.hasTag(
                "ambush_player_" +
                player.id
            )
        ){

            player.sendMessage(
                "§aYou caught the thief before he could steal anything."
            );

        }

    }


});

// =============================
// THIEF AI
// =============================

system.runInterval(()=>{


    for (
        const player of world.getPlayers()
    ){


        const thieves =
            player.dimension.getEntities({

                tags:[
                    "ronin_thief"
                ]

            });



        for (
            const thief of thieves
        ){


            if (
                !thief.isValid
            )
                continue;



            // Make sure this thief belongs
            // to this player's ambush

            if (
                !thief.hasTag(
                    "ambush_player_" +
                    player.id
                )
            )
                continue;



            const dx =
                player.location.x -
                thief.location.x;



            const dz =
                player.location.z -
                thief.location.z;



            const distance =
                Math.sqrt(
                    dx * dx +
                    dz * dz
                );



            // =============================
            // WAITING TO STEAL
            // =============================

            if (
                thief.hasTag(
                    "ronin_pending_steal"
                )
            ){


                if (
                    distance >
                    THIEF_CIRCLE_RADIUS
                ){

                    moveTowards(
                        thief,
                        player,
                        0.15
                    );

                }
                else{

                    circlePlayer(
                        thief,
                        player
                    );

                }



                if (
                    system.currentTick % 20 === 0
                ){

                    thief.dimension.spawnParticle(
                        "minecraft:basic_smoke_particle",
                        {

                            x:
                                thief.location.x,

                            y:
                                thief.location.y + 1,

                            z:
                                thief.location.z

                        }
                    );

                }



                continue;

            }




            // =============================
            // RUN AFTER STEALING
            // =============================

            if (
                thief.hasTag(
                    "ronin_running"
                )
            ){

                runAway(
                    thief,
                    player
                );

            }


        }


    }


},2);




// =============================
// CIRCLE PLAYER
// =============================

function circlePlayer(
    thief,
    player
){

    const angle =
        Math.atan2(
            thief.location.z - player.location.z,
            thief.location.x - player.location.x
        ) + 0.25;



    const targetX =
        player.location.x +
        Math.cos(angle) *
        THIEF_CIRCLE_RADIUS;



    const targetZ =
        player.location.z +
        Math.sin(angle) *
        THIEF_CIRCLE_RADIUS;



    let dx =
        targetX -
        thief.location.x;



    let dz =
        targetZ -
        thief.location.z;



    const length =
        Math.sqrt(
            dx * dx +
            dz * dz
        );



    if (
        length > 0.001
    ){

        dx /= length;
        dz /= length;



        thief.applyImpulse({

            x:
                dx * 0.08,

            y:0,

            z:
                dz * 0.08

        });

    }



    try {

        thief.lookAt(
            player.location
        );

    }
    catch {}

}




// =============================
// MOVE TOWARDS PLAYER
// =============================

function moveTowards(
    thief,
    player,
    strength
){

    let dx =
        player.location.x -
        thief.location.x;



    let dz =
        player.location.z -
        thief.location.z;



    const length =
        Math.sqrt(
            dx * dx +
            dz * dz
        );



    if (
        length <= 0.001
    )
        return;



    dx /= length;
    dz /= length;



    thief.applyImpulse({

        x:
            dx * strength,

        y:0,

        z:
            dz * strength

    });

}




// =============================
// RUN AWAY
// =============================

function runAway(
    thief,
    player
){

    let dx =
        thief.location.x -
        player.location.x;



    let dz =
        thief.location.z -
        player.location.z;



    const length =
        Math.sqrt(
            dx * dx +
            dz * dz
        );



    if (
        length <= 0.001
    )
        return;



    dx /= length;
    dz /= length;



    thief.applyImpulse({

        x:
            dx * 0.18,

        y:0,

        z:
            dz * 0.18

    });



    try {

        thief.lookAt(
            player.location
        );

    }
    catch {}

}

// =============================
// AMBUSH COUNTER
// =============================

function startAmbushCounter(
    player,
    ambushTag
){

    const counter =
        system.runInterval(()=>{


            const ambush =
                activeAmbushes.get(
                    player.id
                );



            if(
                !ambush
            ){

                system.clearRun(
                    counter
                );

                return;

            }



            // =============================
            // TIMEOUT
            // =============================

            if(
                system.currentTick -
                ambush.startTick >=
                AMBUSH_TIMEOUT
            ){

                system.clearRun(
                    counter
                );


                endAmbush(
                    player,
                    ambushTag,
                    "§7The remaining ronin disappear into the forest."
                );

                return;

            }



            // =============================
            // DISTANCE CHECK
            // =============================

            const dx =
                player.location.x -
                ambush.location.x;



            const dz =
                player.location.z -
                ambush.location.z;



            const distance =
                Math.sqrt(
                    dx * dx +
                    dz * dz
                );



            if(
                distance >
                AMBUSH_END_RADIUS
            ){

                system.clearRun(
                    counter
                );


                endAmbush(
                    player,
                    ambushTag,
                    "§7The ronin vanish into the forest."
                );

                return;

            }



            const ronin =
                player.dimension.getEntities({

                    tags:[
                        ambushTag
                    ]

                });



            ambush.remaining =
                ronin.length;



            activeAmbushes.set(
                player.id,
                ambush
            );



            updateRoninBar(
                player,
                ambush.remaining,
                ambush.total
            );



            showRoninMarkers(
                player,
                ambushTag
            );



            if(
                ambush.remaining <= 0
            ){

                system.clearRun(
                    counter
                );


                endAmbush(
                    player,
                    ambushTag,
                    "§7The forest falls silent..."
                );

            }


        },20);

}



// =============================
// RONIN MARKERS
// =============================

function showRoninMarkers(
    player,
    ambushTag
){

    const ronin =
        player.dimension.getEntities({

            tags:[
                ambushTag
            ]

        });



    for(
        const enemy of ronin
    ){

        const dx =
            enemy.location.x -
            player.location.x;


        const dz =
            enemy.location.z -
            player.location.z;



        const distance =
            Math.sqrt(
                dx * dx +
                dz * dz
            );



        if(
            distance <
            RONIN_MARK_DISTANCE
        )
            continue;



        try {

            enemy.dimension.runCommand(
                `particle minecraft:basic_flame_particle ${enemy.location.x} ${enemy.location.y + 2} ${enemy.location.z}`
            );

        }
        catch {}

    }

}



// =============================
// ACTION BAR
// =============================

function updateRoninBar(
    player,
    remaining,
    total
){

    if(
        total <= 0
    )
        return;



    const filled =
        Math.floor(
            remaining /
            total *
            20
        );



    const bar =
        "█".repeat(
            Math.max(
                0,
                filled
            )
        )
        +
        "░".repeat(
            20 -
            Math.max(
                0,
                filled
            )
        );



    player.onScreenDisplay.setActionBar(
        `§c⚔ Ronin Ambush\n§f${bar} §7${remaining}/${total}`
    );

}


// =============================
// RECOVER STOLEN ITEMS
// =============================

world.afterEvents.entityDie.subscribe(event => {

    const entity =
        event.deadEntity; if (!entity || entity.isValid === false) return;


    if (
        !entity.hasTag("ronin_thief")
    )
        return;


    if (
        !entity.hasTag("ronin_has_stolen_item")
    )
        return;



    const tags =
        entity.getTags();



    const itemTag =
        tags.find(tag =>
            tag.startsWith("stolen_item_")
        );


    const amountTag =
        tags.find(tag =>
            tag.startsWith("amount_")
        );



    if (
        !itemTag ||
        !amountTag
    )
        return;



    const itemId =
        "minecraft:" +
        itemTag.replace(
            "stolen_item_",
            ""
        );



    const amount =
        Number(
            amountTag.replace(
                "amount_",
                ""
            )
        );



    if (
        amount <= 0
    )
        return;



    // Drop recovered item
    entity.dimension.spawnItem(
        new ItemStack(
            itemId,
            amount
        ),
        entity.location
    );



    // Notify nearby players
    for (
        const player of world.getPlayers()
    ){

        const dx =
            player.location.x -
            entity.location.x;

        const dy =
            player.location.y -
            entity.location.y;

        const dz =
            player.location.z -
            entity.location.z;


        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy +
                dz * dz
            );


        if (
            distance <= 32
        ){

            player.sendMessage(
                "§aYou recovered your stolen item!"
            );


            player.playSound?.(
                "random.orb",
                {
                    volume:1,
                    pitch:1.2
                }
            );

        }

    }

});

// =============================
// REMOVE RONIN
// =============================

function removeAmbushRonin(
    player,
    ambushTag
){

    const ronin =
        player.dimension.getEntities({

            tags:[
                ambushTag
            ]

        });



    for(
        const entity of ronin
    ){

        if(
            entity.isValid
        )
            entity.remove();

    }

}



// =============================
// STOP MUSIC NEARBY
// =============================

function stopAmbushMusicNearby(
    location
){

    for(
        const player of world.getPlayers()
    ){

        const dx =
            player.location.x -
            location.x;


        const dy =
            player.location.y -
            location.y;


        const dz =
            player.location.z -
            location.z;



        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy +
                dz * dz
            );



        if(
            distance <= AMBUSH_MUSIC_RADIUS
        ){

            player.dimension.runCommand(
                "music stop 5"
            );

        }

    }

}



// =============================
// END AMBUSH
// =============================

function endAmbush(
    player,
    ambushTag,
    message
){

    if(
        !activeAmbushes.has(
            player.id
        )
    )
        return;



    const ambush =
        activeAmbushes.get(
            player.id
        );



    if(
        !ambush
    )
        return;



    player.onScreenDisplay.setActionBar(
        message
    );



    player.playSound?.(
        "random.levelup",
        {
            volume:0.7,
            pitch:0.8
        }
    );



    system.runTimeout(()=>{

        stopAmbushMusicNearby(
            ambush.location
        );

    },100);



    system.runTimeout(()=>{

        if(
            player.isValid
        ){

            removeAmbushRonin(
                player,
                ambushTag
            );

        }

    },120);



    system.runTimeout(()=>{

        if(
            player.isValid
        ){

            player.onScreenDisplay.setActionBar(
                ""
            );

        }

    },220);



    system.runTimeout(()=>{

        activeAmbushes.delete(
            player.id
        );

    },240);



    ambushCooldowns.set(
        player.id,
        system.currentTick +
        AMBUSH_COOLDOWN
    );

}