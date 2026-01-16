import type { PagedResponse, ProductDetail, ProductSummary } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export async function fetchProducts(page: number, size = 10): Promise<PagedResponse<ProductSummary>> {
  const response = await fetch(`${API_BASE_URL}/api/products?page=${page}&size=${size}`);
  if (!response.ok) {
    throw new Error("Failed to load products");
  }
  return response.json();
}

export async function fetchProductDetail(id: number): Promise<ProductDetail> {
  const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
  if (!response.ok) {
    throw new Error("Failed to load product details");
  }
  return response.json();
}
