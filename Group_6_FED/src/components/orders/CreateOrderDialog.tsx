import { useMemo, useState, type FormEvent } from "react";
import {
  Button,
  CloseButton,
  Dialog,
  Field,
  Input,
  NativeSelect,
  Portal,
} from "@chakra-ui/react";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import { useOrderCalculator } from "../../hooks/useOrderCalculator";
import type { ComicBook, Customer, OrderItem } from "../../types";
import { formatPrice, validateStock } from "../../utils/orderUtils";
import styles from "./CreateOrderDialog.module.css";

export interface NewOrderValues {
  customerId: string;
  items: OrderItem[];
}

interface CreateOrderDialogProps {
  open: boolean;
  customers: Customer[];
  comics: ComicBook[];
  onClose: () => void;
  onCreate: (values: NewOrderValues) => void;
}

// One row in the form: which comic and how many
interface OrderLine {
  comicId: string;
  quantity: number;
}

interface OrderFormErrors {
  customer?: string;
  items?: string[];
}

const EMPTY_LINE: OrderLine = { comicId: "", quantity: 1 };

interface CreateOrderFormProps {
  customers: Customer[];
  comics: ComicBook[];
  onClose: () => void;
  onCreate: (values: NewOrderValues) => void;
}

function CreateOrderForm({
  customers,
  comics,
  onClose,
  onCreate,
}: CreateOrderFormProps) {
  const [customerId, setCustomerId] = useState("");
  const [lines, setLines] = useState<OrderLine[]>([EMPTY_LINE]);
  const [errors, setErrors] = useState<OrderFormErrors>({});

  // Turn the form rows into order items, using each comic's current price
  const items = useMemo<OrderItem[]>(
    () =>
      lines
        .filter((line) => line.comicId !== "")
        .map((line) => ({
          comicId: line.comicId,
          quantity: line.quantity,
          unitPrice: comics.find((c) => c.id === line.comicId)?.price ?? 0,
        })),
    [lines, comics],
  );

  const { total, itemCount } = useOrderCalculator(items);

  const updateLine = (index: number, changes: Partial<OrderLine>) => {
    setLines((prev) =>
      prev.map((line, i) => (i === index ? { ...line, ...changes } : line)),
    );
    setErrors((prev) => ({ ...prev, items: undefined }));
  };

  const addLine = () => {
    setLines((prev) => [...prev, EMPTY_LINE]);
  };

  const removeLine = (index: number) => {
    setLines((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newErrors: OrderFormErrors = {};

    if (!customerId) {
      newErrors.customer = "Please select a customer.";
    }

    if (items.length === 0) {
      newErrors.items = ["Add at least one comic book to the order."];
    } else if (items.length < lines.length) {
      newErrors.items = ["Select a comic for every row, or remove empty rows."];
    } else {
      const stockErrors = validateStock(items, comics);
      if (stockErrors.length > 0) newErrors.items = stockErrors;
    }

    if (newErrors.customer || newErrors.items) {
      setErrors(newErrors);
      return;
    }

    onCreate({ customerId, items });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Dialog.Header>
        <Dialog.Title className={styles.title}>New Order</Dialog.Title>
      </Dialog.Header>
      <Dialog.Body>
        <div className={styles.formFields}>
          <Field.Root invalid={Boolean(errors.customer)} required>
            <Field.Label htmlFor="order-customer" className={styles.fieldLabel}>
              Customer
            </Field.Label>
            <NativeSelect.Root className={styles.selectRoot}>
              <NativeSelect.Field
                id="order-customer"
                className={styles.selectField}
                aria-label="Select customer"
                aria-invalid={Boolean(errors.customer)}
                aria-required="true"
                aria-describedby={
                  errors.customer ? "customer-error" : undefined
                }
                value={customerId}
                onChange={(e) => {
                  setCustomerId(e.target.value);
                  setErrors((prev) => ({ ...prev, customer: undefined }));
                }}
              >
                <option value="">Select a customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} ({customer.email})
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
            {errors.customer && (
              <Field.ErrorText id="customer-error" className={styles.errorText}>
                {errors.customer}
              </Field.ErrorText>
            )}
          </Field.Root>

          <fieldset
            className={styles.itemsFieldset}
            aria-describedby={errors.items ? "items-error" : undefined}
          >
            <legend className={styles.fieldLabel}>Comic Books</legend>

            {lines.map((line, index) => {
              // Comics already picked in other rows can't be picked again
              const usedIds = lines
                .filter((_, i) => i !== index)
                .map((l) => l.comicId);
              const selectedComic = comics.find((c) => c.id === line.comicId);

              return (
                <div key={index} className={styles.lineRow}>
                  <NativeSelect.Root className={styles.selectRoot}>
                    <NativeSelect.Field
                      className={styles.selectField}
                      aria-label={`Comic for row ${index + 1}`}
                      value={line.comicId}
                      onChange={(e) =>
                        updateLine(index, { comicId: e.target.value })
                      }
                    >
                      <option value="">Select a comic</option>
                      {comics.map((comic) => (
                        <option
                          key={comic.id}
                          value={comic.id}
                          disabled={
                            comic.stock < 1 || usedIds.includes(comic.id)
                          }
                        >
                          {comic.title} – {formatPrice(comic.price)} (
                          {comic.stock} in stock)
                        </option>
                      ))}
                    </NativeSelect.Field>
                    <NativeSelect.Indicator />
                  </NativeSelect.Root>

                  <Input
                    type="number"
                    min={1}
                    max={selectedComic?.stock}
                    className={styles.quantityInput}
                    aria-label={`Quantity for row ${index + 1}`}
                    value={line.quantity}
                    onChange={(e) =>
                      updateLine(index, { quantity: Number(e.target.value) })
                    }
                  />

                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className={styles.removeButton}
                    onClick={() => removeLine(index)}
                    disabled={lines.length === 1}
                    aria-label={`Remove row ${index + 1}`}
                  >
                    <LuTrash2 aria-hidden="true" />
                  </Button>
                </div>
              );
            })}

            <Button
              type="button"
              size="sm"
              variant="outline"
              className={styles.addLineButton}
              onClick={addLine}
              aria-label="Add another comic to the order"
            >
              <LuPlus aria-hidden="true" />
              Add comic
            </Button>
          </fieldset>

          {errors.items && (
            <div id="items-error" role="alert" className={styles.errorBanner}>
              <ul className={styles.errorList}>
                {errors.items.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            </div>
          )}

          <p className={styles.total} aria-live="polite">
            <span>
              Total ({itemCount} {itemCount === 1 ? "item" : "items"})
            </span>
            <span>{formatPrice(total)}</span>
          </p>
        </div>
      </Dialog.Body>
      <Dialog.Footer className={styles.footer}>
        <Button
          type="button"
          variant="outline"
          className={styles.cancelButton}
          onClick={onClose}
          aria-label="Cancel new order"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className={styles.submitButton}
          aria-label="Create order"
        >
          Create Order
        </Button>
      </Dialog.Footer>
    </form>
  );
}

export default function CreateOrderDialog({
  open,
  customers,
  comics,
  onClose,
  onCreate,
}: CreateOrderDialogProps) {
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
            {/* Only render the form while open, so it starts empty every time */}
            {open && (
              <CreateOrderForm
                customers={customers}
                comics={comics}
                onClose={onClose}
                onCreate={onCreate}
              />
            )}
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Close new order dialog" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
