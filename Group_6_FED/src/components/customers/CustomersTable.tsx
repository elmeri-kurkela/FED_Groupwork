import { Button, Table } from "@chakra-ui/react";
import { LuEye, LuPencil, LuTrash2 } from "react-icons/lu";
import type { Customer, MembershipStatus } from "../../types";
import styles from "./CustomersTable.module.css";

interface CustomersTableProps {
  customers: Customer[];
  hasActiveFilters: boolean;
  onSelect: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
  onResetFilters: () => void;
}

const MEMBERSHIP_BADGE_CLASS: Record<MembershipStatus, string> = {
  Active: styles.badgeActive,
  Expired: styles.badgeExpired,
  None: styles.badgeNone,
};

export default function CustomersTable({
  customers,
  hasActiveFilters,
  onSelect,
  onEdit,
  onDelete,
  onResetFilters,
}: CustomersTableProps) {
  if (customers.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyText}>
          {hasActiveFilters
            ? "No customers match your current search or membership filter."
            : "No customers found."}
        </p>
        {hasActiveFilters && (
          <Button
            size="sm"
            variant="outline"
            className={styles.resetButton}
            onClick={onResetFilters}
            aria-label="Reset customer filters"
          >
            Reset filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <Table.Root size="sm" className={styles.table}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader className={styles.headerCell}>
              Name
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Email
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Phone
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Membership
            </Table.ColumnHeader>
            <Table.ColumnHeader
              className={`${styles.headerCell} ${styles.actionsHeader}`}
            >
              Actions
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {customers.map((customer) => (
            <Table.Row
              key={customer.id}
              className={styles.row}
              onClick={() => onSelect(customer)}
            >
              <Table.Cell className={`${styles.cell} ${styles.nameCell}`}>
                {customer.name}
              </Table.Cell>
              <Table.Cell className={styles.cell}>{customer.email}</Table.Cell>
              <Table.Cell className={styles.cell}>{customer.phone}</Table.Cell>
              <Table.Cell className={styles.cell}>
                <span
                  className={`${styles.badge} ${MEMBERSHIP_BADGE_CLASS[customer.membershipStatus]}`}
                >
                  {customer.membershipStatus}
                </span>
              </Table.Cell>
              <Table.Cell className={`${styles.cell} ${styles.actionsCell}`}>
                <div className={styles.actions}>
                  <Button
                    size="xs"
                    variant="outline"
                    className={styles.actionButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(customer);
                    }}
                    aria-label={`View details for ${customer.name}`}
                  >
                    <LuEye aria-hidden="true" />
                    Details
                  </Button>
                  <Button
                    size="xs"
                    variant="outline"
                    className={styles.actionButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(customer);
                    }}
                    aria-label={`Edit ${customer.name}`}
                  >
                    <LuPencil aria-hidden="true" />
                    Edit
                  </Button>
                  <Button
                    size="xs"
                    variant="outline"
                    className={`${styles.actionButton} ${styles.deleteButton}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(customer);
                    }}
                    aria-label={`Delete ${customer.name}`}
                  >
                    <LuTrash2 aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
}
