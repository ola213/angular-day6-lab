import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private apiUrl = 'https://dummyjson.com/products';

  constructor(
    private http: HttpClient
  ) {}

  getProducts(): Observable<any> {
    const beauty$ = this.http.get(`${this.apiUrl}/category/beauty?limit=50`);
    
    return beauty$.pipe(
      map((beautyRes: any) => {
        // Custom products requested by user
        const customMakeup = [
          {
            id: 101,
            title: "Pro Matte Lipliner",
            description: "A highly pigmented lipliner that defines and shapes your lips perfectly.",
            price: 6.99,
            thumbnail: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp"
          },
          {
            id: 102,
            title: "Waterproof Eyeliner",
            description: "Long-lasting black liquid eyeliner for an intense and precise wing.",
            price: 8.49,
            thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
          },
          {
            id: 103,
            title: "Sculpting Eyebrow Pencil",
            description: "Double-ended eyebrow pencil with spoolie for natural-looking brows.",
            price: 5.99,
            thumbnail: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp"
          },
          {
            id: 104,
            title: "Nude Liquid Lipstick",
            description: "A soft, matte nude lipstick that lasts all day without drying your lips.",
            price: 11.99,
            thumbnail: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp"
          },
          {
            id: 105,
            title: "Flawless Foundation",
            description: "Full coverage foundation to match all skin tones smoothly.",
            price: 18.99,
            thumbnail: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp"
          }
        ];

        return {
          products: [...beautyRes.products, ...customMakeup]
        };
      })
    );
  }

  searchProducts(keyword: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/search?q=${keyword}`);
  }

}