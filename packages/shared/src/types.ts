// Formalizes the shapes sketched in types.txt / README.md.
// Game rules are not implemented yet; this is the shared vocabulary that
// the server (authoritative) and web client (rendering) both build on.

export type Visibility = 'all' | 'owner' | 'none';

export type EquipmentTier = 'wooden' | 'silver' | 'gold' | 'crystal';
export type EquipmentKind = 'sword' | 'shield';

export interface EnemyCard {
  kind: 'enemy';
  id: string;
  name: string;
  atk: number;
  def: number;
  hp: number;
  xp: 1 | 2;
  effect?: string;
}

export interface ItemCard {
  kind: 'item';
  id: string;
  name: string;
  visibility: Visibility;
  dmg?: number;
  heal?: number;
  effect?: string;
  condition?: string;
}

export interface EquipmentCard {
  kind: 'equipment';
  id: string;
  name: string;
  visibility: Visibility;
  equipmentKind: EquipmentKind;
  tier: EquipmentTier;
  atkBonus: number;
}

export interface SpellCard {
  kind: 'spell';
  id: string;
  name: string;
  visibility: Visibility;
  dmg?: number;
  heal?: number;
}

export type NonEnemyCard = ItemCard | EquipmentCard | SpellCard;
export type Card = EnemyCard | NonEnemyCard;

export type GamePhase = 'draw' | 'play' | 'attack' | 'cleanup';

export interface EquipSlots {
  sword: EquipmentCard | null;
  shield: EquipmentCard | null;
}

export interface PlayerAreas {
  hand: NonEnemyCard[];
  itemSlot: ItemCard | null;
  equip: EquipSlots;
}

export interface DiscardPile {
  // cards[0] is the public top card; the rest are private unless a
  // card effect reveals them (e.g. digging).
  cards: NonEnemyCard[];
}

export interface PlayerState {
  id: string;
  xp: number;
  upgradeTokens: number;
  areas: PlayerAreas;
  lockedMonsterId?: string;
}

export interface GameState {
  id: string;
  players: [PlayerState, PlayerState];
  community: NonEnemyCard[];
  discard: DiscardPile;
  monsterTiers: EnemyCard[][];
  turn: {
    activePlayerId: string;
    phase: GamePhase;
  };
  winnerId?: string;
}
