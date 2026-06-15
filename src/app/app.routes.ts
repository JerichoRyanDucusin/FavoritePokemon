import { Routes } from '@angular/router';
import { HomeComponent } from './home';
import { PokemonRegionsComponent } from './pokemon-regions';
import { PokemartComponent } from './pokemart';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'regions', component: PokemonRegionsComponent },
  { path: 'mart', component: PokemartComponent },
  // FIXED: Tells Angular what to load when the URL path is completely empty
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];
