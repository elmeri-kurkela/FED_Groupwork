import { Button, Input, NativeSelect } from "@chakra-ui/react";
import { LuSearch } from "react-icons/lu";
import { MEMBERSHIP_STATUSES, type MembershipStatus } from "../../types";
import styles from "./CustomerSearchFilter.module.css";

interface CustomerSearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: MembershipStatus | "";
  onStatusFilterChange: (value: MembershipStatus | "") => void;
  onClear: () => void;
}

export default function CustomerSearchFilter({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onClear,
}: CustomerSearchFilterProps) {
  const hasFilters = search !== "" || statusFilter !== "";

  return (
    <div className={styles.filters}>
      <div className={styles.searchWrapper}>
        <LuSearch className={styles.searchIcon} aria-hidden="true" />
        <Input
          className={styles.searchInput}
          placeholder="Search by name or email"
          aria-label="Search customers by name or email"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <NativeSelect.Root className={styles.selectRoot}>
        <NativeSelect.Field
          className={styles.selectField}
          aria-label="Filter by membership status"
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(e.target.value as MembershipStatus | "")
          }
        >
          <option value="">All membership statuses</option>
          {MEMBERSHIP_STATUSES.map((status) => (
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
        aria-label="Clear search and membership filters"
        disabled={!hasFilters}
      >
        Clear all filters
      </Button>
    </div>
  );
}
