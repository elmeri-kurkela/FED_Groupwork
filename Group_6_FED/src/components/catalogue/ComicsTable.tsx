import { Table } from "@chakra-ui/react";
import type { ComicBook } from "../../types";
import styles from "./ComicsTable.module.css";

interface ComicsTableProps {
  comics: ComicBook[];
  onSelect: (comic: ComicBook) => void;
}

export default function ComicsTable({ comics, onSelect }: ComicsTableProps) {
  if (comics.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyText}>
          There are no comics that match your filters.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <Table.Root size="sm" className={styles.table}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader className={styles.headerCell}>
              Title
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Author
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Category
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Condition
            </Table.ColumnHeader>
            <Table.ColumnHeader
              className={`${styles.headerCell} ${styles.numeric}`}
            >
              Price
            </Table.ColumnHeader>
            <Table.ColumnHeader
              className={`${styles.headerCell} ${styles.numeric}`}
            >
              Stock
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {comics.map((c) => (
            <Table.Row key={c.id} className={styles.row}>
              <Table.Cell className={`${styles.cell} ${styles.titleCell}`}>
                <button
                  type="button"
                  className={styles.selectButton}
                  onClick={() => onSelect(c)}
                  aria-label={`View details for ${c.title}`}
                >
                  {c.title}
                </button>
              </Table.Cell>
              <Table.Cell className={styles.cell}>{c.author}</Table.Cell>
              <Table.Cell className={styles.cell}>{c.category}</Table.Cell>
              <Table.Cell className={styles.cell}>{c.condition}</Table.Cell>
              <Table.Cell className={`${styles.cell} ${styles.numeric}`}>
                €{c.price.toFixed(2)}
              </Table.Cell>
              <Table.Cell className={`${styles.cell} ${styles.numeric}`}>
                {c.stock}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
}
