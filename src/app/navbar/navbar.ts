import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PokemonDataService } from '../pokemon-data'; // Adjust path level if needed

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css' // FIXED: Pointing cleanly to your external stylesheet file
})
export class NavbarComponent {
  dataService = inject(PokemonDataService);
}
