import { Component, OnInit } from '@angular/core';
import { Cart as CartService } from '../../services/cart';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart implements OnInit {
  items: Product[] = [];
  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.items = this.cartService.getItems();
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.items.reduce((sum, item) => sum + item.price, 0);
  }

  checkout() {
    this.cartService.clearCart();
    this.items = [];
    this.total = 0;
    alert('შეკვეთა გაფორმებულია!');
  }
}