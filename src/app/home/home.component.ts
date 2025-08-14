import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;
  isLoading = true;
  adminPhoneNumber = '8801910930410'; // Admin's WhatsApp number with country code

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.isLoading = false;
      }
    });
  }

  onViewDetails(productId: number): void {
    this.productService.getProductById(productId).subscribe({
      next: (product) => {
        if (product) {
          this.selectedProduct = product;
        }
      },
      error: (error) => {
        console.error('Error loading product details:', error);
      }
    });
  }

  onContact(productId: number, productName: string): void {
    const whatsappLink = this.productService.getWhatsAppLink(this.adminPhoneNumber, productName);
    window.open(whatsappLink, '_blank');
  }

  onCloseDetails(): void {
    this.selectedProduct = null;
  }
}
