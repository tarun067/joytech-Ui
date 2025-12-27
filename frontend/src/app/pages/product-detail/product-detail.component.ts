import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  contactEmail = 'contact@joytech.com'; // Replace with actual email
  whatsappNumber = '919876543210'; // Replace with actual WhatsApp number (E.164 format without +)

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      this.loadProduct(productId);
    });
  }

  private loadProduct(id: string): void {
    this.productService.getProductById(id).subscribe(product => {
      this.product = product;
    });
  }

  getEmailLink(): string {
    if (!this.product) return '';
    const subject = `Product Inquiry: ${this.product.name}`;
    const body = `Hi Joytech Gear,\n\nI'm interested in the following product:\n\nProduct: ${this.product.name}\nBrand: ${this.product.brand}\nPart Number: ${this.product.part_number}\n\nCould you please provide bulk order pricing?\n\nThank you.`;
    return `mailto:${this.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  getWhatsappLink(): string {
    if (!this.product) return '';
    const message = `Hi Joytech Gear, I'm interested in ${this.product.name} (${this.product.part_number}). Can you provide bulk order pricing?`;
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
