import { Component, inject, signal } from '@angular/core';
import { PokemonDataService } from './pokemon-data';


@Component({
  selector: 'app-pokemon-regions',
  standalone: true,
  imports: [],
  template: `
    <main class="regions-page">
      <h1>Favorite Pokémon Database</h1>
      
      <div class="tab-row">
        <button [class.active]="activeRegion() === 'Kanto'" (click)="setRegion('Kanto')">Kanto Region</button>
        <button [class.active]="activeRegion() === 'Johto'" (click)="setRegion('Johto')">Johto Region</button>
        <button [class.active]="activeRegion() === 'Hoenn'" (click)="setRegion('Hoenn')">Hoenn Region</button>
      </div>

      <div class="poke-grid">
        @for (poke of dataService.pokemonList(); track poke.id) {
          @if (poke.region === activeRegion()) {
            <div class="poke-card">
              <div class="poke-icon">{{ poke.emoji }}</div>
              <h2>{{ poke.name }}</h2>
              <span class="type-badge">{{ poke.type }}</span>
              <p class="held-item">💼 <strong>Held Item:</strong> {{ poke.heldItem }}</p>
              <p class="description">{{ poke.description }}</p>
            </div>
          }
        }
      </div>
    </main>
  `,
  styles: [`
    .regions-page { padding: 2rem; font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; text-align: center; }
    .tab-row { display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; }
    .tab-row button { padding: 0.75rem 1.5rem; font-size: 1rem; font-weight: bold; border: 1px solid #cbd5e1; background: white; border-radius: 6px; cursor: pointer; }
    .tab-row button.active { background-color: #3b82f6; color: white; border-color: #3b82f6; }
    .poke-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; justify-content: center; margin-top: 1rem; }
    .poke-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.5rem; background: #ffffff; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); text-align: left; box-sizing: border-box; }
    .poke-icon { font-size: 2.5rem; text-align: center; margin-bottom: 0.5rem; }
    .poke-card h2 { margin: 0 0 0.5rem 0; font-size: 1.5rem; color: #1e293b; }
    .type-badge { display: inline-block; background-color: #f1f5f9; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.85rem; font-weight: 600; color: #475569; }
    .held-item { font-size: 0.9rem; margin-top: 0.75rem; color: #1e293b; }
    .description { font-size: 0.95rem; color: #475569; line-height: 1.5; margin-bottom: 0; }
  `]
})
export class PokemonRegionsComponent {
  dataService = inject(PokemonDataService);
  activeRegion = signal<'Kanto' | 'Johto' | 'Hoenn'>('Kanto');

  setRegion(region: 'Kanto' | 'Johto' | 'Hoenn'): void {
    this.activeRegion.set(region);
  }
}
