import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:on_hit_command', 'onHitEntity', { target: 'self' });
component.subscribe(({ attackingEntity, hitEntity, itemStack: item }, params) => {
    const target = params.target === 'other' ? hitEntity : attackingEntity;
    if (!target?.isValid || !target.matches({ excludeFamilies: params.ignore_family_filter, excludeTypes: ['minecraft:item'], }))
        return;
    const commands = [params.command].flat();
    for (let i = 0; i < commands.length; i++) {
        try {
            const cmd = commands[i];
            target.runCommand(cmd);
        }
        catch (err) {
            console.error(`[RCLib] ${item?.typeId}/${component.id} failed to run command at index ${i}:\n${err}`);
        }
    }
});
export default component;
