import apiClient from "../../../infrastructure/apiClient";
import type { Product } from "../types/product";

export async function getProducts(
  pageNumber: number = 1,
  pageSize: number = 100): Promise<Product[]> {
  const response = await apiClient.get<Product[]>("/api/products", {
    params: { pageNumber, pageSize }
  });
  return response.data;
}

export async function getProductById(productId: string): Promise<Product> {
  const response = await apiClient.get<Product>(`/api/products/${productId}`);
  return response.data;
}
