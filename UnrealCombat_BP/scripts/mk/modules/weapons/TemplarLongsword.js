import { WeaponManager } from "../../libraries/WeaponManager";
const Sword = new WeaponManager(/lua_ma:(\D*_)?templar_longsword/);
// Sword.registerTick('Two handed animation', (player) => {
//     if (player.equippable.getEquipment(EquipmentSlot.Offhand)) return;
//     player.playAnimation('animation.lua_ma.heavy_sword_tp');
// });
