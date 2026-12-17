import { WeaponManager } from "../../libraries/WeaponManager";
const Hammer = new WeaponManager(/lua_ma:(\D*_)?war_hammer/);
// Hammer.registerTick('Two handed animation', (player) => {
//     if (player.equippable.getEquipment(EquipmentSlot.Offhand)) return;
//     player.playAnimation('animation.lua_ma.heavy_sword_tp');
// });
