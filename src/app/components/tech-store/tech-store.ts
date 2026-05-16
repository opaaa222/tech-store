import { Component } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-tech-store',
  standalone: true,
  imports: [],
  templateUrl: './tech-store.html',
  styleUrl: './tech-store.scss'
})
export class TechStore {
  products: Product[] = [
    { id: 1, name: 'iPhone 17', category: 'სმარტფონი', price: 3200, specs: '50 MP Camera, A19 Pro' },
    { id: 2, name: 'Samsung Galaxy S26 Ultra', category: 'სმარტფონი', price: 3500, specs: '200 MP Camera' },
    { id: 3, name: 'Logitech G923 Steering Wheel', category: 'გეიმინგი', price: 1200, specs: 'Force Feedback' },
    { id: 4, name: 'Gaming Laptop', category: 'ლეპტოპი', price: 6500, specs: 'RTX 4080, 32GB RAM' }
  ];

  cart: Product[] = [];

  addToCart(product: Product) {
    this.cart.push(product);
  }
}