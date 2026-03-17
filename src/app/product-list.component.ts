import { Component, OnInit } from '@angular/core';
import { ProductService } from './product.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  providers: [ProductService],
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  filteredProducts: any[] = [];
  loading: boolean = false;
  error: any;
  selectedProduct: any;
  flag = false;

  filterForm = new FormGroup({
    search: new FormControl(''),
    minPrice: new FormControl(0),
    maxPrice: new FormControl(9999),
  });

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
    this.filterForm.valueChanges.subscribe((val) => {
      this.filterProducts(val);
    });
  }

  loadProducts() {
    debugger;
    this.loading = true;
    this.productService.getProducts().subscribe(
      (data: any) => {
        this.products = data;
        this.filteredProducts = data;
        this.loading = false;
      },
      (err) => {
        this.error = err;
        this.loading = false;
      }
    );
  }

  filterProducts(val: any) {
    this.filteredProducts = this.products.filter((p) => {
      return (
        p.title.toLowerCase().includes(val.search.toLowerCase()) &&
        p.price >= val.minPrice &&
        p.price <= val.maxPrice
      );
    });
  }

  selectProduct(product: any) {
    this.selectedProduct = product;
    this.flag = true;
  }

  deleteProduct(id: any) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }

  getTotal() {
    let total = 0;
    for (let i = 0; i < this.filteredProducts.length; i++) {
      total = total + this.filteredProducts[i].price;
    }
    return total;
  }
}
