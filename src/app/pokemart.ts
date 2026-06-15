import { Component, inject } from '@angular/core';
import { PokemonDataService } from './pokemon-data';


@Component({
  selector: 'app-pokemart',
  standalone: true,
  imports: [],
  template: `
    <main class="mart-container">
      <section class="shop-shelf">
        <h1>PokéMart Items</h1>
        <div class="inventory-grid">
          @for (item of dataService.martInventory(); track item.id) {
            <div class="item-card">
              <span class="item-emoji">{{ item.emoji }}</span>
              <h3>{{ item.name }}</h3>
              <p class="price">₱{{ item.price }}</p>
              <p class="desc">{{ item.description }}</p>
              <button class="buy-btn" (click)="dataService.addToCart(item)">Add to Bag</button>
            </div>
          }
        </div>
      </section>

      <section class="checkout-bag">
        <h2>Shopping Bag Summary</h2>
        @for (cartItem of dataService.cart(); track $index) {
          <div class="cart-row">
            <div>
              <strong>{{ cartItem.emoji }} {{ cartItem.name }}</strong>
              <div class="item-math">Price: ₱{{ cartItem.price }}</div>
            </div>
            <span class="subtotal">₱{{ cartItem.price }}</span>
          </div>
        } @empty {
          <div class="empty-msg">Your shopping bag is completely empty.</div>
        }
        
        <div class="total-bar">
          <h3>Total Due: <span>₱{{ dataService.totalPrice() }}</span></h3>
          <button class="checkout-btn" (click)="dataService.clearCart()">Purchase Items / Clear</button>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .mart-container { display: flex; gap: 2rem; padding: 2rem; max-width: 1200px; margin: 0 auto; font-family: Arial, sans-serif; flex-wrap: wrap; }
    .shop-shelf { flex: 2; min-width: 300px; }
    .checkout-bag { flex: 1; min-width: 280px; border: 1px solid #cbd5e1; border-radius: 8px; padding: 1.5rem; background: #f8fafc; height: fit-content; box-sizing: border-box; }
    .inventory-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; margin-top: 1rem; }
    .item-card { border: 1px solid #e2e8f0; padding: 1rem; border-radius: 6px; background: white; text-align: center; box-sizing: border-box; }
    .item-emoji { font-size: 2rem; display: block; margin-bottom: 0.25rem; }
    .item-card h3 { margin: 0 0 0.25rem 0; font-size: 1.1rem; color: #1e293b; }
    .price { font-weight: bold; color: #16a34a; font-size: 1.1rem; margin: 0 0 0.5rem 0; }
    .desc { font-size: 0.85rem; color: #64748b; margin: 0 0 1rem 0; min-height: 40px; line-height: 1.4; }
    .buy-btn { background: #3b82f6; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; font-weight: bold; cursor: pointer; width: 100%; }
    .buy-btn:active { background-color: #1d4ed8; }
    .cart-row { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0; }
    .item-math { font-size: 0.85rem; color: #64748b; margin-top: 0.25rem; }
    .subtotal { font-weight: 600; font-size: 0.95rem; color: #1e293b; }
    .total-bar { margin-top: 1.5rem; border-top: 2px solid #cbd5e1; padding-top: 1rem; }
    .total-bar h3 { display: flex; justify-content: space-between; font-size: 1.2rem; margin: 0 0 1rem 0; }
    .total-bar h3 span { color: #16a34a; }
    .checkout-btn { background: #16a34a; color: white; width: 100%; border: none; padding: 0.75rem; font-size: 1rem; font-weight: bold; border-radius: 6px; cursor: pointer; }
    .checkout-btn:active { background-color: #15803d; }
    .empty-msg { color: #64748b; text-align: center; padding: 1.5rem 0; }
  `]
})
export class PokemartComponent {
  dataService = inject(PokemonDataService);
}
