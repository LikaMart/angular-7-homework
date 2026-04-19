import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {

  products = [
    { name: 'კლავიატურა', price: 150, category: 'ელექტრონიკა', stock: 5 },
    { name: 'მაუსი', price: 250, category: 'ელექტრონიკა', stock: 3 },
    { name: 'მონიტორი', price: 750, category: 'ელექტრონიკა', stock: 0 },
    { name: 'ყურსასმენი', price: 180, category: 'აქსესუარი', stock: 8 },
    { name: 'ვებკამერა', price: 320, category: 'ელექტრონიკა', stock: 0 },
    { name: 'USB Hub', price: 95, category: 'აქსესუარი', stock: 12 },
  ];

  cart: { name: string; price: number; category: string; stock: number }[] = [];

  addToCart(product: { name: string; price: number; category: string; stock: number }) {
    this.cart.push(product);
  }

  getPriceColor(price: number): string {
    if (price < 200) return 'green';
    if (price <= 500) return 'orange';
    return 'red';
  }
}
