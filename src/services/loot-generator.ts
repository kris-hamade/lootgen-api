import type { LootPayload, Currency, Gem, Art, Consumable, MagicItem, MundaneItem } from "../types/loot.js";
import type { ParsedPrompt } from "./prompt-parser.js";
import { getIndividualTreasure, getTreasureHoard, rollDice } from "../data/dmg-tables.js";
import { getRandomGem, getRandomArtObject, getRandomMagicItem, getRandomConsumable } from "../data/items.js";

export class LootGenerator {
  generateLoot(parsed: ParsedPrompt): LootPayload {
    const treasure = this.generateTreasure(parsed);
    const lootId = this.generateLootId(parsed);

    return {
      party: parsed.party,
      context: parsed.context,
      treasure,
      loot_id: lootId,
    };
  }

  private generateTreasure(parsed: ParsedPrompt): LootPayload["treasure"] {
    if (parsed.context.type === "chest") {
      return this.generateChestTreasure(parsed);
    } else {
      return this.generateEncounterTreasure(parsed);
    }
  }

  private generateChestTreasure(parsed: ParsedPrompt): LootPayload["treasure"] {
    const { party, context } = parsed;
    const chestSize = context.chest_size!;
    const level = party.average_level;

    // Base treasure from individual treasure tables
    const individualTreasure = getIndividualTreasure(level);

    // Scale based on chest size
    const sizeMultiplier = chestSize === "small" ? 0.5 : chestSize === "medium" ? 1.0 : 2.0;

    const currency: Currency = {
      cp: Math.floor(individualTreasure.currency.cp * sizeMultiplier),
      sp: Math.floor(individualTreasure.currency.sp * sizeMultiplier),
      gp: Math.floor(individualTreasure.currency.gp * sizeMultiplier),
      pp: Math.floor(individualTreasure.currency.pp * sizeMultiplier),
    };

    // Add base currency for chests (scaled by size)
    const baseCurrency = this.getBaseChestCurrency(chestSize, level);
    currency.cp += baseCurrency.cp;
    currency.sp += baseCurrency.sp;
    currency.gp += baseCurrency.gp;
    currency.pp += baseCurrency.pp;

    // Generate gems
    const gems: Gem[] = [];
    const gemCount = this.getGemCount(chestSize, level, individualTreasure.hasGem);
    for (let i = 0; i < gemCount; i++) {
      const gem = getRandomGem(this.getGemValueRange(level));
      gems.push(gem);
    }

    // Generate art objects
    const art: Art[] = [];
    const artCount = this.getArtCount(chestSize, level, individualTreasure.hasArt);
    for (let i = 0; i < artCount; i++) {
      const artObj = getRandomArtObject(this.getArtValueRange(level));
      art.push(artObj);
    }

    // Generate consumables
    const consumables: Consumable[] = [];
    const consumableCount = this.getConsumableCount(chestSize, level);
    for (let i = 0; i < consumableCount; i++) {
      const rarity = this.getConsumableRarity(level);
      const consumable = getRandomConsumable(rarity);
      consumables.push({ ...consumable, count: 1 });
    }

    // Generate magic items
    const magicItems: MagicItem[] = [];
    const magicItemCount = this.getMagicItemCount(chestSize, level);
    for (let i = 0; i < magicItemCount; i++) {
      const rarity = this.getMagicItemRarity(level);
      const magicItem = getRandomMagicItem(rarity);
      magicItems.push(magicItem);
    }

    // Generate mundane items
    const mundaneItems: MundaneItem[] = [];
    if (Math.random() < 0.3) {
      mundaneItems.push(this.generateRandomMundaneItem());
    }

    return {
      currency,
      gems,
      art,
      consumables,
      magic_items: magicItems,
      mundane_items: mundaneItems,
    };
  }

  private generateEncounterTreasure(parsed: ParsedPrompt): LootPayload["treasure"] {
    const { party, context } = parsed;
    const enemies = context.encounter!.enemies;

    // Calculate total CR for the encounter
    const totalCR = enemies.reduce((sum, enemy) => sum + enemy.cr * enemy.count, 0);
    const averageCR = totalCR / enemies.reduce((sum, enemy) => sum + enemy.count, 0);

    // Use treasure hoard tables based on average CR
    const hoard = getTreasureHoard(averageCR);

    const currency: Currency = hoard.currency;

    // Generate gems
    const gems: Gem[] = [];
    for (let i = 0; i < hoard.gems; i++) {
      const gem = getRandomGem(this.getGemValueRange(party.average_level));
      gems.push(gem);
    }

    // Generate art objects
    const art: Art[] = [];
    for (let i = 0; i < hoard.art; i++) {
      const artObj = getRandomArtObject(this.getArtValueRange(party.average_level));
      art.push(artObj);
    }

    // Generate consumables
    const consumables: Consumable[] = [];
    const consumableCount = Math.max(1, Math.floor(enemies.length / 2));
    for (let i = 0; i < consumableCount; i++) {
      const rarity = this.getConsumableRarity(party.average_level);
      const consumable = getRandomConsumable(rarity);
      consumables.push({ ...consumable, count: 1 });
    }

    // Generate magic items from hoard
    const magicItems: MagicItem[] = [];
    for (const mi of hoard.magicItems) {
      for (let i = 0; i < mi.count; i++) {
        const magicItem = getRandomMagicItem(mi.rarity);
        magicItems.push(magicItem);
      }
    }

    // Add potential magic item from highest CR enemy
    const highestCREnemy = enemies.reduce((max, e) => (e.cr > max.cr ? e : max), enemies[0]);
    if (highestCREnemy.cr >= 5 && Math.random() < 0.5) {
      const rarity = this.getMagicItemRarity(party.average_level);
      const magicItem = getRandomMagicItem(rarity);
      magicItems.push({
        ...magicItem,
        source: `CR ${highestCREnemy.cr} enemy's personal gear`,
      } as MagicItem);
    }

    // Generate mundane items
    const mundaneItems: MundaneItem[] = [];
    const mundaneCount = rollDice(1, 3);
    for (let i = 0; i < mundaneCount; i++) {
      mundaneItems.push(this.generateRandomMundaneItem());
    }

    return {
      currency,
      gems,
      art,
      consumables,
      magic_items: magicItems,
      mundane_items: mundaneItems,
    };
  }

  private getBaseChestCurrency(size: "small" | "medium" | "large", level: number): Currency {
    const base = {
      small: { cp: 0, sp: 50, gp: 75, pp: 0 },
      medium: { cp: 0, sp: 100, gp: 200, pp: 10 },
      large: { cp: 0, sp: 250, gp: 500, pp: 25 },
    };

    const baseCurrency = base[size];
    const levelMultiplier = level / 5; // Scale with level

    return {
      cp: Math.floor(baseCurrency.cp * levelMultiplier),
      sp: Math.floor(baseCurrency.sp * levelMultiplier),
      gp: Math.floor(baseCurrency.gp * levelMultiplier),
      pp: Math.floor(baseCurrency.pp * levelMultiplier),
    };
  }

  private getGemCount(size: "small" | "medium" | "large", level: number, hasGem: boolean): number {
    if (!hasGem && Math.random() > 0.3) return 0;

    const baseCount = size === "small" ? 1 : size === "medium" ? 2 : 3;
    return baseCount + (level >= 10 ? 1 : 0);
  }

  private getArtCount(size: "small" | "medium" | "large", level: number, hasArt: boolean): number {
    if (!hasArt && Math.random() > 0.4) return 0;

    if (size === "small") return 0;
    return size === "medium" ? 1 : 2;
  }

  private getConsumableCount(size: "small" | "medium" | "large", level: number): number {
    const base = size === "small" ? 1 : size === "medium" ? 2 : 3;
    return base + (level >= 10 ? 1 : 0);
  }

  private getMagicItemCount(size: "small" | "medium" | "large", level: number): number {
    if (size === "small") return level >= 5 ? 0 : 0; // Small chests rarely have magic items
    if (size === "medium") return level >= 5 ? 1 : 0;
    return level >= 5 ? 2 : 1; // Large chests often have multiple
  }

  private getGemValueRange(level: number): { min: number; max: number } {
    if (level <= 4) return { min: 10, max: 50 };
    if (level <= 10) return { min: 10, max: 100 };
    if (level <= 16) return { min: 50, max: 500 };
    return { min: 100, max: 5000 };
  }

  private getArtValueRange(level: number): { min: number; max: number } {
    if (level <= 4) return { min: 25, max: 250 };
    if (level <= 10) return { min: 25, max: 750 };
    if (level <= 16) return { min: 250, max: 2500 };
    return { min: 750, max: 7500 };
  }

  private getConsumableRarity(level: number): string {
    if (level <= 4) return "common";
    if (level <= 10) return Math.random() < 0.7 ? "common" : "uncommon";
    if (level <= 16) return Math.random() < 0.5 ? "uncommon" : "rare";
    return Math.random() < 0.5 ? "rare" : "very rare";
  }

  private getMagicItemRarity(level: number): string {
    if (level <= 4) return "common";
    if (level <= 10) return "uncommon";
    if (level <= 16) return Math.random() < 0.7 ? "uncommon" : "rare";
    return Math.random() < 0.5 ? "rare" : Math.random() < 0.8 ? "very rare" : "legendary";
  }

  private generateRandomMundaneItem(): MundaneItem {
    const items: MundaneItem[] = [
      { name: "Fine Dagger with Carved Bone Hilt", gp_value: 25, notes: "Counts as a standard dagger, worth extra to collectors." },
      { name: "Bundle of 20 Silvered Arrows", gp_value: 100 },
      { name: "Bundle of 50 Arrows", gp_value: 2 },
      { name: "Fine Leather Belt with Metal Studs", gp_value: 5 },
      { name: "Set of Fine Traveler's Clothes (embroidered)", gp_value: 15 },
      { name: "Jeweled Signet Ring", gp_value: 50 },
      { name: "Battle Standard (trophy)", gp_value: 10, notes: "May have narrative value with certain factions." },
    ];

    return items[Math.floor(Math.random() * items.length)];
  }

  private generateLootId(parsed: ParsedPrompt): string {
    const { party, context } = parsed;
    const parts: string[] = [];

    parts.push(`${party.size}xL${party.average_level}`);

    if (context.type === "chest") {
      parts.push(`${context.chest_size}_chest`);
    } else {
      const enemyParts = context.encounter!.enemies.map((e) => `cr${e.cr}x${e.count}`);
      parts.push(`encounter_${enemyParts.join("_")}`);
    }

    parts.push("v1");

    return parts.join("_");
  }
}

