import { useMemo, useState } from "react";
import { Button } from "@chakra-ui/react";
import { LuPlus } from "react-icons/lu";
import CustomerDetailsDialog from "../components/customers/CustomerDetailsDialog";
import CustomerFormDialog, {
  type CustomerDialogMode,
  type CustomerFormValues,
} from "../components/customers/CustomerFormDialog";
import CustomerSearchFilter from "../components/customers/CustomerSearchFilter";
import CustomersTable from "../components/customers/CustomersTable";
import DataLoading from "../components/ui/DataLoading";
import type { Customer, MembershipStatus, Order } from "../types";
import { useAppContext } from "../context/useAppContext";
import styles from "./Customers.module.css";

interface DialogState {
  open: boolean;
  mode: CustomerDialogMode;
  customer: Customer | null;
}

const CLOSED_DIALOG_STATE: DialogState = {
  open: false,
  mode: "add",
  customer: null,
};

const Customers = () => {
  const { comics, customers, isLoading, orders, setCustomers } =
    useAppContext();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<MembershipStatus | "">("");

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [dialogState, setDialogState] =
    useState<DialogState>(CLOSED_DIALOG_STATE);

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return customers.filter((customer) => {
      const matchesSearch =
        query === "" ||
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "" || customer.membershipStatus === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const selectedCustomerOrders = useMemo<Order[]>(() => {
    if (!selectedCustomer) return [];
    return orders.filter(
      (order) => order.customerId === selectedCustomer.id,
    );
  }, [orders, selectedCustomer]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
  };

  const openAddDialog = () => {
    setDialogState({ open: true, mode: "add", customer: null });
  };

  const openEditDialog = (customer: Customer) => {
    setDialogState({ open: true, mode: "edit", customer });
  };

  const openDeleteDialog = (customer: Customer) => {
    setDialogState({ open: true, mode: "delete", customer });
  };

  const closeFormDialog = () => {
    setDialogState(CLOSED_DIALOG_STATE);
  };

  const handleSaveCustomer = (values: CustomerFormValues) => {
    if (dialogState.mode === "edit" && dialogState.customer) {
      const updatedCustomer: Customer = {
        ...dialogState.customer,
        ...values,
      };
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === dialogState.customer?.id ? updatedCustomer : c,
        ),
      );
      if (selectedCustomer?.id === dialogState.customer.id) {
        setSelectedCustomer(updatedCustomer);
      }
    } else {
      const newCustomer: Customer = {
        id: `cu-${Date.now()}`,
        ...values,
        joinedDate: new Date().toISOString().slice(0, 10),
      };
      setCustomers((prev) => [newCustomer, ...prev]);
    }

    closeFormDialog();
  };

  const handleConfirmDelete = (customer: Customer) => {
    setCustomers((prev) => prev.filter((c) => c.id !== customer.id));
    if (selectedCustomer?.id === customer.id) {
      setSelectedCustomer(null);
    }
    closeFormDialog();
  };

  const hasActiveFilters = search !== "" || statusFilter !== "";

  return (
    <div className={styles.customers}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Directory</p>
          <h1 className={styles.title}>Customers</h1>
          <p className={styles.description}>
            Manage comic store members, contact details, and order history.
          </p>
        </div>

        <Button
          className={styles.addButton}
          disabled={isLoading}
          onClick={openAddDialog}
          aria-label="Add Customer"
        >
          <LuPlus aria-hidden="true" />
          Add Customer
        </Button>
      </header>

      {isLoading ? (
        <DataLoading />
      ) : (
        <>
      <CustomerSearchFilter
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onClear={clearFilters}
      />

      <p className={styles.summary}>
        Showing {filteredCustomers.length} of {customers.length} customers
      </p>

      <CustomersTable
        customers={filteredCustomers}
        hasActiveFilters={hasActiveFilters}
        onSelect={setSelectedCustomer}
        onEdit={openEditDialog}
        onDelete={openDeleteDialog}
        onResetFilters={clearFilters}
      />

      <CustomerDetailsDialog
        customer={selectedCustomer}
        orders={selectedCustomerOrders}
        comics={comics}
        open={selectedCustomer !== null}
        onClose={() => setSelectedCustomer(null)}
      />

      <CustomerFormDialog
        open={dialogState.open}
        mode={dialogState.mode}
        customer={dialogState.customer}
        onClose={closeFormDialog}
        onSave={handleSaveCustomer}
        onConfirmDelete={handleConfirmDelete}
      />
        </>
      )}
    </div>
  );
};

export default Customers;
