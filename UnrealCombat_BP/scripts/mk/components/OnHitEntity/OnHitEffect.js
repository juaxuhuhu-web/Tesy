import { Component } from "../../libraries/Component";
const component = new Component('lua_ma:on_hit_effect', 'onHitEntity', { chance: 1, duration: 20 });
component.subscribe(({ hitEntity: target, itemStack: item }, params) => {
    if (!params.effect_id)
        throw new Error(`"${item?.typeId}" did not specify effect_id at "${component.id}"`);
    target.addEffect(params.effect_id, params.duration ?? 20, {
        showParticles: params.show_particles,
        amplifier: params.amplifier,
    });
});
export default component;
