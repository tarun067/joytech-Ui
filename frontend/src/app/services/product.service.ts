import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { Product, Category, Brand } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsUrl = 'assets/data/products.json';
  private products: Product[] = [];
  private categories: Category[] = [];
  private brands: Brand[] = [];
  private productsLoaded = false;
  private productsSubject = new BehaviorSubject<Product[]>([]);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private brandsSubject = new BehaviorSubject<Brand[]>([]);

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.http.get<Product[]>(this.productsUrl)
      .subscribe(
        (data) => {
          this.products = data;
          this.extractCategories();
          this.extractBrands();
          this.productsLoaded = true;
          
          // Emit to all subjects
          this.productsSubject.next(this.products);
          this.categoriesSubject.next(this.categories);
          this.brandsSubject.next(this.brands);
          
          console.log('Products loaded:', this.products.length);
          console.log('Categories extracted:', this.categories.length, this.categories);
          console.log('Brands extracted:', this.brands.length, this.brands);
        },
        (error) => {
          console.error('Error loading products:', error);
          this.products = [];
          this.productsSubject.next([]);
        }
      );
  }

  private extractCategories(): void {
    const categorySet = new Set(this.products.map(p => p.category));
    this.categories = Array.from(categorySet).map((cat) => ({
      id: cat.toLowerCase().replace(/\s+/g, '-'),
      name: cat
    })).sort((a, b) => a.name.localeCompare(b.name));
  }

  private extractBrands(): void {
    const brandSet = new Set(this.products.map(p => p.brand));
    this.brands = Array.from(brandSet).map((brand) => ({
      id: brand.toLowerCase().replace(/\s+/g, '-'),
      name: brand
    })).sort((a, b) => a.name.localeCompare(b.name));
  }

  getProducts(): Observable<Product[]> {
    return this.productsSubject.asObservable();
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return of(this.products.filter(p => p.category === category));
  }

  getProductsByBrand(brand: string): Observable<Product[]> {
    return of(this.products.filter(p => p.brand === brand));
  }

  getProductById(id: string): Observable<Product | undefined> {
    return of(this.products.find(p => p.id === id));
  }

  getCategories(): Observable<Category[]> {
    return this.categoriesSubject.asObservable();
  }

  getBrands(): Observable<Brand[]> {
    return this.brandsSubject.asObservable();
  }

  getBrandsByCategory(category: string): Observable<Brand[]> {
    const brandsInCategory = new Set(
      this.products.filter(p => p.category === category).map(p => p.brand)
    );
    return of(this.brands.filter(b => brandsInCategory.has(b.name)));
  }
}
