import { EntityDamageCause } from "@minecraft/server";
import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:on_backstab', 'onHitEntity');
component.subscribe(({ hitEntity: target, attackingEntity: attacker, itemStack: item }, { extra_damage }) => {
    if (extra_damage === undefined)
        throw new Error(`[RCLib] ${item?.typeId}/${component.id} did not specify "extra_damage"`);
    const { y: rotY1 } = target.getRotation();
    const { y: rotY2 } = attacker.getRotation();
    if (!isInBack(rotY1, rotY2, 50))
        return;
    target.applyDamage(Number(extra_damage), {
        cause: EntityDamageCause.override,
        damagingEntity: attacker,
    });
});
function isInBack(rot1, rot2, threshold) {
    const adjustedYourRotation = ((rot2 + 180) % 360) - 180;
    const adjustedEntityRotation = ((rot1 + 180) % 360) - 180;
    const rotationDifference = Math.abs(adjustedYourRotation - adjustedEntityRotation);
    return rotationDifference <= threshold;
}
export default component;
