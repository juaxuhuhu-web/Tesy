import {
    world
} from "@minecraft/server";


const STRIPPABLE_BLOCKS = {

    "knights:fir_log":
        "knights:stripped_fir_log",

    "knights:fir_wood":
        "knights:stripped_fir_wood"

};


world.beforeEvents.playerInteractWithBlock.subscribe((event) => {

    const block = event.block;
    const player = event.player;
    const item = event.itemStack;


    if (!item) return;


    const blockId = block.typeId;


    if (!STRIPPABLE_BLOCKS[blockId]) return;


    const axe = item.typeId.includes("_axe");


    if (!axe) return;


    event.cancel = true;


    const stripped =
        STRIPPABLE_BLOCKS[blockId];


    const permutation =
        block.permutation;


    block.setType(stripped);


    block.setPermutation(permutation);

});