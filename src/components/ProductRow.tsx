import type { Product } from "../types/product";
import styles from "./ProductRow.module.css";

interface ProductRowProps {
  product: Product;
}

export function ProductRow({ product }: ProductRowProps) {
  return (
    <tr className={styles.row}>
      <td className={styles.nameCell}>
        {product.stocked ? (
          product.name
        ) : (
          <>
            <span className={styles.outOfStock}>{product.name}</span>
            <span className={styles.badge}>Sem estoque</span>
          </>
        )}
      </td>
      <td className={styles.priceCell}>{product.price}</td>
    </tr>
  );
}
