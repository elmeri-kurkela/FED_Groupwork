import { useMemo, useState, type FormEvent } from "react";
import {
  Badge,
  Box,
  Button,
  CloseButton,
  Dialog,
  Field,
  Flex,
  Heading,
  HStack,
  Input,
  NativeSelect,
  Portal,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react";
import { LuEye, LuPencil, LuPlus, LuSearch, LuTrash2 } from "react-icons/lu";
import {
  mockComics,
  mockCustomers,
  mockOrders,
  type Customer,
  type MembershipStatus,
  type Order,
  type OrderStatus,
} from "../../types";

const MEMBERSHIP_STATUSES: readonly MembershipStatus[] = [
  "Active",
  "Expired",
  "None",
];

interface CustomerFormValues {
  name: string;
  email: string;
  phone: string;
  membershipStatus: MembershipStatus;
}

interface CustomerFormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const EMPTY_FORM_VALUES: CustomerFormValues = {
  name: "",
  email: "",
  phone: "",
  membershipStatus: "Active",
};

function getMembershipColorPalette(status: MembershipStatus): string {
  switch (status) {
    case "Active":
      return "green";
    case "Expired":
      return "orange";
    case "None":
      return "gray";
  }
}

function getOrderStatusColorPalette(status: OrderStatus): string {
  switch (status) {
    case "Completed":
      return "green";
    case "Processing":
      return "blue";
    case "New":
      return "purple";
    case "Cancelled":
      return "red";
  }
}

function validateCustomerForm(values: CustomerFormValues): CustomerFormErrors {
  const errors: CustomerFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();

  if (!trimmedName) {
    errors.name = "Name is required.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!trimmedEmail) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!trimmedPhone) {
    errors.phone = "Phone number is required.";
  } else {
    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (!/^[+\d\s()-]{7,20}$/.test(trimmedPhone) || digitsOnly.length < 7) {
      errors.phone = "Please enter a valid phone number (at least 7 digits).";
    }
  }

  return errors;
}

function getComicTitle(comicId: string): string {
  const comic = mockComics.find((item) => item.id === comicId);
  return comic ? comic.title : comicId;
}

export const CustomerListPage = () => {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<MembershipStatus | "">("");

  const [detailsCustomer, setDetailsCustomer] = useState<Customer | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Customer | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formValues, setFormValues] =
    useState<CustomerFormValues>(EMPTY_FORM_VALUES);
  const [formErrors, setFormErrors] = useState<CustomerFormErrors>({});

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

  const customerOrders = useMemo<Order[]>(() => {
    if (!detailsCustomer) return [];
    return mockOrders.filter((order) => order.customerId === detailsCustomer.id);
  }, [detailsCustomer]);

  const openAddModal = () => {
    setEditingCustomer(null);
    setFormValues(EMPTY_FORM_VALUES);
    setFormErrors({});
    setFormOpen(true);
  };

  const openEditModal = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormValues({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      membershipStatus: customer.membershipStatus,
    });
    setFormErrors({});
    setFormOpen(true);
  };

  const closeFormModal = () => {
    setFormOpen(false);
    setEditingCustomer(null);
    setFormErrors({});
  };

  const handleFieldChange = <K extends keyof CustomerFormValues>(
    field: K,
    value: CustomerFormValues[K],
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field === "name" || field === "email" || field === "phone") {
      const errorField: keyof CustomerFormErrors = field;
      setFormErrors((prev) => {
        if (!prev[errorField]) return prev;
        const next = { ...prev };
        delete next[errorField];
        return next;
      });
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateCustomerForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return;
    }

    const sanitizedValues = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      membershipStatus: formValues.membershipStatus,
    };

    if (editingCustomer) {
      const updatedCustomer: Customer = {
        ...editingCustomer,
        ...sanitizedValues,
      };
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingCustomer.id ? updatedCustomer : c)),
      );
      if (detailsCustomer?.id === editingCustomer.id) {
        setDetailsCustomer(updatedCustomer);
      }
    } else {
      const newCustomer: Customer = {
        id: `cu-${Date.now()}`,
        ...sanitizedValues,
        joinedDate: new Date().toISOString().slice(0, 10),
      };
      setCustomers((prev) => [newCustomer, ...prev]);
    }

    closeFormModal();
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setCustomers((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    if (detailsCustomer?.id === deleteTarget.id) {
      setDetailsCustomer(null);
    }
    setDeleteTarget(null);
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
  };

  const hasValidationErrors = Object.keys(formErrors).length > 0;

  return (
    <Box
      maxW="1120px"
      w="100%"
      mx="auto"
      px={{ base: 5, md: 7 }}
      py={{ base: 10, md: 14 }}
    >
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        align={{ base: "flex-start", sm: "center" }}
        gap={4}
        mb={8}
      >
        <Box>
          <Text
            fontSize="xs"
            fontWeight="bold"
            textTransform="uppercase"
            letterSpacing="0.12em"
            color="var(--accent)"
            mb={2}
          >
            Directory
          </Text>
          <Heading
            as="h1"
            size={{ base: "2xl", md: "3xl" }}
            color="var(--text-h)"
            letterSpacing="-0.04em"
          >
            Customers
          </Heading>
          <Text color="var(--text)" mt={1}>
            Manage comic store members, contact details, and order history.
          </Text>
        </Box>

        <Button
          colorPalette="purple"
          onClick={openAddModal}
          aria-label="Add Customer"
        >
          <LuPlus />
          Add Customer
        </Button>
      </Flex>

      <Flex
        direction={{ base: "column", md: "row" }}
        gap={3}
        mb={5}
        align={{ base: "stretch", md: "center" }}
      >
        <Box position="relative" flex="2">
          <Box
            position="absolute"
            left={3}
            top="50%"
            transform="translateY(-50%)"
            color="gray.400"
            pointerEvents="none"
            zIndex={1}
          >
            <LuSearch />
          </Box>
          <Input
            pl={9}
            bg="white"
            placeholder="Search by name or email"
            aria-label="Search customers by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <Box flex="1" maxW={{ md: "260px" }}>
          <NativeSelect.Root>
            <NativeSelect.Field
              bg="white"
              aria-label="Filter by membership status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as MembershipStatus | "")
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
        </Box>

        <Button
          variant="outline"
          bg="white"
          onClick={clearFilters}
          aria-label="Clear search and membership filters"
          disabled={search === "" && statusFilter === ""}
        >
          Clear filters
        </Button>
      </Flex>

      <Text fontSize="sm" color="var(--text)" mb={3}>
        Showing {filteredCustomers.length} of {customers.length} customers
      </Text>

      <Box
        bg="var(--bg)"
        borderWidth="1px"
        borderColor="var(--border)"
        borderRadius="xl"
        boxShadow="var(--shadow)"
        overflowX="auto"
      >
        {filteredCustomers.length === 0 ? (
          <Box p={8} textAlign="center">
            <Text color="var(--text)" mb={3}>
              No customers match your current search or membership filter.
            </Text>
            {(search !== "" || statusFilter !== "") && (
              <Button
                size="sm"
                variant="outline"
                onClick={clearFilters}
                aria-label="Reset customer filters"
              >
                Reset filters
              </Button>
            )}
          </Box>
        ) : (
          <Table.Root size="sm" interactive>
            <Table.Header>
              <Table.Row bg="gray.50">
                <Table.ColumnHeader py={3} px={4}>
                  Name
                </Table.ColumnHeader>
                <Table.ColumnHeader py={3} px={4}>
                  Email
                </Table.ColumnHeader>
                <Table.ColumnHeader py={3} px={4}>
                  Phone
                </Table.ColumnHeader>
                <Table.ColumnHeader py={3} px={4}>
                  Membership
                </Table.ColumnHeader>
                <Table.ColumnHeader py={3} px={4} textAlign="right">
                  Actions
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredCustomers.map((customer) => (
                <Table.Row key={customer.id}>
                  <Table.Cell py={3} px={4} fontWeight="medium" color="var(--text-h)">
                    {customer.name}
                  </Table.Cell>
                  <Table.Cell py={3} px={4} color="var(--text)">
                    {customer.email}
                  </Table.Cell>
                  <Table.Cell py={3} px={4} color="var(--text)">
                    {customer.phone}
                  </Table.Cell>
                  <Table.Cell py={3} px={4}>
                    <Badge
                      colorPalette={getMembershipColorPalette(
                        customer.membershipStatus,
                      )}
                      variant="subtle"
                    >
                      {customer.membershipStatus}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell py={3} px={4}>
                    <HStack justify="flex-end" gap={2}>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => setDetailsCustomer(customer)}
                        aria-label={`View details for ${customer.name}`}
                      >
                        <LuEye />
                        Details
                      </Button>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => openEditModal(customer)}
                        aria-label={`Edit ${customer.name}`}
                      >
                        <LuPencil />
                        Edit
                      </Button>
                      <Button
                        size="xs"
                        variant="outline"
                        colorPalette="red"
                        onClick={() => setDeleteTarget(customer)}
                        aria-label={`Delete ${customer.name}`}
                      >
                        <LuTrash2 />
                        Delete
                      </Button>
                    </HStack>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        )}
      </Box>

      {/* Customer Details & Order History Dialog */}
      <Dialog.Root
        open={detailsCustomer !== null}
        onOpenChange={(e) => {
          if (!e.open) setDetailsCustomer(null);
        }}
        size="lg"
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content borderRadius="2xl" p={2}>
              <Dialog.Header>
                <Dialog.Title color="var(--text-h)">
                  {detailsCustomer?.name}
                </Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                {detailsCustomer && (
                  <Stack gap={6}>
                    <Box
                      display="grid"
                      gridTemplateColumns={{ base: "1fr", sm: "max-content 1fr" }}
                      gap={3}
                      columnGap={6}
                    >
                      <Text
                        fontSize="xs"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="0.08em"
                        color="var(--text)"
                      >
                        Customer ID
                      </Text>
                      <Text color="var(--text-h)">{detailsCustomer.id}</Text>

                      <Text
                        fontSize="xs"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="0.08em"
                        color="var(--text)"
                      >
                        Email
                      </Text>
                      <Text color="var(--text-h)">{detailsCustomer.email}</Text>

                      <Text
                        fontSize="xs"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="0.08em"
                        color="var(--text)"
                      >
                        Phone
                      </Text>
                      <Text color="var(--text-h)">{detailsCustomer.phone}</Text>

                      <Text
                        fontSize="xs"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="0.08em"
                        color="var(--text)"
                      >
                        Membership Status
                      </Text>
                      <Box>
                        <Badge
                          colorPalette={getMembershipColorPalette(
                            detailsCustomer.membershipStatus,
                          )}
                          variant="subtle"
                        >
                          {detailsCustomer.membershipStatus}
                        </Badge>
                      </Box>

                      <Text
                        fontSize="xs"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="0.08em"
                        color="var(--text)"
                      >
                        Joined Date
                      </Text>
                      <Text color="var(--text-h)">
                        {detailsCustomer.joinedDate}
                      </Text>
                    </Box>

                    <Box pt={4} borderTopWidth="1px" borderColor="var(--border)">
                      <Heading as="h3" size="sm" mb={3} color="var(--text-h)">
                        Order History ({customerOrders.length})
                      </Heading>
                      {customerOrders.length === 0 ? (
                        <Text fontSize="sm" color="var(--text)">
                          No order history found for this customer.
                        </Text>
                      ) : (
                        <Stack gap={3}>
                          {customerOrders.map((order) => (
                            <Box
                              key={order.id}
                              p={3}
                              borderWidth="1px"
                              borderColor="var(--border)"
                              borderRadius="lg"
                              bg="gray.50"
                            >
                              <Flex
                                justify="space-between"
                                align="center"
                                wrap="wrap"
                                gap={2}
                                mb={2}
                              >
                                <HStack gap={2}>
                                  <Text
                                    fontWeight="semibold"
                                    fontSize="sm"
                                    color="var(--text-h)"
                                  >
                                    Order #{order.id}
                                  </Text>
                                  <Text fontSize="xs" color="var(--text)">
                                    {order.date}
                                  </Text>
                                </HStack>
                                <HStack gap={2}>
                                  <Badge
                                    colorPalette={getOrderStatusColorPalette(
                                      order.status,
                                    )}
                                    variant="subtle"
                                  >
                                    {order.status}
                                  </Badge>
                                  <Text
                                    fontWeight="bold"
                                    fontSize="sm"
                                    color="var(--text-h)"
                                  >
                                    €{order.totalPrice.toFixed(2)}
                                  </Text>
                                </HStack>
                              </Flex>
                              <Stack gap={1}>
                                {order.items.map((item) => (
                                  <Flex
                                    key={`${order.id}-${item.comicId}`}
                                    justify="space-between"
                                    fontSize="xs"
                                    color="var(--text)"
                                  >
                                    <Text>
                                      {getComicTitle(item.comicId)} ×{" "}
                                      {item.quantity}
                                    </Text>
                                    <Text>
                                      €{(item.unitPrice * item.quantity).toFixed(2)}
                                    </Text>
                                  </Flex>
                                ))}
                              </Stack>
                            </Box>
                          ))}
                        </Stack>
                      )}
                    </Box>
                  </Stack>
                )}
              </Dialog.Body>
              <Dialog.Footer>
                <Button
                  variant="outline"
                  onClick={() => setDetailsCustomer(null)}
                  aria-label="Close customer details"
                >
                  Close
                </Button>
              </Dialog.Footer>
              <Dialog.CloseTrigger asChild>
                <CloseButton
                  size="sm"
                  aria-label="Close customer details dialog"
                />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>

      {/* Add / Edit Customer Form Dialog */}
      <Dialog.Root
        open={formOpen}
        onOpenChange={(e) => {
          if (!e.open) closeFormModal();
        }}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content borderRadius="2xl" p={2}>
              <form onSubmit={handleFormSubmit} noValidate>
                <Dialog.Header>
                  <Dialog.Title color="var(--text-h)">
                    {editingCustomer ? "Edit Customer" : "Add Customer"}
                  </Dialog.Title>
                </Dialog.Header>
                <Dialog.Body>
                  <Stack gap={4}>
                    {hasValidationErrors && (
                      <Box
                        role="alert"
                        p={3}
                        borderRadius="md"
                        bg="red.50"
                        borderWidth="1px"
                        borderColor="red.200"
                      >
                        <Text fontSize="sm" color="red.700" fontWeight="medium">
                          Please fix the highlighted fields before saving.
                        </Text>
                      </Box>
                    )}

                    <Field.Root invalid={Boolean(formErrors.name)} required>
                      <Field.Label>Name</Field.Label>
                      <Input
                        placeholder="e.g. Aino Virtanen"
                        aria-label="Customer name"
                        value={formValues.name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                      />
                      {formErrors.name && (
                        <Field.ErrorText>{formErrors.name}</Field.ErrorText>
                      )}
                    </Field.Root>

                    <Field.Root invalid={Boolean(formErrors.email)} required>
                      <Field.Label>Email</Field.Label>
                      <Input
                        type="email"
                        placeholder="e.g. aino.virtanen@example.com"
                        aria-label="Customer email"
                        value={formValues.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                      />
                      {formErrors.email && (
                        <Field.ErrorText>{formErrors.email}</Field.ErrorText>
                      )}
                    </Field.Root>

                    <Field.Root invalid={Boolean(formErrors.phone)} required>
                      <Field.Label>Phone</Field.Label>
                      <Input
                        type="tel"
                        placeholder="e.g. +358 40 123 4567"
                        aria-label="Customer phone"
                        value={formValues.phone}
                        onChange={(e) =>
                          handleFieldChange("phone", e.target.value)
                        }
                      />
                      {formErrors.phone && (
                        <Field.ErrorText>{formErrors.phone}</Field.ErrorText>
                      )}
                    </Field.Root>

                    <Field.Root>
                      <Field.Label>Membership Status</Field.Label>
                      <NativeSelect.Root>
                        <NativeSelect.Field
                          aria-label="Customer membership status"
                          value={formValues.membershipStatus}
                          onChange={(e) =>
                            handleFieldChange(
                              "membershipStatus",
                              e.target.value as MembershipStatus,
                            )
                          }
                        >
                          {MEMBERSHIP_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </NativeSelect.Field>
                        <NativeSelect.Indicator />
                      </NativeSelect.Root>
                    </Field.Root>
                  </Stack>
                </Dialog.Body>
                <Dialog.Footer>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closeFormModal}
                    aria-label="Cancel customer form"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    colorPalette="purple"
                    aria-label={
                      editingCustomer
                        ? "Save customer changes"
                        : "Save new customer"
                    }
                  >
                    {editingCustomer ? "Save Changes" : "Add Customer"}
                  </Button>
                </Dialog.Footer>
              </form>
              <Dialog.CloseTrigger asChild>
                <CloseButton
                  size="sm"
                  aria-label="Close customer form dialog"
                />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>

      {/* Delete Confirmation Dialog */}
      <Dialog.Root
        role="alertdialog"
        open={deleteTarget !== null}
        onOpenChange={(e) => {
          if (!e.open) setDeleteTarget(null);
        }}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content borderRadius="2xl" p={2}>
              <Dialog.Header>
                <Dialog.Title color="var(--text-h)">
                  Delete Customer
                </Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <Text color="var(--text)">
                  Are you sure you want to delete{" "}
                  <Text as="span" fontWeight="semibold" color="var(--text-h)">
                    {deleteTarget?.name}
                  </Text>
                  ? This action cannot be undone.
                </Text>
              </Dialog.Body>
              <Dialog.Footer>
                <Button
                  variant="outline"
                  onClick={() => setDeleteTarget(null)}
                  aria-label="Cancel delete customer"
                >
                  Cancel
                </Button>
                <Button
                  colorPalette="red"
                  onClick={handleConfirmDelete}
                  aria-label={
                    deleteTarget
                      ? `Confirm delete ${deleteTarget.name}`
                      : "Confirm delete customer"
                  }
                >
                  Delete
                </Button>
              </Dialog.Footer>
              <Dialog.CloseTrigger asChild>
                <CloseButton
                  size="sm"
                  aria-label="Close delete confirmation dialog"
                />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Box>
  );
};

export default CustomerListPage;
