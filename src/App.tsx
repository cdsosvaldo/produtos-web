import { useEffect, useState } from "react";
import { FilterableProductTable } from "./components/FilterableProductTable";
import { DEFAULT_PRODUCTS } from "./data/products";
import { fetchProducts } from "./services/productsApi";
import type { Product } from "./types/product";
import styles from "./App.module.css";

export function App() {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [source, setSource] = useState<"local" | "api">("local");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchProducts()
      .then((result) => {
        if (!cancelled) {
          setProducts(result.products);
          setSource(result.source);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : "Erro ao consultar a API de produtos.";
          setError(`${message} — exibindo dados locais de fallback.`);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <p className={styles.eyebrow}>IFPI · Programação para Internet II · Thinking in React</p>
          <h1 className={styles.title}>produtos-web</h1>
          <p className={styles.subtitle}>
            Vite + React + TypeScript + CSS Modules seguindo os 5 passos da documentação oficial.
          </p>
        </div>
      </header>

      <main className={styles.main}>
        {source === "api" && (
          <p className={styles.status}>Conectado à API REST externa (VITE_API_URL)</p>
        )}
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <FilterableProductTable products={products} />
      </main>
    </>
  );
}
