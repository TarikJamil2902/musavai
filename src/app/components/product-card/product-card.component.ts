import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() viewDetails = new EventEmitter<number>();
  @Output() contact = new EventEmitter<{id: number, name: string}>();

  onViewDetails(): void {
    this.viewDetails.emit(this.product.id);
  }

  onContact(): void {
    this.contact.emit({id: this.product.id, name: this.product.name});
  }
}
