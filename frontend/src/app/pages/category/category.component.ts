import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product, Brand } from '../../models/product.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit {
  categoryId: string = '';
  categoryName: string = '';
  products: Product[] = [];
  filteredProducts: Product[] = [];
  brands: Brand[] = [];
  selectedBrand: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryId = params['id'];
      this.loadCategoryAndProducts();
    });
  }

  private loadCategoryAndProducts(): void {
    this.productService.getCategories().subscribe(cats => {
      const cat = cats.find(c => c.id === this.categoryId);
      this.categoryName = cat?.name || this.categoryId;
    });

    this.productService.getProductsByCategory(this.categoryName).subscribe(prods => {
      this.products = prods;
      this.filteredProducts = prods;
      this.loadBrandsForCategory();
    });
  }

  private loadBrandsForCategory(): void {
    this.productService.getBrandsByCategory(this.categoryName).subscribe(brds => {
      this.brands = brds;
    });
  }

  filterByBrand(brand: string): void {
    this.selectedBrand = brand;
    if (brand) {
      this.filteredProducts = this.products.filter(p => p.brand === brand);
    } else {
      this.filteredProducts = this.products;
    }
  }

  navigateToProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
  }
}
