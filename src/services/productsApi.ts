import type { Product } from "../types/product";
import { DEFAULT_PRODUCTS } from "../data/products";

const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "");

export async function fetchProducts(): Promise<{ products: Product[]; source: "api" | "local" }> {
  if (!API_BASE_URL) {
    return { products: DEFAULT_PRODUCTS, source: "local" };
  }

  const response = await fetch(`${API_BASE_URL}/api/products`);
  if (!response.ok) {
    throw new Error(`Falha ao buscar produtos da API (HTTP ${response.status})`);
  }

  const products = (await response.json()) as Product[];
  return { products, source: "api" };
}
