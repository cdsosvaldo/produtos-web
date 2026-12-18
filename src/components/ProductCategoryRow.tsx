import styles from "./ProductCategoryRow.module.css";

interface ProductCategoryRowProps {
  category: string;
}

export function ProductCategoryRow({ category }: ProductCategoryRowProps) {
  return (
    <tr className={styles.categoryRow}>
      <th colSpan={2} className={styles.categoryCell} scope="colgroup">
        {category}
      </th>
    </tr>
  );
}
