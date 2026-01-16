export type ProductSummary = {
  id: number;
  name: string;
  shortDescription: string;
  price: number;
  thumbnailUrl: string;
};

export type ProductDetail = {
  id: number;
  name: string;
  shortDescription: string;
  price: number;
  description: string;
  brand: string;
  sku: string;
  weightGrams: number | null;
  dimensions: string | null;
  material: string | null;
  color: string | null;
  stock: number | null;
  thumbnailUrl: string;
  imageUrl: string;
};

export type PagedResponse<T> = {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};
