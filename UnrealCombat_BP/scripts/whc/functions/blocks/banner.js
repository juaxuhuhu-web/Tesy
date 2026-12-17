import {
    world,
    system
} from "@minecraft/server";


const ANCHOR_ID = "knights:banner_anchor";
const DISPLAY_ID = "knights:banner_display";


// =============================
// BANNER PLACEMENT
// =============================

world.afterEvents.playerPlaceBlock.subscribe((event)=>{

    const block = event.block;

    if(block.typeId !== ANCHOR_ID)
        return;


    const player = event.player;


    system.run(()=>{


        const rotation =
            getBannerRotation(
                player.getRotation().y
            );


        const banner =
            block.dimension.spawnEntity(
                DISPLAY_ID,
                {
                    x: block.location.x + 0.5,
                    y: block.location.y,
                    z: block.location.z + 0.5
                }
            );


        // Rotate banner display
        banner.setRotation({
            x: 0,
            y: rotation
        });


        // 0 = Yakedo Clan
        banner.setProperty(
            "knights:banner_variant",
            0
        );


        // Store location tag for cleanup
        banner.addTag(
            `banner_${block.location.x}_${block.location.y}_${block.location.z}`
        );


    });

});



// =============================
// REMOVE BANNER DISPLAY
// WHEN ANCHOR IS BROKEN
// =============================

// =============================
// REMOVE BANNER DISPLAY
// WHEN ANCHOR IS BROKEN
// =============================

world.afterEvents.playerBreakBlock.subscribe((event)=>{

    const block = event.block;

    if(block.typeId !== ANCHOR_ID)
        return;


    const location = block.location;


    const tag =
        `banner_${location.x}_${location.y}_${location.z}`;


    system.run(()=>{

        const banners =
            block.dimension.getEntities({
                type: DISPLAY_ID,
                tags: [tag]
            });


        for(const banner of banners){

            banner.remove();

        }

    });

});

// =============================
// 16 DIRECTION ROTATION
// =============================

function getBannerRotation(yaw){


    yaw =
        (yaw % 360 + 360) % 360;


    return (
        Math.floor(
            (yaw + 11.25) / 22.5
        )
        *
        22.5
    );

}