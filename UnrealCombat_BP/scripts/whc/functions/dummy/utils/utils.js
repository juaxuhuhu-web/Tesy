import { ItemStack } from "@minecraft/server";

// Returns a random integer number between min and max.
export function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
};

// Returns a random float number between min and max.
export function randomFloat(min, max) {
    return Math.random() * (max - min) + min;
};

// Clamps a number to ensure it stays within the given range.
export function clampNumber(value, min, max) {
    return Math.max(min, Math.min(max, value));
};

// Calculates a direction vector from vec2 to vec1 (not normalized)
export function relativeDirection(vec1, vec2) {
    return { x: vec1.x - vec2.x, y: vec1.y - vec2.y, z: vec1.z - vec2.z };
};

// Converts an angle in radians to degrees and normalizes it to a 0–360° range
export function angleToDegrees(angle) {
    return ((angle * 180) / Math.PI + 360) % 360;
};

// Destroys the specified block.
export function destroyBlock(block) {
    const { x, y, z } = block.location;
    return block.dimension.runCommand(`setblock ${x} ${y} ${z} air destroy`);
};

// Spawns a certain amount of the given item at the source's location.
export function dropItem(source, item, amount = 1) {
    if (!source || !item || amount < 0) return;
    const location = source.location;
    const dimension = source.dimension
    const itemToDrop = new ItemStack(item, amount);

    // Check if the created item is valid before spawning it.
    if (itemToDrop) {
        dimension.spawnItem(itemToDrop, location);
    }
};