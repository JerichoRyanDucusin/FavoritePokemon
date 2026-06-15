import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar'; // FIXED: Points directly to your folder path location
import { PokemartComponent } from './pokemart';
import { PokemonRegionsComponent } from './pokemon-regions';
import { HomeComponent } from './home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, PokemartComponent, PokemonRegionsComponent, HomeComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'FavoritePokemon';
}
