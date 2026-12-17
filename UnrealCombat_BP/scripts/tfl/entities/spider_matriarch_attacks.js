import { world, system } from '@minecraft/server'

system.afterEvents.scriptEventReceive.subscribe((data) => {

    
    const { id, sourceEntity, message } = data;
    if (id === `fc:spider_matriarch_jump`) {
        // Divide the message in two parts
        const [horizontalForce, verticalForce] = message.split(' ');

        // Convert the text to number
        const horizontalForceNum = 2;
        const verticalForceNum = 0.75;

        if (!isNaN(horizontalForceNum) && !isNaN(verticalForceNum)) {
            sourceEntity?.applyImpulse({ x: sourceEntity.getViewDirection().x * horizontalForceNum, y: verticalForceNum, z: sourceEntity.getViewDirection().z * horizontalForceNum })
        };
    };
    if (id === `fc:spider_matriarch_area_damage`) {const entities = sourceEntity.dimension.getEntities({maxDistance: 5, location: sourceEntity.location});
    if (entities.length > 0) {
      entities.forEach(entity => {
        entitiy.applyDamage(15, {cause: "entityAttack"})
      })
    }

    };
})