import { useState } from "react";
import type { Product } from "../types/product";
import { SearchBar } from "./SearchBar";
import { ProductTable } from "./ProductTable";
import styles from "./FilterableProductTable.module.css";

interface FilterableProductTableProps {
  products: Product[];
}

/**
 * Passo 3 e 4 de "Thinking in React":
 * Estado mínimo vive no ancestral comum de SearchBar e ProductTable.
 * A lista filtrada e a contagem são DERIVADAS — nunca salvas em useState.
 */
export function FilterableProductTable({ products }: FilterableProductTableProps) {
  const [filterText, setFilterText] = useState<string>("");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  const visibleCount = products.filter((p) => {
    const matchesText = p.name.toLowerCase().includes(filterText.trim().toLowerCase());
    const matchesStock = inStockOnly ? p.stocked : true;
    return matchesText && matchesStock;
  }).length;

  return (
    <section className={styles.card} aria-label="Tabela filtrável de produtos">
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />
      <p className={styles.counter} aria-live="polite">
        Exibindo {visibleCount} de {products.length} produto(s)
      </p>
      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />
    </section>
  );
}
