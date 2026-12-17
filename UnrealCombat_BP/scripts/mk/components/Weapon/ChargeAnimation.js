import { Component } from "../../libraries/Component";
import { afterEvents } from "../../libraries/utils";
const component = new Component('lua_ma:bow_animation', '', { animation: '' });
afterEvents.itemStartUse.subscribe(({ itemStack: item, source: player }) => {
    const params = component.getParamsFrom(item);
    if (params === null)
        return;
    if (!player.runCommand('testfor @s[hasitem={item=arrow,location=slot.inventory}]').successCount)
        return;
    player.playAnimation(params.animation, {
        stopExpression: `!query.is_using_item || !query.is_item_name_any('slot.weapon.mainhand', 1, '${item.typeId}')`,
        controller: item.typeId,
        nextState: 'none',
        blendOutTime: 0,
    });
});
export default component;
