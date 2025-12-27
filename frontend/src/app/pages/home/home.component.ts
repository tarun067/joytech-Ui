import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Category, Brand, Product } from '../../models/product.model';
import { combineLatest } from 'rxjs';

interface CategoryWithBrands extends Category {
  brandObjects: Brand[];
}


// Portfolio-driven category data (replace image paths with real images as available)
const CATEGORY_PORTFOLIO: Category[] = [
  {
    id: 'wires-cables',
    name: 'Wires, Cables & Electrical Components',
    image: 'assets/images/wires-cables/wires-cables.svg',
    productTypes: ['Power Cables', 'Control Cables', 'Armored Cables'],
    brands: ['Polycab', 'Finolex', 'Havells', 'KEI']
  },
  {
    id: 'switchgear',
    name: 'Switchgear & Circuit Protection Solutions',
    image: 'assets/images/switchgear/switchgear.svg',
    productTypes: ['Circuit Breakers', 'Panel Assemblies', 'Disconnect Switches'],
    brands: ['ABB', 'Siemens', 'Schneider', 'L&T']
  },
  {
    id: 'automation',
    name: 'Industrial Automation & Control Gear',
    image: 'assets/images/automation/automation.svg',
    productTypes: ['PLC Controllers', 'Relays', 'Timers & Counters'],
    brands: ['Siemens', 'ABB', 'Schneider', 'Delta']
  },
  {
    id: 'motors',
    name: 'Electric Motors: AC, DC & Geared Motors',
    image: 'assets/images/motors/motors.svg',
    productTypes: ['AC & DC Motors', 'Induction Motors', 'Geared Motors', 'Servo Motors'],
    brands: ['Siemens', 'ABB', 'CG Power', 'Kirloskar', 'Crompton', 'Bharat Bijlee']
  },
  {
    id: 'safety',
    name: 'Safety Products & Protective Gear',
    image: 'assets/images/safety/safety-helmet.svg',
    productTypes: ['Safety Helmets', 'Goggles', 'Gloves', 'Shoes', 'Respirators'],
    brands: ['3M', 'Honeywell', 'Karam', 'Liberty', 'Hillson']
  },
  {
    id: 'lighting',
    name: 'Lighting & Wiring Devices',
    image: 'assets/images/lighting/lighting.svg',
    productTypes: ['LED Lights', 'Switches', 'Socket Outlets'],
    brands: ['Philips', 'Bajaj', 'Havells', 'Legrand']
  },
  {
    id: 'it-products',
    name: 'IT Products & Networking Solutions',
    image: 'assets/images/it-products/it-products.svg',
    productTypes: ['Laptops & Desktops', 'Printers', 'Networking Devices', 'Storage Devices'],
    brands: ['HP', 'Dell', 'Lenovo', 'Acer', 'Canon', 'Epson', 'Cisco', 'TP-Link', 'D-Link', 'Logitech', 'Seagate', 'WD', 'Kingston']
  }
];

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  @ViewChild('brandCarousel') brandCarousel!: ElementRef;
  window = window; // Make window accessible in template

  categories: Category[] = CATEGORY_PORTFOLIO;
  brands: Brand[] = [];
  categoriesWithBrands: CategoryWithBrands[] = [];
  products: Product[] = [];
  selectedCategory: CategoryWithBrands | null = null;
  filteredBrands: Brand[] = [];
  carouselPosition = 0;
  carouselItemWidth = 216; // width + gap (200px + 16px gap)

  // Brand modal state
  showBrandModal = false;
  selectedBrand: Brand | null = null;
  selectedCategoryForBrand: Category | null = null;
  brandProducts: Product[] = [];
  currentPage = 1;
  itemsPerPage = 6;

  // All brands view state
  showAllBrandsModal = false;
  allBrandsInCategory: Brand[] = [];
  allBrandsCategorySelected: Category | null = null;

  // Brand products view state
  showBrandProductsModal = false;
  selectedBrandForProducts: Brand | null = null;
  selectedCategoryForBrandProducts: Category | null = null;
  brandProductsFiltered: Product[] = [];
  searchQuery = '';
  selectedFilterSpec = '';
  sortBy = 'name'; // 'name' or 'count'
  filteredBrandProducts: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.productService.getCategories(),
      this.productService.getBrands(),
      this.productService.getProducts()
    ]).subscribe(([cats, brds, prods]) => {
      // Merge service categories with CATEGORY_PORTFOLIO to preserve brands data
      this.categories = CATEGORY_PORTFOLIO.map(portfolioCAT => {
        const serviceCAT = cats.find(c => c.id === portfolioCAT.id);
        return { ...serviceCAT, ...portfolioCAT };
      });
      
      this.brands = brds;
      this.products = prods;
      
      console.log('All data loaded - Categories:', this.categories.length, 'Brands:', brds.length, 'Products:', prods.length);
      console.log('Categories with brands:', this.categories);
      
      this.organizeBrandsByCategory();
    });
  }

  private organizeBrandsByCategory(): void {
    if (this.categories.length === 0 || this.products.length === 0 || this.brands.length === 0) {
      console.log('Not all data is ready yet');
      return;
    }

    this.categoriesWithBrands = this.categories.map(cat => {
      // Find Brand objects for the brands listed in the category
      const brandObjects = (cat.brands || []).map(brandName => {
        const brandObj = this.brands.find(b => b.name === brandName);
        if (brandObj) {
          // Count products for this brand in this category
          const count = this.products.filter(p => p.brand === brandName && p.category === cat.name).length;
          return { ...brandObj, productCount: count };
        }
        return brandObj;
      }).filter(Boolean) as Brand[];
      return {
        ...cat,
        brandObjects
      };
    });

    // Select first category by default
    if (this.categoriesWithBrands.length > 0) {
      this.selectCategory(this.categoriesWithBrands[0]);
    }

    console.log('Categories with brands organized:', this.categoriesWithBrands);
  }

  selectCategory(category: CategoryWithBrands): void {
    this.selectedCategory = category;
    this.filteredBrands = category.brandObjects;
    this.carouselPosition = 0; // Reset carousel position
    console.log('Selected category:', category.name, 'Brands:', this.filteredBrands.length);
  }

  scrollCarousel(direction: 'left' | 'right'): void {
    const maxScroll = Math.max(0, this.filteredBrands.length * this.carouselItemWidth - window.innerWidth + 100);
    
    if (direction === 'right') {
      this.carouselPosition = Math.min(this.carouselPosition + this.carouselItemWidth, maxScroll);
    } else {
      this.carouselPosition = Math.max(this.carouselPosition - this.carouselItemWidth, 0);
    }
  }

  navigateToCategory(categoryId: string): void {
    this.router.navigate(['/category', categoryId]);
  }

  onBrandClick(brand: Brand | string, category: Category): void {
    // Handle both Brand objects and string brand names
    const brandName = typeof brand === 'string' ? brand : brand.name;
    const brandObj = this.brands.find(b => b.name === brandName) || {
      id: brandName,
      name: brandName
    };
    
    this.selectedBrand = brandObj as Brand;
    this.selectedCategoryForBrand = category;
    this.brandProducts = this.products.filter(p => p.brand === brandName && p.category === category.name);
    this.currentPage = 1;
    this.showBrandModal = true;
    console.log(`Showing ${brandName} products in ${category.name}:`, this.brandProducts.length);
  }

  openAllBrandsModal(category: Category): void {
    console.log('openAllBrandsModal called with category:', category);
    this.allBrandsCategorySelected = category;
    // Get all unique brands for this category with product counts
    const brandNames = category.brands || [];
    this.allBrandsInCategory = brandNames.map(brandName => {
      const brandObj = this.brands.find(b => b.name === brandName);
      const count = this.products.filter(p => p.brand === brandName && p.category === category.name).length;
      return {
        ...(brandObj || { id: brandName, name: brandName }),
        productCount: count
      };
    }).sort((a, b) => (b.productCount || 0) - (a.productCount || 0));

    this.showAllBrandsModal = true;
    console.log(`Opened all brands for ${category.name}:`, this.allBrandsInCategory);
    console.log('showAllBrandsModal is now:', this.showAllBrandsModal);
  }

  closeAllBrandsModal(): void {
    this.showAllBrandsModal = false;
    this.allBrandsCategorySelected = null;
    this.allBrandsInCategory = [];
  }

  onBrandSelectFromList(brand: Brand, category: Category): void {
    console.log('onBrandSelectFromList called with brand:', brand, 'category:', category);
    this.selectedBrandForProducts = brand;
    this.selectedCategoryForBrandProducts = category;
    this.showAllBrandsModal = false;
    this.showBrandProductsModal = true;
    
    // Load products for this brand + category
    this.brandProductsFiltered = this.products.filter(
      p => p.brand === brand.name && p.category === category.name
    );
    
    // Reset filters
    this.searchQuery = '';
    this.selectedFilterSpec = '';
    this.sortBy = 'name';
    this.applyFilters();
    
    console.log(`Showing ${brand.name} products in ${category.name}:`, this.brandProductsFiltered.length);
    console.log('showBrandProductsModal is now:', this.showBrandProductsModal);
  }

  closeBrandProductsModal(): void {
    this.showBrandProductsModal = false;
    this.selectedBrandForProducts = null;
    this.selectedCategoryForBrandProducts = null;
    this.brandProductsFiltered = [];
    this.filteredBrandProducts = [];
    this.searchQuery = '';
    this.selectedFilterSpec = '';
  }

  applyFilters(): void {
    let filtered = [...this.brandProductsFiltered];

    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.part_number.toLowerCase().includes(query) ||
        p.spec_summary.toLowerCase().includes(query)
      );
    }

    // Filter by spec (if selected)
    if (this.selectedFilterSpec) {
      filtered = filtered.filter(p =>
        p.spec_summary.toLowerCase().includes(this.selectedFilterSpec.toLowerCase())
      );
    }

    // Sort
    if (this.sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    this.filteredBrandProducts = filtered;
  }

  get uniqueSpecs(): string[] {
    const specs = new Set<string>();
    this.brandProductsFiltered.forEach(p => {
      // Extract first word/phrase from spec_summary for filter options
      const parts = p.spec_summary.split(',').map(s => s.trim());
      if (parts.length > 0) {
        specs.add(parts[0]);
      }
    });
    return Array.from(specs).slice(0, 5); // Limit to 5 filter options
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedFilterSpec = '';
    this.sortBy = 'name';
    this.applyFilters();
  }

  closeBrandModal(): void {
    this.showBrandModal = false;
    this.selectedBrand = null;
    this.selectedCategoryForBrand = null;
    this.brandProducts = [];
    this.currentPage = 1;
  }

  get paginatedProducts(): Product[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.brandProducts.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.brandProducts.length / this.itemsPerPage);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  get pageNumbers(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  trackById(index: number, item: Category | Brand | CategoryWithBrands): string {
    return item.id;
  }

  // getCategoryHighlights removed; use cat.productTypes and cat.brands directly

  getCategoryIcon(categoryName: string): string {
    const icons: { [key: string]: string } = {
      'Wires, Cables & Electrical Components': '⚡',
      'Switchgear & Circuit Protection Solutions': '🔌',
      'Industrial Automation & Control Gear': '⚙️',
      'Lighting & Wiring Devices': '💡',
      'Electric Motors: AC, DC & Geared Motors': '🔧',
      'Safety Products & Protective Gear': '🛡️',
      'IT Products & Networking Solutions': '💻'
    };
    return icons[categoryName] || '📦';
  }

  getCategoryImagePath(categoryName: string): string {
    const imageMap: { [key: string]: string } = {
      'Wires, Cables & Electrical Components': 'assets/images/wires-cables/wires-cables.svg',
      'Switchgear & Circuit Protection Solutions': 'assets/images/switchgear/switchgear.svg',
      'Industrial Automation & Control Gear': 'assets/images/automation/automation.svg',
      'Lighting & Wiring Devices': 'assets/images/lighting/lighting.svg',
      'Electric Motors: AC, DC & Geared Motors': 'assets/images/motors/motors.svg',
      'Safety Products & Protective Gear': 'assets/images/safety/safety-helmet.svg',
      'IT Products & Networking Solutions': 'assets/images/it-products/it-products.svg'
    };
    return imageMap[categoryName] || 'assets/images/wires-cables/wires-cables.svg';
  }

  getBrandLogoPath(brandName: string): string {
    const brandLogoMap: { [key: string]: string } = {
      '3M': 'assets/images/Logo/3M India Symbol PNG.png',
      'ABB': 'assets/images/Logo/ABB India Logo PNG.png',
      'Acer': 'assets/images/Logo/Acer Logo.svg',
      'Bajaj': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Bharat Bijlee': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Canon': 'assets/images/Logo/Canon Logo.svg',
      'CG Power': 'assets/images/Logo/CG Power and Industrial Solutions Symbol SVG.svg',
      'Cisco': 'assets/images/Logo/Cisco Logo.svg',
      'Crompton': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'D-Link': 'assets/images/Logo/D-Link Logo.svg',
      'Dell': 'assets/images/Logo/Dell Logo.svg',
      'Delta': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Epson': 'assets/images/Logo/Epson Logo.svg',
      'Finolex': 'assets/images/Logo/Finolex Cables Logo PNG.png',
      'Havells': 'assets/images/Logo/Havells India Logo PNG.png',
      'Hillson': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Honeywell': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'HP': 'assets/images/Logo/HP Logo.svg',
      'Karam': 'assets/images/Logo/Karam.jpg',
      'KEI': 'assets/images/Logo/KEI Industries Logo SVG.svg',
      'Kingston': 'assets/images/Logo/Kingston Logo.svg',
      'Kirloskar': 'assets/images/Logo/Kirloskar Ferrous Industries Symbol PNG.png',
      'L&T': 'assets/images/Logo/Larsen & Toubro Symbol PNG.png',
      'Legacy': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Legrand': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Lenovo': 'assets/images/Logo/Lenovo Logo.svg',
      'Liberty': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Logitech': 'assets/images/Logo/Logitech Logo.svg',
      'Philips': 'assets/images/Logo/Brown Bull Industries Icon.png',
      'Polycab': 'assets/images/Logo/Polycab India Logo SVG.svg',
      'Schneider': 'assets/images/Logo/Schneider Electric Logo SVG.svg',
      'Seagate': 'assets/images/Logo/Seagate Logo.svg',
      'Siemens': 'assets/images/Logo/Siemens India Logo SVG.svg',
      'TP-Link': 'assets/images/Logo/TP-Link Logo.svg',
      'WD': 'assets/images/Logo/WD Logo.svg'
    };
    return brandLogoMap[brandName] || 'assets/images/Logo/Brown Bull Industries Icon.png';
  }

  get canScrollLeft(): boolean {
    return this.carouselPosition > 0;
  }

  get canScrollRight(): boolean {
    const maxScroll = Math.max(0, this.filteredBrands.length * this.carouselItemWidth - window.innerWidth + 100);
    return this.carouselPosition < maxScroll;
  }
}
