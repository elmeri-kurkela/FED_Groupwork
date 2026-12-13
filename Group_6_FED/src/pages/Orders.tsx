import { useMemo, useState } from "react";
import { Button } from "@chakra-ui/react";
import { LuPlus } from "react-icons/lu";
import CreateOrderDialog, {
  type NewOrderValues,
} from "../components/orders/CreateOrderDialog";
import OrderDetailsDialog from "../components/orders/OrderDetailsDialog";
import OrdersFilter from "../components/orders/OrdersFilter";
import OrdersTable from "../components/orders/OrdersTable";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  mockComics,
  mockCustomers,
  mockOrders,
  type ComicBook,
  type Order,
  type OrderStatus,
} from "../types";
import {
  calculateOrderTotal,
  canChangeStatus,
  deductStock,
  restoreStock,
} from "../utils/orderUtils";
import styles from "./Orders.module.css";

const Orders = () => {
  // Saved in localStorage so orders survive a page reload
  const [orders, setOrders] = useLocalStorage<Order[]>(
    "group6-orders",
    mockOrders,
  );
  // Our own copy of the comics so we can track stock when orders change.
  // TODO: switch to the shared app state once it exists.
  const [comics, setComics] = useLocalStorage<ComicBook[]>(
    "group6-order-comics",
    mockComics,
  );
  const customers = mockCustomers;

  // Store only the id, so the dialog always shows the latest order data
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const selectedOrder = orders.find((o) => o.id === selectedOrderId) ?? null;
  const [isCreateOpen, setIsCreateOpen] = useState(false);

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

  const handleStatusChange = (order: Order, newStatus: OrderStatus) => {
    if (!canChangeStatus(order.status, newStatus)) return;

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: newStatus } : o)),
    );

    // A cancelled order puts its comics back into inventory
    if (newStatus === "Cancelled") {
      setComics((prev) => restoreStock(prev, order.items));
    }
  };

  const handleCreateOrder = (values: NewOrderValues) => {
    const newOrder: Order = {
      id: `o-${Date.now()}`,
      customerId: values.customerId,
      items: values.items,
      status: "New",
      date: new Date().toISOString().slice(0, 10),
      totalPrice: calculateOrderTotal(values.items),
    };

    setOrders((prev) => [newOrder, ...prev]);
    // Ordered comics are taken out of inventory right away
    setComics((prev) => deductStock(prev, values.items));
    setIsCreateOpen(false);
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

        <Button
          className={styles.addButton}
          onClick={() => setIsCreateOpen(true)}
          aria-label="Create new order"
        >
          <LuPlus aria-hidden="true" />
          New Order
        </Button>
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
        onSelect={(order) => setSelectedOrderId(order.id)}
        onResetFilters={clearFilters}
      />

      <OrderDetailsDialog
        order={selectedOrder}
        customer={customers.find((c) => c.id === selectedOrder?.customerId)}
        comics={comics}
        open={selectedOrder !== null}
        onClose={() => setSelectedOrderId(null)}
        onStatusChange={handleStatusChange}
      />

      <CreateOrderDialog
        open={isCreateOpen}
        customers={customers}
        comics={comics}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateOrder}
      />
    </div>
  );
};

export default Orders;
