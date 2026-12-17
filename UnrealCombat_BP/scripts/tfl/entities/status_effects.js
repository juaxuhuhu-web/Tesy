import * as server from "@minecraft/server"
const world = server.world

//system.afterEvent.scriptEventReceive.subscribe(data => {
    //const {id, sourceEntity, message} = data;
    //const entities = sourceEntity.dimension.getEntities({maxDistance: 10});

//if (entities.lengh > 0) {
    //entities.forEach(entity => {
    //entity.applyDamage();
    //entity.applyKnockback();
         //})
    //}
//}

world.afterEvents.entityHurt.subscribe(ev => {
    const hurtEntity = ev.hurtEntity;
    const damageSource = ev.damageSource;
    const cause = damageSource.cause
    const damagingEntity = damageSource.damagingEntity;
    if (damagingEntity?.typeId === "fc:fc_cave_spider") {
        hurtEntity.addEffect("poison", 200, { amplifier: 1, showParticles: true });
    }
});
world.afterEvents.entityHurt.subscribe(ev => {
    const hurtEntity = ev.hurtEntity;
    const damageSource = ev.damageSource;
    const cause = damageSource.cause
    const damagingEntity = damageSource.damagingEntity;
    if (damagingEntity?.typeId === "fc:fc_wyvern") {
        hurtEntity.addEffect("poison", 200, { amplifier: 0, showParticles: true });
    }
});
world.afterEvents.entityHurt.subscribe(ev => {
    const hurtEntity = ev.hurtEntity;
    const damageSource = ev.damageSource;
    const cause = damageSource.cause
    const damagingEntity = damageSource.damagingEntity;
    if (damagingEntity?.typeId === "fc:fc_cave_freezing_spider") {
        hurtEntity.addEffect("slowness", 200, { amplifier: 1, showParticles: true });
    }
});

