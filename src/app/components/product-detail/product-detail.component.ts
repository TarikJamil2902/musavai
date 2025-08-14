import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent {
  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() contact = new EventEmitter<{id: number, name: string}>();

  onContact(): void {
    if (this.product) {
      this.contact.emit({id: this.product.id, name: this.product.name});
    }
  }

  onClose(): void {
    this.close.emit();
  }
}
