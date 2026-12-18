import type { ReactNode } from "react";
import type { Product } from "../types/product";
import { ProductCategoryRow } from "./ProductCategoryRow";
import { ProductRow } from "./ProductRow";
import styles from "./ProductTable.module.css";

interface ProductTableProps {
  products: Product[];
  filterText: string;
  inStockOnly: boolean;
}

export function ProductTable({
  products,
  filterText,
  inStockOnly,
}: ProductTableProps) {
  const rows: ReactNode[] = [];
  let lastCategory: string | null = null;
  const normalizedFilter = filterText.trim().toLowerCase();

  for (const product of products) {
    if (!product.name.toLowerCase().includes(normalizedFilter)) {
      continue;
    }
    if (inStockOnly && !product.stocked) {
      continue;
    }

    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={`cat-${product.category}`}
        />,
      );
      lastCategory = product.category;
    }

    rows.push(
      <ProductRow
        product={product}
        key={product.id ?? `${product.category}-${product.name}`}
      />,
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headerRow}>
            <th className={styles.headerName} scope="col">
              Name
            </th>
            <th className={styles.headerPrice} scope="col">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows
          ) : (
            <tr>
              <td colSpan={2} className={styles.empty}>
                Nenhum produto encontrado para o filtro atual.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
