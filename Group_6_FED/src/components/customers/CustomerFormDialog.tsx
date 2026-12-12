import { useState, type FormEvent } from "react";
import {
  Button,
  CloseButton,
  Dialog,
  Field,
  Input,
  NativeSelect,
  Portal,
} from "@chakra-ui/react";
import {
  MEMBERSHIP_STATUSES,
  type Customer,
  type MembershipStatus,
} from "../../types";
import styles from "./CustomerFormDialog.module.css";

export interface CustomerFormValues {
  name: string;
  email: string;
  phone: string;
  membershipStatus: MembershipStatus;
}

export type CustomerDialogMode = "add" | "edit" | "delete";

interface CustomerFormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

interface CustomerFormDialogProps {
  open: boolean;
  mode: CustomerDialogMode;
  customer: Customer | null;
  onClose: () => void;
  onSave: (values: CustomerFormValues) => void;
  onConfirmDelete: (customer: Customer) => void;
}

const EMPTY_FORM_VALUES: CustomerFormValues = {
  name: "",
  email: "",
  phone: "",
  membershipStatus: "Active",
};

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

interface CustomerFormBodyProps {
  mode: "add" | "edit";
  initialValues: CustomerFormValues;
  onClose: () => void;
  onSave: (values: CustomerFormValues) => void;
}

function CustomerFormBody({
  mode,
  initialValues,
  onClose,
  onSave,
}: CustomerFormBodyProps) {
  const [values, setValues] = useState<CustomerFormValues>(initialValues);
  const [errors, setErrors] = useState<CustomerFormErrors>({});

  const handleFieldChange = <K extends keyof CustomerFormValues>(
    field: K,
    value: CustomerFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === "name" || field === "email" || field === "phone") {
      const errorField: keyof CustomerFormErrors = field;
      setErrors((prev) => {
        if (!prev[errorField]) return prev;
        const next = { ...prev };
        delete next[errorField];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateCustomerForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      membershipStatus: values.membershipStatus,
    });
  };

  const hasValidationErrors = Object.keys(errors).length > 0;
  const isEditing = mode === "edit";

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Dialog.Header>
        <Dialog.Title className={styles.title}>
          {isEditing ? "Edit Customer" : "Add Customer"}
        </Dialog.Title>
      </Dialog.Header>
      <Dialog.Body>
        <div className={styles.formFields}>
          {hasValidationErrors && (
            <div
              role="alert"
              aria-live="polite"
              className={styles.errorBanner}
            >
              Please fix the highlighted fields before saving.
            </div>
          )}

          <Field.Root invalid={Boolean(errors.name)} required>
            <Field.Label className={styles.fieldLabel}>Name</Field.Label>
            <Input
              className={styles.input}
              placeholder="e.g. Aino Virtanen"
              aria-label="Customer name"
              aria-invalid={Boolean(errors.name)}
              aria-required="true"
              value={values.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
            />
            {errors.name && (
              <Field.ErrorText className={styles.errorText}>
                {errors.name}
              </Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root invalid={Boolean(errors.email)} required>
            <Field.Label className={styles.fieldLabel}>Email</Field.Label>
            <Input
              type="email"
              className={styles.input}
              placeholder="e.g. aino.virtanen@example.com"
              aria-label="Customer email"
              aria-invalid={Boolean(errors.email)}
              aria-required="true"
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
            />
            {errors.email && (
              <Field.ErrorText className={styles.errorText}>
                {errors.email}
              </Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root invalid={Boolean(errors.phone)} required>
            <Field.Label className={styles.fieldLabel}>Phone</Field.Label>
            <Input
              type="tel"
              className={styles.input}
              placeholder="e.g. +358 40 123 4567"
              aria-label="Customer phone"
              aria-invalid={Boolean(errors.phone)}
              aria-required="true"
              value={values.phone}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
            />
            {errors.phone && (
              <Field.ErrorText className={styles.errorText}>
                {errors.phone}
              </Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root>
            <Field.Label className={styles.fieldLabel}>
              Membership Status
            </Field.Label>
            <NativeSelect.Root className={styles.selectRoot}>
              <NativeSelect.Field
                className={styles.selectField}
                aria-label="Customer membership status"
                value={values.membershipStatus}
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
        </div>
      </Dialog.Body>
      <Dialog.Footer className={styles.footer}>
        <Button
          type="button"
          variant="outline"
          className={styles.cancelButton}
          onClick={onClose}
          aria-label="Cancel customer form"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className={styles.submitButton}
          aria-label={isEditing ? "Save customer changes" : "Save new customer"}
        >
          {isEditing ? "Save Changes" : "Add Customer"}
        </Button>
      </Dialog.Footer>
    </form>
  );
}

export default function CustomerFormDialog({
  open,
  mode,
  customer,
  onClose,
  onSave,
  onConfirmDelete,
}: CustomerFormDialogProps) {
  if (mode === "delete") {
    return (
      <Dialog.Root
        role="alertdialog"
        open={open}
        onOpenChange={(e) => {
          if (!e.open) onClose();
        }}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content className={styles.content}>
              <Dialog.Header>
                <Dialog.Title className={styles.title}>
                  Delete Customer
                </Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <p className={styles.deleteMessage}>
                  Are you sure you want to delete{" "}
                  <span className={styles.deleteHighlight}>
                    {customer?.name}
                  </span>
                  ? This action cannot be undone.
                </p>
              </Dialog.Body>
              <Dialog.Footer className={styles.footer}>
                <Button
                  type="button"
                  variant="outline"
                  className={styles.cancelButton}
                  onClick={onClose}
                  aria-label="Cancel delete customer"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  className={styles.dangerButton}
                  onClick={() => customer && onConfirmDelete(customer)}
                  aria-label={
                    customer
                      ? `Confirm delete ${customer.name}`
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
    );
  }

  const initialValues: CustomerFormValues =
    mode === "edit" && customer
      ? {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          membershipStatus: customer.membershipStatus,
        }
      : EMPTY_FORM_VALUES;

  const formKey = `${open ? "open" : "closed"}-${mode}-${customer?.id ?? "new"}`;

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => {
        if (!e.open) onClose();
      }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content className={styles.content}>
            {open && (
              <CustomerFormBody
                key={formKey}
                mode={mode}
                initialValues={initialValues}
                onClose={onClose}
                onSave={onSave}
              />
            )}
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
  );
}
