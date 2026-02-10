// lib/api.ts
import { ProductsResponse, Product } from '@/types';

const BASE_URL = 'https://dummyjson.com/products';

export async function getProducts(
  limit: number = 10,
  skip: number = 0,
  category?: string
): Promise<ProductsResponse> {
  let url = `${BASE_URL}?limit=${limit}&skip=${skip}`;
  
  if (category && category !== 'all') {
    url = `${BASE_URL}/category/${category}?limit=${limit}&skip=${skip}`;
  }
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
}

export async function getProduct(id: string): Promise<Product> {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json();
}

export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
}

export async function getProductsByCategory(category: string): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/category/${category}`);
  if (!response.ok) {
    throw new Error('Failed to fetch products by category');
  }
  return response.json();
}