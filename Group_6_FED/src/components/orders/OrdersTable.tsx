import { Button, Table } from "@chakra-ui/react";
import { LuEye } from "react-icons/lu";
import type { Customer, Order } from "../../types";
import { countOrderItems, formatPrice } from "../../utils/orderUtils";
import OrderStatusBadge from "./OrderStatusBadge";
import styles from "./OrdersTable.module.css";

interface OrdersTableProps {
  orders: Order[];
  customers: Customer[];
  hasActiveFilters: boolean;
  onSelect: (order: Order) => void;
  onResetFilters: () => void;
}

export default function OrdersTable({
  orders,
  customers,
  hasActiveFilters,
  onSelect,
  onResetFilters,
}: OrdersTableProps) {
  const getCustomerName = (customerId: string) =>
    customers.find((c) => c.id === customerId)?.name ?? "Unknown customer";

  if (orders.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyText}>
          {hasActiveFilters
            ? "No orders match your current search or status filter."
            : "No orders found."}
        </p>
        {hasActiveFilters && (
          <Button
            size="sm"
            variant="outline"
            className={styles.resetButton}
            onClick={onResetFilters}
            aria-label="Reset order filters"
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
              Order
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Customer
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Date
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Items
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Total
            </Table.ColumnHeader>
            <Table.ColumnHeader className={styles.headerCell}>
              Status
            </Table.ColumnHeader>
            <Table.ColumnHeader
              className={`${styles.headerCell} ${styles.actionsHeader}`}
            >
              Actions
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {orders.map((order) => (
            <Table.Row
              key={order.id}
              className={styles.row}
              onClick={() => onSelect(order)}
            >
              <Table.Cell className={`${styles.cell} ${styles.idCell}`}>
                #{order.id}
              </Table.Cell>
              <Table.Cell className={styles.cell}>
                {getCustomerName(order.customerId)}
              </Table.Cell>
              <Table.Cell className={styles.cell}>{order.date}</Table.Cell>
              <Table.Cell className={styles.cell}>
                {countOrderItems(order.items)}
              </Table.Cell>
              <Table.Cell className={`${styles.cell} ${styles.totalCell}`}>
                {formatPrice(order.totalPrice)}
              </Table.Cell>
              <Table.Cell className={styles.cell}>
                <OrderStatusBadge status={order.status} />
              </Table.Cell>
              <Table.Cell className={`${styles.cell} ${styles.actionsCell}`}>
                <Button
                  size="xs"
                  variant="outline"
                  className={styles.actionButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(order);
                  }}
                  aria-label={`View details for order ${order.id}`}
                >
                  <LuEye aria-hidden="true" />
                  Details
                </Button>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
}
