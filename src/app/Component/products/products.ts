import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsService } from '../../Service/products.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any[] = [];

  constructor(
    private productsService: ProductsService
  ) {}

  ngOnInit(): void {

  console.log('Products Component Loaded');

  this.productsService
    .getProducts()
    .subscribe({

      next: (response) => {

        console.log('API Success');
        console.log(response);

        this.products = response.products;

      },

      error: (err) => {

        console.log('API Error');
        console.log(err);

      }

    });

  }}