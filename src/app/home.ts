import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  // 1. FIXED: HTML Template written directly inline using backticks
  template: `
    <main class="welcome-box">
      <h1>The World of Pokémon Regions</h1>
      <p>Track your regional dream teams and calculate marketplace item transactions smoothly with reactive computing power.</p>
      
      <div class="link-grid">
        <div class="action-card" routerLink="/regions">
          <h3>🐾 View Dream Teams</h3>
          <p>Explore your favorite pocket monsters organized neatly across Kanto, Johto, and Hoenn collections.</p>
        </div>
        
        <div class="action-card" routerLink="/mart">
          <h3>🏪 Visit PokéMart</h3>
          <p>Stock up your trainer inventory, test cart states, and track grand totals automatically.</p>
        </div>
      </div>
    </main>
  `,
  // 2. FIXED: CSS Styles written directly inline using backticks
  styles: [`
    .welcome-box { 
      max-width: 800px; 
      margin: 5rem auto; 
      text-align: center; 
      font-family: Arial, sans-serif; 
      padding: 0 1rem; 
    }
    .welcome-box h1 { 
      font-size: 2.5rem; 
      color: #0f172a; 
      margin-bottom: 1rem; 
    }
    .welcome-box p { 
      font-size: 1.1rem; 
      color: #475569; 
      margin-bottom: 3rem; 
      line-height: 1.6; 
    }
    .link-grid { 
      display: flex; 
      gap: 2rem; 
      justify-content: center; 
      flex-wrap: wrap; 
    }
    .action-card { 
      border: 1px solid #cbd5e1; 
      padding: 2rem; 
      border-radius: 8px; 
      background: white; 
      cursor: pointer; 
      text-align: left; 
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); 
      width: 280px; 
      box-sizing: border-box; 
    }
    .action-card:hover { 
      border-color: #3b82f6; 
      transform: translateY(-2px); 
      transition: all 0.2s ease-in-out; 
    }
    .action-card h3 { 
      margin-top: 0; 
      color: #1e293b; 
      font-size: 1.25rem; 
    }
    .action-card p { 
      font-size: 0.95rem; 
      color: #64748b; 
      margin-bottom: 0; 
      line-height: 1.5; 
    }
  `]
})
export class HomeComponent {
  // Navigation dashboard canvas entry layer
}
