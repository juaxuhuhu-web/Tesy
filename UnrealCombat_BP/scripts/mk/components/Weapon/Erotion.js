import { EquipmentSlot } from "@minecraft/server";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:erotion', 'onHitEntity');
component.subscribe(({ hadEffect, hitEntity: target }, params) => {
    if (!hadEffect)
        return;
    const equippable = target.equippable;
    if (!equippable)
        return;
    for (const slot of Object.values(EquipmentSlot)) {
        if (slot === EquipmentSlot.Mainhand || slot === EquipmentSlot.Offhand)
            continue;
        const item = equippable.getEquipment(slot);
        const durability = item?.durability;
        if (!durability)
            continue;
        if (durability.damage + params.value > durability.maxDurability) {
            equippable.setEquipment(EquipmentSlot.Mainhand);
            if (target.isPlayer())
                target.playSound('random.break');
            continue;
        }
        const enchantable = item.enchantable;
        const unbreaking = enchantable?.getEnchantment('unbreaking')?.level ?? 0;
        if (Math.random() * 100 <= (100 / (unbreaking + 1)))
            durability.damage += params.value;
        equippable.setEquipment(slot, item);
    }
});
export default component;
