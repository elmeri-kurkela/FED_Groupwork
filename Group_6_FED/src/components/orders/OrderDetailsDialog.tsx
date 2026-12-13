import { Button, CloseButton, Dialog, Portal } from "@chakra-ui/react";
import type { ComicBook, Customer, Order, OrderStatus } from "../../types";
import { formatPrice, getNextStatuses } from "../../utils/orderUtils";
import OrderStatusBadge from "./OrderStatusBadge";
import styles from "./OrderDetailsDialog.module.css";

interface OrderDetailsDialogProps {
  order: Order | null;
  customer: Customer | undefined;
  comics: ComicBook[];
  open: boolean;
  onClose: () => void;
  onStatusChange: (order: Order, status: OrderStatus) => void;
}

const STATUS_BUTTON_LABEL: Record<OrderStatus, string> = {
  New: "Mark as New",
  Processing: "Start Processing",
  Completed: "Mark as Completed",
  Cancelled: "Cancel Order",
};

export default function OrderDetailsDialog({
  order,
  customer,
  comics,
  open,
  onClose,
  onStatusChange,
}: OrderDetailsDialogProps) {
  const getComicTitle = (comicId: string) =>
    comics.find((c) => c.id === comicId)?.title ?? comicId;

  const nextStatuses = order ? getNextStatuses(order.status) : [];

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
            <Dialog.Header>
              <Dialog.Title className={styles.title}>
                Order #{order?.id}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {order && (
                <div className={styles.body}>
                  <dl className={styles.details}>
                    <dt className={styles.label}>Customer</dt>
                    <dd className={styles.value}>
                      {customer?.name ?? "Unknown customer"}
                    </dd>

                    <dt className={styles.label}>Email</dt>
                    <dd className={styles.value}>{customer?.email ?? "-"}</dd>

                    <dt className={styles.label}>Date</dt>
                    <dd className={styles.value}>{order.date}</dd>

                    <dt className={styles.label}>Status</dt>
                    <dd className={styles.value}>
                      <OrderStatusBadge status={order.status} />
                    </dd>
                  </dl>

                  <section
                    className={styles.itemsSection}
                    aria-label="Ordered comic books"
                  >
                    <h3 className={styles.sectionTitle}>Items</h3>
                    <ul className={styles.itemsList}>
                      {order.items.map((item) => (
                        <li key={item.comicId} className={styles.item}>
                          <span>
                            {getComicTitle(item.comicId)} × {item.quantity}
                            <span className={styles.unitPrice}>
                              {" "}
                              ({formatPrice(item.unitPrice)} each)
                            </span>
                          </span>
                          <span>
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className={styles.total}>
                      <span>Total</span>
                      <span>{formatPrice(order.totalPrice)}</span>
                    </p>
                  </section>

                  <section
                    className={styles.statusSection}
                    aria-label="Update order status"
                  >
                    <h3 className={styles.sectionTitle}>Update Status</h3>
                    {nextStatuses.length === 0 ? (
                      <p className={styles.finalText}>
                        This order is {order.status.toLowerCase()} and can no
                        longer be changed.
                      </p>
                    ) : (
                      <>
                        <div className={styles.statusButtons}>
                          {nextStatuses.map((status) => (
                            <Button
                              key={status}
                              size="sm"
                              className={
                                status === "Cancelled"
                                  ? styles.dangerButton
                                  : styles.primaryButton
                              }
                              onClick={() => onStatusChange(order, status)}
                              aria-label={`${STATUS_BUTTON_LABEL[status]} for order ${order.id}`}
                            >
                              {STATUS_BUTTON_LABEL[status]}
                            </Button>
                          ))}
                        </div>
                        {nextStatuses.includes("Cancelled") && (
                          <p className={styles.hint}>
                            Cancelling returns the comics to inventory.
                          </p>
                        )}
                      </>
                    )}
                  </section>
                </div>
              )}
            </Dialog.Body>
            <Dialog.Footer>
              <Button
                variant="outline"
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Close order details"
              >
                Close
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Close order details dialog" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
