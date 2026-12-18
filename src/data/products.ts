import type { Product } from "../types/product";

/**
 * Conjunto clássico da documentação oficial "Thinking in React" (react.dev).
 * Usado diretamente no modo standalone e como fallback caso VITE_API_URL não esteja configurada.
 */
export const DEFAULT_PRODUCTS: Product[] = [
  { id: 1, category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { id: 2, category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { id: 3, category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { id: 4, category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { id: 5, category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { id: 6, category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];
