import { world, system, ItemStack, BlockPermutation, MolangVariableMap } from "@minecraft/server";
import { fence_Manager } from './fence_manager'

system.beforeEvents.startup.subscribe(initEvent => {

    initEvent.blockComponentRegistry.registerCustomComponent('knights:reset_top', {
        onPlayerBreak: e => {
            const block = e.block
            block.above(1).setPermutation(BlockPermutation.resolve('minecraft:air'))
        },
    });
    initEvent.blockComponentRegistry.registerCustomComponent('knights:reset_bottom', {
        onPlayerBreak: e => {
            const block = e.block
            block.below(1).setPermutation(BlockPermutation.resolve('minecraft:air'))
        },
    });
    initEvent.blockComponentRegistry.registerCustomComponent('knights:fence_place', {
        onPlace: e => {
            const block = e.block
            block.setPermutation(block.permutation.withState('knights:on_placed', true))
        },
    });
    //Slab Related
    initEvent.blockComponentRegistry.registerCustomComponent('knights:grass_to_dirt', {
        onTick: e => {
            const block = e.block
            if (block.below(1).typeId == 'minecraft:grass') {
                block.below(1).setPermutation(BlockPermutation.resolve("minecraft:dirt"))
            }
        },
    });
    initEvent.blockComponentRegistry.registerCustomComponent('knights:double_slab', {
        onPlayerInteract: e => {
            const block = e.block
            const player = e.player
            const item = e.player.getComponent('equippable').getEquipment('Mainhand')
            double_slab(block, item, player, "template")
        },
    });
    //Doors
    initEvent.blockComponentRegistry.registerCustomComponent('knights:open', {
        onPlayerInteract: e => {
            const block = e.block
            const player = e.player
            const item = e.player.getComponent('equippable').getEquipment('Mainhand')
            if (block.hasTag('knights:trapdoor')) {
                if (block.permutation.getState('knights:is_open') == false) {
                    block.setPermutation(block.permutation.withState('knights:is_open', true))
                    block.dimension.playSound?.('open.wooden_trapdoor', block.center())
                }
                else if (block.permutation.getState('knights:is_open') == true) {
                    block.setPermutation(block.permutation.withState('knights:is_open', false))
                    block.dimension.playSound?.('close.wooden_trapdoor', block.center())
                }
            }
            if (block.hasTag('knights:fence_gate')) {
                if (block.permutation.getState('knights:is_open') == false) {
                    block.setPermutation(block.permutation.withState('knights:is_open', true))
                    block.dimension.playSound?.('open.fence_gate', block.center())
                }
                else if (block.permutation.getState('knights:is_open') == true) {
                    block.setPermutation(block.permutation.withState('knights:is_open', false))
                    block.dimension.playSound?.('close.fence_gate', block.center())
                }
            }
        },
    });
    initEvent.blockComponentRegistry.registerCustomComponent('knights:door_open', {
        onPlayerInteract: e => {
            const block = e.block
            const player = e.player
            const item = e.player.getComponent('equippable').getEquipment('Mainhand')
            if (block.hasTag('knights:door')) {
                if (block.permutation.getState('knights:is_open') == false) {
                    door_open_close(block, true)
                    if (!(block.hasTag("knights:door_top"))) {
                        door_open_close(block.above(1), true)
                    }
                    if (block.hasTag("knights:door_top")) {
                        door_open_close(block.below(1), true)
                    }
                }
            }

        },
    });
    initEvent.blockComponentRegistry.registerCustomComponent('knights:door_close', {
        onPlayerInteract: e => {
            const block = e.block
            const player = e.player
            const item = e.player.getComponent('equippable').getEquipment('Mainhand')
            if (block.hasTag('knights:door')) {
                if (block.permutation.getState('knights:is_open') == true) {
                    door_open_close(block, false)
                    if (!(block.hasTag("knights:door_top"))) {
                        door_open_close(block.above(1), false)
                    }
                    if (block.hasTag("knights:door_top")) {
                        door_open_close(block.below(1), false)
                    }
                }
            }

        },
    });
    initEvent.blockComponentRegistry.registerCustomComponent('knights:door_place', {
        onPlace: e => {
            const block = e.block

            switch (block.typeId) {
                case "knights:fir_door_bottom":
                    block.above(1).setPermutation(BlockPermutation.resolve("knights:fir_door_top"))
                    block.above(1).setPermutation(block.above(1).permutation.withState('minecraft:cardinal_direction', block.permutation.getState('minecraft:cardinal_direction')))
                    break;

                case "knights:fir_door_bottom_flipped":

                    block.above(1).setPermutation(BlockPermutation.resolve("knights:fir_door_top_flipped"))
                    block.above(1).setPermutation(block.above(1).permutation.withState('minecraft:cardinal_direction', block.permutation.getState('minecraft:cardinal_direction')))
                    break;
            }
        },
    });
});


//Decrement stack
export function decrementstack(item, user) {
    if (!(item?.typeId == undefined)) {
        if (item.amount > 1) {
            item.amount--;
            user.getComponent('equippable').setEquipment('Mainhand', item)
        }
        else if (item.amount === 1) {
            user.getComponent('equippable').setEquipment('Mainhand', undefined)
        }
    }
}

function double_slab(block, item, player, type) {
    let req = "knights:" + type + "_slab"
    if (block.typeId == req && item?.typeId == req) {
        block.dimension.playSound?.('use.wood', block.center())
        decrementstack(item, player)
        block.setPermutation(BlockPermutation.resolve("knights:" + type + "_double_slab"))
    }
}

export function adjustItemDamage(playerEquip, itemStack, damageToAdd, slot) {
    const durabilityComp = itemStack.getComponent('minecraft:durability');
    if (!durabilityComp) return;
    if (durabilityComp.damage === durabilityComp.maxDurability && playerEquip) {
        playerEquip.setItem(slot, undefined);
    } else {
        durabilityComp.damage = Math.min(durabilityComp.damage + damageToAdd, durabilityComp.maxDurability);
        if (durabilityComp.damage === durabilityComp.maxDurability) {
            playerEquip.setItem(slot, undefined);
        } else {
            playerEquip.setItem(slot, itemStack);
        }
    }
}

function door_open_close(block, istrue) {
    block.setPermutation(block.permutation.withState('knights:is_open', istrue))
    if (!(block.hasTag('knights:door_top')) && istrue == true) {
        block.dimension.playSound?.('open.wooden_door', block.center())
    }
    if (!(block.hasTag('knights:door_top')) && istrue == false) {
        block.dimension.playSound?.('close.wooden_door', block.center())
    }

}
world.afterEvents.playerBreakBlock.subscribe((data) => {
    fence_Manager.updateFencesAround(data.block)
})
world.afterEvents.playerPlaceBlock.subscribe((data) => {
    fence_Manager.updateFencesAround(data.block)
})
