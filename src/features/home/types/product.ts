import type { Category } from './category';

export interface ProductImage {
  productImageId: string;
  location: string;
  isPrimary: boolean;
};

export interface Product {
  productId: string;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  addedDate: string;
  lastModified: string;
  images: ProductImage[];
  categories?: Category[]; 
};
