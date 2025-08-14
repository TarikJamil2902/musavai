import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      code: 'PROD-001',
      name: 'High-Quality T-Shirt',
      description: 'Premium quality cotton t-shirt for all-day comfort.',
      price: 29.99,
      imageUrl: 'https://via.placeholder.com/300x300?text=T-Shirt',
      specifications: [
        { key: 'Material', value: '100% Cotton' },
        { key: 'Color', value: 'White' },
        { key: 'Size', value: 'M' }
      ]
    },
    {
      id: 2,
      code: 'PROD-002',
      name: 'Wireless Earbuds',
      description: 'Crystal clear sound with noise cancellation technology.',
      price: 89.99,
      imageUrl: 'https://via.placeholder.com/300x300?text=Earbuds',
      specifications: [
        { key: 'Battery Life', value: '24 hours' },
        { key: 'Connectivity', value: 'Bluetooth 5.0' },
        { key: 'Water Resistance', value: 'IPX5' }
      ]
    },
    {
      id: 3,
      code: 'PROD-003',
      name: 'Smart Watch',
      description: 'Track your fitness and stay connected on the go.',
      price: 199.99,
      imageUrl: 'https://via.placeholder.com/300x300?text=Smart+Watch',
      specifications: [
        { key: 'Display', value: '1.4\" AMOLED' },
        { key: 'Battery Life', value: '7 days' },
        { key: 'Compatibility', value: 'Android & iOS' }
      ]
    }
  ];

  constructor() { }

  getAllProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Observable<Product | undefined> {
    const product = this.products.find(p => p.id === id);
    return of(product);
  }

  getWhatsAppLink(phoneNumber: string, productName: string): string {
    const message = `Hello, I'm interested in ${productName}. Could you please provide more details?`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  }
}
