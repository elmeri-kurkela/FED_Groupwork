import { useMemo, useState } from "react";
import OrdersFilter from "../components/orders/OrdersFilter";
import OrdersTable from "../components/orders/OrdersTable";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  mockCustomers,
  mockOrders,
  type Order,
  type OrderStatus,
} from "../types";
import styles from "./Orders.module.css";

const Orders = () => {
  // Saved in localStorage so orders survive a page reload
  const [orders] = useLocalStorage<Order[]>("group6-orders", mockOrders);
  const customers = mockCustomers;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "">("");

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      const customerName =
        customers.find((c) => c.id === order.customerId)?.name ?? "";
      const matchesSearch =
        query === "" ||
        order.id.toLowerCase().includes(query) ||
        customerName.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, customers, search, statusFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
  };

  const hasActiveFilters = search !== "" || statusFilter !== "";

  return (
    <div className={styles.orders}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Sales</p>
          <h1 className={styles.title}>Orders</h1>
          <p className={styles.description}>
            Track customer orders, update their status, and create new ones.
          </p>
        </div>
      </header>

      <OrdersFilter
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onClear={clearFilters}
      />

      <p className={styles.summary}>
        Showing {filteredOrders.length} of {orders.length} orders
      </p>

      <OrdersTable
        orders={filteredOrders}
        customers={customers}
        hasActiveFilters={hasActiveFilters}
        onSelect={() => {}}
        onResetFilters={clearFilters}
      />
    </div>
  );
};

export default Orders;
