import { world, system, Player, EquipmentSlot } from '@minecraft/server';
const weaponCategories = {
    "heavy": new Set([
        "lua_ma:katana",
        "lua_ma:diamond_katana",
        "lua_ma:netherite_katana",
        "lua_ma:templar_longsword",
        "lua_ma:diamond_templar_longsword",
        "lua_ma:netherite_templar_longsword",
        "lua_ma:tibetan_spiked_axe",
        "lua_ma:diamond_tibetan_spiked_axe",
        "lua_ma:netherite_tibetan_spiked_axe",
        "lua_ma:sassanid_cavalry_scimitar",
        "lua_ma:diamond_sassanid_cavalry_scimitar",
        "lua_ma:netherite_sassanid_cavalry_scimitar",
        // "lua_ma:lance",
        // "lua_ma:diamond_lance",
        // "lua_ma:netherite_lance",
        "lua_ma:greatsword",
        "lua_ma:diamond_greatsword",
        "lua_ma:netherite_greatsword",
        "lua_ma:mongol_scimitar",
        "lua_ma:diamond_mongol_scimitar",
        "lua_ma:netherite_mongol_scimitar",
        "lua_ma:zweihander",
        "lua_ma:diamond_zweihander",
        "lua_ma:netherite_zweihander",
        "lua_ma:arming_sword",
        "lua_ma:diamond_arming_sword",
        "lua_ma:netherite_arming_sword",
        "lua_ma:claymore",
        "lua_ma:diamond_claymore",
        "lua_ma:netherite_claymore",
        "lua_ma:club",
        "lua_ma:diamond_club",
        "lua_ma:netherite_club",
        "lua_ma:gladius",
        "lua_ma:diamond_gladius",
        "lua_ma:netherite_gladius",
        "lua_ma:tsurugi_blade",
        "lua_ma:diamond_tsurugi_blade",
        "lua_ma:netherite_tsurugi_blade",
    ]),
    "mid": new Set([
        "lua_ma:bearded_axe",
        "lua_ma:diamond_bearded_axe",
        "lua_ma:netherite_bearded_axe",
        "lua_ma:lochaber_axe",
        "lua_ma:diamond_lochaber_axe",
        "lua_ma:netherite_lochaber_axe",
        "lua_ma:viking_raider_axe",
        "lua_ma:diamond_viking_raider_axe",
        "lua_ma:netherite_viking_raider_axe",
        "lua_ma:poleaxe",
        "lua_ma:diamond_poleaxe",
        "lua_ma:netherite_poleaxe",
        "lua_ma:halberd",
        "lua_ma:diamond_halberd",
        "lua_ma:netherite_halberd",
        "lua_ma:heavy_axe",
        "lua_ma:diamond_heavy_axe",
        "lua_ma:netherite_heavy_axe",
        "lua_ma:heavy_war_hammer",
        "lua_ma:diamond_heavy_war_hammer",
        "lua_ma:netherite_heavy_war_hammer",
    ]),
    "light": new Set([
        "lua_ma:morningstar",
        "lua_ma:diamond_morningstar",
        "lua_ma:netherite_morningstar",
        "lua_ma:sai",
        "lua_ma:diamond_sai",
        "lua_ma:netherite_sai",
        "lua_ma:shortsword",
        "lua_ma:diamond_shortsword",
        "lua_ma:netherite_shortsword",
        "lua_ma:kriss_dagger",
        "lua_ma:diamond_kriss_dagger",
        "lua_ma:netherite_kriss_dagger",
        "lua_ma:ainu_hunter_obsidian_knife",
        "lua_ma:dagger",
        "lua_ma:diamond_dagger",
        "lua_ma:netherite_dagger",
        "lua_ma:dacian_blade",
        "lua_ma:diamond_dacian_blade",
        "lua_ma:netherite_dacian_blade",
    ]),
    "pierce": new Set([
        "lua_ma:pitchfork",
        "lua_ma:diamond_pitchfork",
        "lua_ma:netherite_pitchfork",
        // "lua_ma:ranseur",
        // "lua_ma:diamond_ranseur",
        // "lua_ma:netherite_ranseur",
        "lua_ma:spear",
        "lua_ma:diamond_spear",
        "lua_ma:netherite_spear",
        // "lua_ma:maori_taiaha",
    ]),
};
const animCategories = {
    "light": [
        "animation.lua_ma.attack1_tpp",
        "animation.lua_ma.attack2_tpp",
        "animation.lua_ma.attack3_tpp",
    ],
    "mid": [
        "animation.lua_ma.attack4_tpp",
        "animation.lua_ma.attack5_tpp",
        "animation.lua_ma.attack6_tpp",
    ],
    "heavy": [
        "animation.lua_ma.attack7_tpp",
        "animation.lua_ma.attack8_tpp",
        "animation.lua_ma.attack9_tpp",
    ],
    "pierce": [
        "animation.lua_ma.attack10_tpp",
        "animation.lua_ma.attack11_tpp",
        "animation.lua_ma.attack12_tpp",
    ],
};
function getWeaponCategory(weaponName) {
    for (const [category, weapons] of Object.entries(weaponCategories)) {
        if (weapons.has(weaponName)) {
            return category;
        }
    }
    return null;
}
const hitTimers = new Map();
const hitCombos = new Map();
const inCombos = new Map();
world.afterEvents.entityHitEntity.subscribe((event) => {
    const { damagingEntity, hitEntity } = event;
    if (!(damagingEntity instanceof Player))
        return;
    const mainHandItem = damagingEntity.getComponent("minecraft:equippable")?.getEquipmentSlot(EquipmentSlot.Mainhand);
    if (!mainHandItem || !getWeaponCategory(mainHandItem.typeId))
        return;
    const timer = hitTimers.get(damagingEntity.id);
    let combo = hitCombos.get(damagingEntity.id) ?? 0;
    if (timer <= 2 && inCombos.get(damagingEntity.id))
        return;
    const weaponCat = getWeaponCategory(mainHandItem.typeId);
    const animCat = animCategories[weaponCat];
    hitTimers.set(damagingEntity.id, 0);
    inCombos.set(damagingEntity.id, true);
    damagingEntity.playAnimation(`${animCat[combo]}`, { blendOutTime: 0.2, stopExpression: "query.any_animation_finished", });
    hitCombos.set(damagingEntity.id, combo + 1);
    const newCombo = hitCombos.get(damagingEntity.id);
    if (newCombo >= 3) {
        hitCombos.set(damagingEntity.id, 0);
    }
});
system.runInterval(() => {
    for (const player of world.getPlayers()) {
        const currentTime = hitTimers.get(player.id) ?? null;
        const currentCombo = inCombos.get(player.id) ?? false;
        if (!currentCombo)
            return;
        if (currentTime === null)
            continue;
        hitTimers.set(player.id, currentTime + 1);
        const updated = hitTimers.get(player.id);
        if (updated >= 8) {
            hitCombos.set(player.id, 0);
            inCombos.set(player.id, false);
            hitTimers.set(player.id, 0);
        }
    }
}, 5);
