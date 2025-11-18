/**
 * D&D 5e DMG Treasure Tables
 * Based on Dungeon Master's Guide (2014)
 */

export interface TreasureRoll {
  min: number;
  max: number;
  currency?: {
    cp?: number;
    sp?: number;
    gp?: number;
    pp?: number;
  };
  gems?: number;
  art?: number;
  magicItems?: {
    min: number;
    max: number;
    rarity: string;
  }[];
}

export interface IndividualTreasureTable {
  levelRange: string;
  rolls: TreasureRoll[];
}

// Removed - using TreasureHoardDefinition instead

// Individual Treasure Tables (by level)
export const INDIVIDUAL_TREASURE: Record<string, IndividualTreasureTable> = {
  "1-4": {
    levelRange: "1-4",
    rolls: [
      { min: 1, max: 30, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // No treasure
      { min: 31, max: 60, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 5d6 CP
      { min: 61, max: 70, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 4d6 SP
      { min: 71, max: 95, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 3d6 GP
      { min: 96, max: 100, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 1d6 GP + gem
    ],
  },
  "5-10": {
    levelRange: "5-10",
    rolls: [
      { min: 1, max: 30, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // No treasure
      { min: 31, max: 60, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 4d6 × 100 CP + 1d6 × 10 EP
      { min: 61, max: 70, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 6d6 × 10 SP
      { min: 71, max: 95, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 3d6 × 10 GP
      { min: 96, max: 100, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 4d6 GP + gem
    ],
  },
  "11-16": {
    levelRange: "11-16",
    rolls: [
      { min: 1, max: 20, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // No treasure
      { min: 21, max: 35, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 4d6 × 100 SP + 1d6 × 100 EP
      { min: 36, max: 75, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 2d6 × 100 GP
      { min: 76, max: 100, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 2d6 × 100 GP + gem or art
    ],
  },
  "17+": {
    levelRange: "17+",
    rolls: [
      { min: 1, max: 15, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // No treasure
      { min: 16, max: 25, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 2d6 × 1000 SP + 2d6 × 100 GP
      { min: 26, max: 50, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 4d6 × 100 GP
      { min: 51, max: 100, currency: { cp: 0, sp: 0, gp: 0, pp: 0 } }, // 2d6 × 100 GP + 1d6 × 10 PP + gem or art
    ],
  },
};

// Helper function to roll dice
export function rollDice(count: number, sides: number): number {
  let total = 0;
  for (let i = 0; i < count; i++) {
    total += Math.floor(Math.random() * sides) + 1;
  }
  return total;
}

// Helper function to get individual treasure for a level
export function getIndividualTreasure(level: number): {
  currency: { cp: number; sp: number; gp: number; pp: number };
  hasGem: boolean;
  hasArt: boolean;
} {
  let table: IndividualTreasureTable;
  if (level <= 4) table = INDIVIDUAL_TREASURE["1-4"];
  else if (level <= 10) table = INDIVIDUAL_TREASURE["5-10"];
  else if (level <= 16) table = INDIVIDUAL_TREASURE["11-16"];
  else table = INDIVIDUAL_TREASURE["17+"];

  const roll = rollDice(1, 100);
  const result = table.rolls.find((r) => roll >= r.min && roll <= r.max);

  // Simplified implementation - will be enhanced with actual dice rolling
  const currency = { cp: 0, sp: 0, gp: 0, pp: 0 };

  if (level <= 4) {
    if (roll >= 31 && roll <= 60) currency.cp = rollDice(5, 6);
    else if (roll >= 61 && roll <= 70) currency.sp = rollDice(4, 6);
    else if (roll >= 71 && roll <= 95) currency.gp = rollDice(3, 6);
    else if (roll >= 96) {
      currency.gp = rollDice(1, 6);
      return { currency, hasGem: true, hasArt: false };
    }
  } else if (level <= 10) {
    if (roll >= 31 && roll <= 60) {
      currency.cp = rollDice(4, 6) * 100;
      currency.gp = rollDice(1, 6) * 10; // EP converted to GP
    } else if (roll >= 61 && roll <= 70) currency.sp = rollDice(6, 6) * 10;
    else if (roll >= 71 && roll <= 95) currency.gp = rollDice(3, 6) * 10;
    else if (roll >= 96) {
      currency.gp = rollDice(4, 6);
      return { currency, hasGem: true, hasArt: false };
    }
  } else if (level <= 16) {
    if (roll >= 21 && roll <= 35) {
      currency.sp = rollDice(4, 6) * 100;
      currency.gp = rollDice(1, 6) * 100; // EP converted to GP
    } else if (roll >= 36 && roll <= 75) currency.gp = rollDice(2, 6) * 100;
    else if (roll >= 76) {
      currency.gp = rollDice(2, 6) * 100;
      return { currency, hasGem: Math.random() < 0.5, hasArt: !(Math.random() < 0.5) };
    }
  } else {
    if (roll >= 16 && roll <= 25) {
      currency.sp = rollDice(2, 6) * 1000;
      currency.gp = rollDice(2, 6) * 100;
    } else if (roll >= 26 && roll <= 50) currency.gp = rollDice(4, 6) * 100;
    else if (roll >= 51) {
      currency.gp = rollDice(2, 6) * 100;
      currency.pp = rollDice(1, 6) * 10;
      return { currency, hasGem: Math.random() < 0.5, hasArt: !(Math.random() < 0.5) };
    }
  }

  return { currency, hasGem: false, hasArt: false };
}

// Treasure Hoard Table Definitions (by Challenge Rating)
// These store dice formulas, not rolled values
interface TreasureHoardDefinition {
  crRange: string;
  currency: {
    cp?: { dice: string; multiplier: number }; // e.g., "6d6" * 100
    sp?: { dice: string; multiplier: number };
    gp?: { dice: string; multiplier: number };
    pp?: { dice: string; multiplier: number };
  };
  gems: { chance: number; dice: string };
  art: { chance: number; dice: string };
  magicItems: {
    chance: number;
    dice: string;
    rarity: string;
  }[];
}

const TREASURE_HOARD_DEFINITIONS: Record<string, TreasureHoardDefinition> = {
  "0-4": {
    crRange: "0-4",
    currency: {
      cp: { dice: "6d6", multiplier: 100 },
      sp: { dice: "3d6", multiplier: 100 },
      gp: { dice: "2d6", multiplier: 10 },
    },
    gems: { chance: 50, dice: "2d6" },
    art: { chance: 0, dice: "0d0" },
    magicItems: [
      { chance: 30, dice: "1d6", rarity: "common" },
    ],
  },
  "5-10": {
    crRange: "5-10",
    currency: {
      cp: { dice: "2d6", multiplier: 100 },
      sp: { dice: "2d6", multiplier: 1000 },
      gp: { dice: "6d6", multiplier: 100 },
      pp: { dice: "3d6", multiplier: 10 },
    },
    gems: { chance: 50, dice: "2d6" },
    art: { chance: 50, dice: "2d4" },
    magicItems: [
      { chance: 30, dice: "1d6", rarity: "common" },
      { chance: 30, dice: "1d6", rarity: "uncommon" },
    ],
  },
  "11-16": {
    crRange: "11-16",
    currency: {
      gp: { dice: "4d6", multiplier: 1000 },
      pp: { dice: "5d6", multiplier: 100 },
    },
    gems: { chance: 50, dice: "3d6" },
    art: { chance: 50, dice: "2d4" },
    magicItems: [
      { chance: 30, dice: "1d6", rarity: "common" },
      { chance: 30, dice: "1d6", rarity: "uncommon" },
      { chance: 30, dice: "1d4", rarity: "rare" },
    ],
  },
  "17+": {
    crRange: "17+",
    currency: {
      gp: { dice: "12d6", multiplier: 1000 },
      pp: { dice: "8d6", multiplier: 100 },
    },
    gems: { chance: 50, dice: "3d6" },
    art: { chance: 50, dice: "2d4" },
    magicItems: [
      { chance: 30, dice: "1d6", rarity: "common" },
      { chance: 30, dice: "1d6", rarity: "uncommon" },
      { chance: 30, dice: "1d4", rarity: "rare" },
      { chance: 30, dice: "1d4", rarity: "very rare" },
      { chance: 15, dice: "1d4", rarity: "legendary" },
    ],
  },
};

// Helper function to parse dice notation (e.g., "6d6" -> {count: 6, sides: 6})
function parseDice(dice: string): { count: number; sides: number } {
  const [count, sides] = dice.split("d").map(Number);
  return { count: count || 0, sides: sides || 0 };
}

// Helper function to get treasure hoard for a CR
export function getTreasureHoard(cr: number): {
  currency: { cp: number; sp: number; gp: number; pp: number };
  gems: number;
  art: number;
  magicItems: { rarity: string; count: number }[];
} {
  let def: TreasureHoardDefinition;
  if (cr <= 4) def = TREASURE_HOARD_DEFINITIONS["0-4"];
  else if (cr <= 10) def = TREASURE_HOARD_DEFINITIONS["5-10"];
  else if (cr <= 16) def = TREASURE_HOARD_DEFINITIONS["11-16"];
  else def = TREASURE_HOARD_DEFINITIONS["17+"];

  const currency = {
    cp: def.currency.cp
      ? (() => {
          const dice = parseDice(def.currency.cp.dice);
          return rollDice(dice.count, dice.sides) * def.currency.cp.multiplier;
        })()
      : 0,
    sp: def.currency.sp
      ? (() => {
          const dice = parseDice(def.currency.sp.dice);
          return rollDice(dice.count, dice.sides) * def.currency.sp.multiplier;
        })()
      : 0,
    gp: def.currency.gp
      ? (() => {
          const dice = parseDice(def.currency.gp.dice);
          return rollDice(dice.count, dice.sides) * def.currency.gp.multiplier;
        })()
      : 0,
    pp: def.currency.pp
      ? (() => {
          const dice = parseDice(def.currency.pp.dice);
          return rollDice(dice.count, dice.sides) * def.currency.pp.multiplier;
        })()
      : 0,
  };

  const gems = Math.random() * 100 < def.gems.chance
    ? (() => {
        const dice = parseDice(def.gems.dice);
        return rollDice(dice.count, dice.sides);
      })()
    : 0;
  const art = Math.random() * 100 < def.art.chance
    ? (() => {
        const dice = parseDice(def.art.dice);
        return rollDice(dice.count, dice.sides);
      })()
    : 0;

  const magicItems = def.magicItems
    .filter((mi) => Math.random() * 100 < mi.chance)
    .map((mi) => {
      const dice = parseDice(mi.dice);
      return { rarity: mi.rarity, count: rollDice(dice.count, dice.sides) };
    });

  return { currency, gems, art, magicItems };
}

