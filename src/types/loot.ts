export interface Party {
  size: number;
  average_level: number;
}

export interface Enemy {
  cr: number;
  count: number;
  notes?: string;
}

export interface EncounterContext {
  enemies: Enemy[];
}

export interface ChestContext {
  chest_size: "small" | "medium" | "large";
}

export interface Context {
  type: "chest" | "encounter";
  chest_size?: "small" | "medium" | "large";
  encounter?: EncounterContext;
}

export interface Currency {
  cp: number;
  sp: number;
  gp: number;
  pp: number;
}

export interface Gem {
  name: string;
  gp_value: number;
  count?: number;
}

export interface Art {
  name: string;
  gp_value: number;
}

export interface Consumable {
  name: string;
  rarity: "common" | "uncommon" | "rare" | "very rare" | "legendary";
  count: number;
}

export interface MagicItem {
  name: string;
  rarity: "common" | "uncommon" | "rare" | "very rare" | "legendary";
  attunement: boolean;
  source?: string;
}

export interface MundaneItem {
  name: string;
  gp_value: number;
  notes?: string;
}

export interface Treasure {
  currency: Currency;
  gems: Gem[];
  art: Art[];
  consumables: Consumable[];
  magic_items: MagicItem[];
  mundane_items: MundaneItem[];
}

export interface LootPayload {
  party: Party;
  context: Context;
  treasure: Treasure;
  loot_id: string;
}

export interface GenerateLootRequest {
  prompt: string;
}

