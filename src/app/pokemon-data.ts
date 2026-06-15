import { Injectable, signal, computed } from '@angular/core';

export interface Pokemon {
  id: number;
  name: string;
  region: 'Kanto' | 'Johto' | 'Hoenn';
  type: string;
  heldItem: string;
  description: string;
  emoji: string;
}

export interface MartItem {
  id: number;
  name: string;
  price: number;
  description: string;
  emoji: string;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonDataService {
  // 1. EXTENDED DATASET: Exactly 6 Pokémon objects per region (18 total)
  pokemonList = signal<Pokemon[]>([
    // === KANTO REGION (6) ===
    { id: 1, name: 'Charizard', region: 'Kanto', type: 'Fire / Flying', heldItem: 'Charizardite Y', description: 'Flies in search of powerful opponents. Its breath melts anything.', emoji: '🔥' },
    { id: 2, name: 'Gengar', region: 'Kanto', type: 'Ghost / Poison', heldItem: 'Life Orb', description: 'Hides inside shadows and absorbs surrounding heat rapidly.', emoji: '😈' },
    { id: 3, name: 'Blastoise', region: 'Kanto', type: 'Water', heldItem: 'Mystic Water', description: 'The rocket cannons on its shell fire water spouts that pierce steel.', emoji: '🐢' },
    { id: 4, name: 'Pikachu', region: 'Kanto', type: 'Electric', heldItem: 'Light Ball', description: 'Stores electricity in its cheeks and discharges it when angered.', emoji: '⚡' },
    { id: 5, name: 'Dragonite', region: 'Kanto', type: 'Dragon / Flying', heldItem: 'Yache Berry', description: 'An extremely intelligent Pokémon capable of flying around the globe.', emoji: '🐉' },
    { id: 6, name: 'Alakazam', region: 'Kanto', type: 'Psychic', heldItem: 'Twisted Spoon', description: 'Its brain cells multiply continually, giving it an infinite IQ.', emoji: '🥄' },

    // === JOHTO REGION (6) ===
    { id: 7, name: 'Typhlosion', region: 'Johto', type: 'Fire', heldItem: 'Choice Specs', description: 'Attacks using blistering bursts of fire that burn things to ash.', emoji: '🌋' },
    { id: 8, name: 'Ampharos', region: 'Johto', type: 'Electric', heldItem: 'Magnet', description: 'The bright light on its tail acts as a beacon for lost travelers.', emoji: '🐑' },
    { id: 9, name: 'Scizor', region: 'Johto', type: 'Bug / Steel', heldItem: 'Metal Coat', description: 'It intimidates foes by raising its pincers, which look like eyes.', emoji: '✂️' },
    { id: 10, name: 'Tyranitar', region: 'Johto', type: 'Rock / Dark', heldItem: 'Leftovers', description: 'Its body cannot be damaged by any attack, making it eager for battle.', emoji: '🦖' },
    { id: 11, name: 'Lugia', region: 'Johto', type: 'Psychic / Flying', heldItem: 'Heavy Boots', description: 'It sleeps in a deep-sea trench because its wings hold devastating power.', emoji: '🦅' },
    { id: 12, name: 'Feraligatr', region: 'Johto', type: 'Water', heldItem: 'Life Orb', description: 'It opens its huge mouth to bite opponents, crushing them instantly.', emoji: '🐊' },

    // === HOENN REGION (6) ===
    { id: 13, name: 'Sceptile', region: 'Hoenn', type: 'Grass', heldItem: 'Miracle Seed', description: 'Agilely leaps through jungle branches to ambush targets.', emoji: '🦎' },
    { id: 14, name: 'Metagross', region: 'Hoenn', type: 'Steel / Psychic', heldItem: 'Assault Vest', description: 'Features four separate brains linked into a neural computer network.', emoji: '🤖' },
    { id: 15, name: 'Blaziken', region: 'Hoenn', type: 'Fire / Fighting', heldItem: 'Choice Band', description: 'Flames spurt from its wrists when it engages tough opponents.', emoji: '🐓' },
    { id: 16, name: 'Gardevoir', region: 'Hoenn', type: 'Psychic / Fairy', heldItem: 'Mind Plate', description: 'It will unleash total psychokinetic power to protect its trainer.', emoji: '💃' },
    { id: 17, name: 'Salamence', region: 'Hoenn', type: 'Dragon / Flying', heldItem: 'Dragon Fang', description: 'Its deep desire to fly triggered a sudden mutation growing wings.', emoji: '🐲' },
    { id: 18, name: 'Swampert', region: 'Hoenn', type: 'Water / Ground', heldItem: 'Soft Sand', description: 'It possesses enough power to easily drag boulders weighing over a ton.', emoji: '🐟' }
  ]);

  // 2. PokéMart Inventory Catalog array
  martInventory = signal<MartItem[]>([
    { id: 101, name: 'Poké Ball', price: 200, description: 'A device for catching wild Pokémon.', emoji: '🔴' },
    { id: 102, name: 'Great Ball', price: 600, description: 'Provides higher operational catch rates.', emoji: '🔵' },
    { id: 103, name: 'Ultra Ball', price: 1200, description: 'An excellent ball with ultra catch parameters.', emoji: '🟡' },
    { id: 104, name: 'Potion', price: 300, description: 'Restores a Pokémon\'s HP by 20 points.', emoji: '🧪' },
    { id: 105, name: 'Super Potion', price: 700, description: 'Restores a Pokémon\'s HP by 60 points.', emoji: '🧪' },
    { id: 106, name: 'Hyper Potion', price: 1500, description: 'Restores a Pokémon\'s HP by 200 points.', emoji: '🧪' },
    { id: 107, name: 'Max Elixir', price: 4500, description: 'Fully restores PP of all structural moves.', emoji: '🍯' },
    { id: 108, name: 'Revive', price: 2000, description: 'Revives a fainted Pokémon to half max HP.', emoji: '💎' },
    { id: 109, name: 'Full Heal', price: 600, description: 'Heals all operational status conditions.', emoji: '💊' },
    { id: 110, name: 'Rare Candy', price: 10000, description: 'Raises a Pokémon\'s level by exactly one.', emoji: '🍬' }
  ]);

  // 3. Cart State Signals
  private cartItems = signal<MartItem[]>([]); 
  cart = this.cartItems.asReadonly();    

  // 4. Computed Pricing derived properties
  totalPrice = computed(() => 
    this.cartItems().reduce((sum, item) => sum + item.price, 0)
  );

  addToCart(product: MartItem) {
    this.cartItems.update(current => [...current, product]);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
