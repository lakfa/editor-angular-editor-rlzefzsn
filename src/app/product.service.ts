import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class ProductService {
  data: any;

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get('https://fakestoreapi.com/products');
  }

  deleteProduct(id) {
    return this.http.delete('https://fakestoreapi.com/products/' + id);
  }
}
