/**
 * D&D 5e Item Catalogs
 * Based on Dungeon Master's Guide (2014)
 */

export interface Gem {
  name: string;
  gp_value: number;
}

export interface ArtObject {
  name: string;
  gp_value: number;
}

export interface MagicItem {
  name: string;
  rarity: "common" | "uncommon" | "rare" | "very rare" | "legendary";
  attunement: boolean;
}

export interface Consumable {
  name: string;
  rarity: "common" | "uncommon" | "rare" | "very rare" | "legendary";
}

// Gems (from DMG Table: Gems)
export const GEMS: Gem[] = [
  { name: "Azurite", gp_value: 10 },
  { name: "Banded agate", gp_value: 10 },
  { name: "Blue quartz", gp_value: 10 },
  { name: "Eye agate", gp_value: 10 },
  { name: "Hematite", gp_value: 10 },
  { name: "Lapis lazuli", gp_value: 10 },
  { name: "Malachite", gp_value: 10 },
  { name: "Moss agate", gp_value: 10 },
  { name: "Obsidian", gp_value: 10 },
  { name: "Rhodochrosite", gp_value: 10 },
  { name: "Tiger eye", gp_value: 10 },
  { name: "Turquoise", gp_value: 10 },
  { name: "Bloodstone", gp_value: 50 },
  { name: "Carnelian", gp_value: 50 },
  { name: "Chalcedony", gp_value: 50 },
  { name: "Chrysoprase", gp_value: 50 },
  { name: "Citrine", gp_value: 50 },
  { name: "Jasper", gp_value: 50 },
  { name: "Moonstone", gp_value: 50 },
  { name: "Onyx", gp_value: 50 },
  { name: "Quartz", gp_value: 50 },
  { name: "Sardonyx", gp_value: 50 },
  { name: "Star rose quartz", gp_value: 50 },
  { name: "Zircon", gp_value: 50 },
  { name: "Amber", gp_value: 100 },
  { name: "Amethyst", gp_value: 100 },
  { name: "Chrysoberyl", gp_value: 100 },
  { name: "Coral", gp_value: 100 },
  { name: "Garnet", gp_value: 100 },
  { name: "Jade", gp_value: 100 },
  { name: "Jet", gp_value: 100 },
  { name: "Pearl", gp_value: 100 },
  { name: "Spinel", gp_value: 100 },
  { name: "Tourmaline", gp_value: 100 },
  { name: "Alexandrite", gp_value: 500 },
  { name: "Aquamarine", gp_value: 500 },
  { name: "Black pearl", gp_value: 500 },
  { name: "Blue spinel", gp_value: 500 },
  { name: "Peridot", gp_value: 500 },
  { name: "Topaz", gp_value: 500 },
  { name: "Black opal", gp_value: 1000 },
  { name: "Blue sapphire", gp_value: 1000 },
  { name: "Emerald", gp_value: 1000 },
  { name: "Fire opal", gp_value: 1000 },
  { name: "Opal", gp_value: 1000 },
  { name: "Star ruby", gp_value: 1000 },
  { name: "Star sapphire", gp_value: 1000 },
  { name: "Yellow sapphire", gp_value: 1000 },
  { name: "Black sapphire", gp_value: 5000 },
  { name: "Diamond", gp_value: 5000 },
  { name: "Jacinth", gp_value: 5000 },
  { name: "Ruby", gp_value: 5000 },
];

// Art Objects (from DMG Table: Art Objects)
export const ART_OBJECTS: ArtObject[] = [
  { name: "Silver ewer", gp_value: 25 },
  { name: "Carved bone statuette", gp_value: 25 },
  { name: "Small gold bracelet", gp_value: 25 },
  { name: "Cloth-of-gold vestments", gp_value: 25 },
  { name: "Black velvet mask stitched with silver thread", gp_value: 25 },
  { name: "Copper chalice with silver filigree", gp_value: 25 },
  { name: "Pair of engraved bone dice", gp_value: 25 },
  { name: "Small mirror set in a painted wooden frame", gp_value: 25 },
  { name: "Embroidered silk handkerchief", gp_value: 25 },
  { name: "Gold locket with a painted portrait inside", gp_value: 25 },
  { name: "Gold ring set with bloodstones", gp_value: 250 },
  { name: "Carved ivory statuette", gp_value: 250 },
  { name: "Large gold bracelet", gp_value: 250 },
  { name: "Silver necklace with a gemstone pendant", gp_value: 250 },
  { name: "Bronze crown", gp_value: 250 },
  { name: "Silk robe with gold embroidery", gp_value: 250 },
  { name: "Large well-made tapestry", gp_value: 250 },
  { name: "Brass mug with jade inlays", gp_value: 250 },
  { name: "Box of turquoise animal figurines", gp_value: 250 },
  { name: "Gold bird cage with electrum filigree", gp_value: 250 },
  { name: "Silver chalice set with moonstones", gp_value: 750 },
  { name: "Silver-plated steel longsword with jet set in hilt", gp_value: 750 },
  { name: "Carved harp of exotic wood with ivory inlays and zircon gems", gp_value: 750 },
  { name: "Small gold idol", gp_value: 750 },
  { name: "Gold dragon comb set with red garnets as eyes", gp_value: 750 },
  { name: "Bottle stopper cork embossed with gold leaf and set with amethysts", gp_value: 750 },
  { name: "Ceremonial electrum dagger with a black pearl in the pommel", gp_value: 750 },
  { name: "Silver and gold brooch", gp_value: 750 },
  { name: "Obsidian statuette with gold fittings and inlays", gp_value: 750 },
  { name: "Painted gold war mask", gp_value: 750 },
  { name: "Fine gold chain set with a fire opal", gp_value: 2500 },
  { name: "Old masterpiece painting", gp_value: 2500 },
  { name: "Embroidered silk and velvet mantle set with numerous moonstones", gp_value: 2500 },
  { name: "Platinum bracelet set with a sapphire", gp_value: 2500 },
  { name: "Embroidered glove set with jewel chips", gp_value: 2500 },
  { name: "Jeweled anklet", gp_value: 2500 },
  { name: "Gold music box", gp_value: 2500 },
  { name: "Gold circlet set with four aquamarines", gp_value: 2500 },
  { name: "Eye patch with a mock eye set in blue sapphire and moonstone", gp_value: 2500 },
  { name: "A necklace string of small pink pearls", gp_value: 2500 },
  { name: "Jeweled gold crown", gp_value: 7500 },
  { name: "Jeweled platinum ring", gp_value: 7500 },
  { name: "Small gold statuette set with rubies", gp_value: 7500 },
  { name: "Gold cup set with emeralds", gp_value: 7500 },
  { name: "Gold jewelry box with platinum filigree", gp_value: 7500 },
  { name: "Painted gold child's sarcophagus", gp_value: 7500 },
  { name: "Jade game board with solid gold playing pieces", gp_value: 7500 },
  { name: "Bejeweled ivory drinking horn with gold filigree", gp_value: 7500 },
];

// Magic Items (from DMG)
export const MAGIC_ITEMS: MagicItem[] = [
  // Common
  { name: "Potion of Healing", rarity: "common", attunement: false },
  { name: "Spell Scroll (Cantrip)", rarity: "common", attunement: false },
  { name: "Potion of Climbing", rarity: "common", attunement: false },
  { name: "Spell Scroll (1st Level)", rarity: "common", attunement: false },
  { name: "Spell Scroll (2nd Level)", rarity: "common", attunement: false },
  { name: "Potion of Greater Healing", rarity: "common", attunement: false },
  { name: "Bag of Holding", rarity: "common", attunement: false },
  { name: "Driftglobe", rarity: "common", attunement: false },
  // Uncommon
  { name: "+1 Weapon", rarity: "uncommon", attunement: false },
  { name: "+1 Shield", rarity: "uncommon", attunement: false },
  { name: "+1 Armor", rarity: "uncommon", attunement: false },
  { name: "Cloak of Protection", rarity: "uncommon", attunement: true },
  { name: "Ring of Protection", rarity: "uncommon", attunement: true },
  { name: "Amulet of Health", rarity: "uncommon", attunement: true },
  { name: "Boots of Elvenkind", rarity: "uncommon", attunement: false },
  { name: "Bracers of Archery", rarity: "uncommon", attunement: true },
  { name: "Brooch of Shielding", rarity: "uncommon", attunement: false },
  { name: "Broom of Flying", rarity: "uncommon", attunement: false },
  { name: "Cloak of Elvenkind", rarity: "uncommon", attunement: true },
  { name: "Dust of Disappearance", rarity: "uncommon", attunement: false },
  { name: "Gauntlets of Ogre Power", rarity: "uncommon", attunement: true },
  { name: "Headband of Intellect", rarity: "uncommon", attunement: true },
  { name: "Potion of Fire Breath", rarity: "uncommon", attunement: false },
  { name: "Potion of Greater Healing", rarity: "uncommon", attunement: false },
  { name: "Potion of Hill Giant Strength", rarity: "uncommon", attunement: false },
  { name: "Potion of Resistance", rarity: "uncommon", attunement: false },
  { name: "Potion of Water Breathing", rarity: "uncommon", attunement: false },
  { name: "Ring of Jumping", rarity: "uncommon", attunement: true },
  { name: "Ring of Mind Shielding", rarity: "uncommon", attunement: true },
  { name: "Ring of Warmth", rarity: "uncommon", attunement: true },
  { name: "Wand of Magic Detection", rarity: "uncommon", attunement: false },
  { name: "Wand of Secrets", rarity: "uncommon", attunement: false },
  // Rare
  { name: "+2 Weapon", rarity: "rare", attunement: false },
  { name: "+2 Armor", rarity: "rare", attunement: false },
  { name: "Amulet of the Planes", rarity: "rare", attunement: true },
  { name: "Carpet of Flying", rarity: "rare", attunement: false },
  { name: "Crystal Ball", rarity: "rare", attunement: true },
  { name: "Ring of Spell Turning", rarity: "rare", attunement: true },
  { name: "Robe of Eyes", rarity: "rare", attunement: true },
  { name: "Rod of Rulership", rarity: "rare", attunement: true },
  // Very Rare
  { name: "+3 Weapon", rarity: "very rare", attunement: false },
  { name: "+3 Armor", rarity: "very rare", attunement: false },
  { name: "Amulet of the Planes", rarity: "very rare", attunement: true },
  { name: "Crystal Ball (Scrying)", rarity: "very rare", attunement: true },
  { name: "Ring of Regeneration", rarity: "very rare", attunement: true },
  // Legendary
  { name: "Armor of Invulnerability", rarity: "legendary", attunement: true },
  { name: "Holy Avenger", rarity: "legendary", attunement: true },
  { name: "Ring of Three Wishes", rarity: "legendary", attunement: true },
  { name: "Vorpal Sword", rarity: "legendary", attunement: false },
];

// Consumables (Potions, Scrolls, etc.)
export const CONSUMABLES: Consumable[] = [
  { name: "Potion of Healing", rarity: "common" },
  { name: "Potion of Greater Healing", rarity: "uncommon" },
  { name: "Potion of Superior Healing", rarity: "rare" },
  { name: "Potion of Supreme Healing", rarity: "very rare" },
  { name: "Potion of Climbing", rarity: "common" },
  { name: "Potion of Fire Breath", rarity: "uncommon" },
  { name: "Potion of Water Breathing", rarity: "uncommon" },
  { name: "Potion of Hill Giant Strength", rarity: "uncommon" },
  { name: "Potion of Frost Giant Strength", rarity: "rare" },
  { name: "Potion of Cloud Giant Strength", rarity: "very rare" },
  { name: "Potion of Storm Giant Strength", rarity: "legendary" },
  { name: "Potion of Resistance", rarity: "uncommon" },
  { name: "Potion of Invisibility", rarity: "very rare" },
  { name: "Potion of Speed", rarity: "very rare" },
  { name: "Oil of Slipperiness", rarity: "uncommon" },
  { name: "Oil of Sharpness", rarity: "very rare" },
  { name: "Spell Scroll (Cantrip)", rarity: "common" },
  { name: "Spell Scroll (1st Level)", rarity: "common" },
  { name: "Spell Scroll (2nd Level)", rarity: "common" },
  { name: "Spell Scroll (3rd Level)", rarity: "uncommon" },
  { name: "Spell Scroll (4th Level)", rarity: "uncommon" },
  { name: "Spell Scroll (5th Level)", rarity: "rare" },
  { name: "Spell Scroll (6th Level)", rarity: "rare" },
  { name: "Spell Scroll (7th Level)", rarity: "very rare" },
  { name: "Spell Scroll (8th Level)", rarity: "very rare" },
  { name: "Spell Scroll (9th Level)", rarity: "legendary" },
];

// Helper functions to get random items
export function getRandomGem(valueRange?: { min: number; max: number }): Gem {
  let filtered = GEMS;
  if (valueRange) {
    filtered = GEMS.filter((g) => g.gp_value >= valueRange.min && g.gp_value <= valueRange.max);
  }
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getRandomArtObject(valueRange?: { min: number; max: number }): ArtObject {
  let filtered = ART_OBJECTS;
  if (valueRange) {
    filtered = ART_OBJECTS.filter((a) => a.gp_value >= valueRange.min && a.gp_value <= valueRange.max);
  }
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getRandomMagicItem(rarity: string): MagicItem {
  const filtered = MAGIC_ITEMS.filter((m) => m.rarity === rarity);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getRandomConsumable(rarity: string): Consumable {
  const filtered = CONSUMABLES.filter((c) => c.rarity === rarity);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

