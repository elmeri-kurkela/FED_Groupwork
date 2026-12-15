import { Button, Input, NativeSelect } from "@chakra-ui/react";
import { LuSearch } from "react-icons/lu";
import type { OrderStatus } from "../../types";
import { ORDER_STATUSES } from "../../utils/orderUtils";
import styles from "./OrdersFilter.module.css";

interface OrdersFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: OrderStatus | "";
  onStatusFilterChange: (value: OrderStatus | "") => void;
  onClear: () => void;
}

export default function OrdersFilter({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onClear,
}: OrdersFilterProps) {
  const hasFilters = search !== "" || statusFilter !== "";

  return (
    <div className={styles.filters}>
      <div className={styles.searchWrapper}>
        <LuSearch className={styles.searchIcon} aria-hidden="true" />
        <Input
          className={styles.searchInput}
          placeholder="Search by customer or order ID"
          aria-label="Search orders by customer name or order ID"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <NativeSelect.Root className={styles.selectRoot}>
        <NativeSelect.Field
          className={styles.selectField}
          aria-label="Filter by order status"
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(e.target.value as OrderStatus | "")
          }
        >
          <option value="">All statuses</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>

      <Button
        variant="outline"
        className={styles.clearButton}
        onClick={onClear}
        aria-label="Clear search and status filters"
        disabled={!hasFilters}
      >
        Clear all filters
      </Button>
    </div>
  );
}
