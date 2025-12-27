export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  short_description: string;
  part_number: string;
  spec_summary: string;
  datasheet_url?: string;
  contact_note?: string;
  images?: string[];
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string; // Path to real image or SVG
  productTypes?: string[];
  brands?: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo_url?: string;
  image?: string; // Brand logo or banner image
  productCount?: number; // Number of products from this brand
}

export interface ContactInfo {
  email: string;
  whatsapp_number: string;
}
