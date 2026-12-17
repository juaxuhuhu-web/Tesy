import { world, system, EquipmentSlot, GameMode } from "@minecraft/server";

const available_food = new Set(["fc:fire_drake_meat_cooked", "fc:fire_drake_meat_raw"]);

world.afterEvents.itemCompleteUse.subscribe(({ itemStack, source }) => {
  if (!available_food.has(itemStack.typeId)) return;
  const random_chance = Math.random();

  if (itemStack.typeId == "fc:fire_drake_meat_cooked") {
    source.addEffect("regeneration", 200, { amplifier: 2 });
    source.addEffect("strength", 400, { amplifier: 1 });
  }
  if (itemStack.typeId == "fc:fire_drake_meat_raw") {
    if (random_chance <= 8 / 10) return;
    else {
      source.addEffect("hunger", 350, { amplifier: 10 });
    }
  }
});