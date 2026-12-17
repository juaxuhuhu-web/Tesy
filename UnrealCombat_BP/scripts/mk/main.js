import { afterEvents } from "./libraries/utils";
import { DamageItem } from "./libraries/Durability";
import { SetLore } from "./libraries/Lore";
import { system } from "@minecraft/server";
import CustomComponents from "./components/index";
export const Components = new Map();
system.beforeEvents.startup.subscribe(({ itemComponentRegistry: ItemRegistry }) => {
    for (const component of CustomComponents) {
        const { id, event, defaults } = component;
        const list = Components.get(event) ?? [];
        list.push(component);
        Components.set(event, list);
        try {
            ItemRegistry.registerCustomComponent(id, event.length ? {
                [event]: (data, { params }) => component.run(data, { ...defaults ?? {}, ...params }),
            } : {});
        }
        catch { }
    }
});
afterEvents.playerBreakBlock.subscribe(({ player, itemStackBeforeBreak }) => DamageItem(player, itemStackBeforeBreak));
system.run(SetLore);
// Visual Slash
// import "./modules/weapons/ArmingSword";
import "./modules/weapons/Zweihander";
import "./modules/weapons/HeavyAxe";
// Two-Handed
import "./modules/weapons/GreatSword";
import "./modules/weapons/MaoriTaiaha";
// Piercing
import "./modules/weapons/Spear";
import "./modules/weapons/Lance";
// Effect
// import "./modules/weapons/ShortSword";
// import "./modules/weapons/Dagger";
import "./modules/weapons/Sai";
// Sweep
// import "./modules/weapons/Katana";
import "./modules/weapons/Ranseur";
import "./modules/weapons/Claymore";
import "./modules/weapons/WarHammer";
import "./modules/weapons/TemplarLongsword";
// Armor
// import "./modules/armor/AntiKnockback";
// import "./modules/armor/Assassin";
// import "./modules/armor/OffFire";
// Guide Book
import "./modules/UI/GuideBook";
