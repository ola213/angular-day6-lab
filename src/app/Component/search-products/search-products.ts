import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../Service/products.service';

@Component({
  selector: 'app-search-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-products.html',
  styleUrl: './search-products.css'
})
export class SearchProducts {
  keyword: string = '';
  products: any[] = [];
  isSearching: boolean = false;

  constructor(private productsService: ProductsService) {}

  search() {
    if (!this.keyword.trim()) return;
    
    this.isSearching = true;
    this.productsService.searchProducts(this.keyword).subscribe({
      next: (res) => {
        this.products = res.products;
        this.isSearching = false;
      },
      error: (err) => {
        console.error(err);
        this.isSearching = false;
      }
    });
  }
}
