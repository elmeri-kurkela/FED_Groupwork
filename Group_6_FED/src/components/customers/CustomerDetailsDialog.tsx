import { Button, CloseButton, Dialog, Portal } from "@chakra-ui/react";
import type {
  ComicBook,
  Customer,
  MembershipStatus,
  Order,
  OrderStatus,
} from "../../types";
import styles from "./CustomerDetailsDialog.module.css";

interface CustomerDetailsDialogProps {
  customer: Customer | null;
  orders: Order[];
  comics: ComicBook[];
  open: boolean;
  onClose: () => void;
}

const MEMBERSHIP_BADGE_CLASS: Record<MembershipStatus, string> = {
  Active: styles.badgeActive,
  Expired: styles.badgeExpired,
  None: styles.badgeNone,
};

const ORDER_STATUS_CLASS: Record<OrderStatus, string> = {
  Completed: styles.statusCompleted,
  Processing: styles.statusProcessing,
  New: styles.statusNew,
  Cancelled: styles.statusCancelled,
};

function getComicTitle(comicId: string, comics: ComicBook[]): string {
  const comic = comics.find((item) => item.id === comicId);
  return comic ? comic.title : comicId;
}

export default function CustomerDetailsDialog({
  customer,
  orders,
  comics,
  open,
  onClose,
}: CustomerDetailsDialogProps) {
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
                {customer?.name}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {customer && (
                <div className={styles.body}>
                  <dl className={styles.details}>
                    <dt className={styles.label}>Customer ID</dt>
                    <dd className={styles.value}>{customer.id}</dd>

                    <dt className={styles.label}>Email</dt>
                    <dd className={styles.value}>{customer.email}</dd>

                    <dt className={styles.label}>Phone</dt>
                    <dd className={styles.value}>{customer.phone}</dd>

                    <dt className={styles.label}>Membership status</dt>
                    <dd className={styles.value}>
                      <span
                        className={`${styles.badge} ${MEMBERSHIP_BADGE_CLASS[customer.membershipStatus]}`}
                      >
                        {customer.membershipStatus}
                      </span>
                    </dd>

                    <dt className={styles.label}>Joined date</dt>
                    <dd className={styles.value}>{customer.joinedDate}</dd>
                  </dl>

                  <section
                    className={styles.ordersSection}
                    aria-label="Customer order history"
                  >
                    <h3 className={styles.ordersTitle}>
                      Order History ({orders.length})
                    </h3>
                    {orders.length === 0 ? (
                      <p className={styles.emptyOrders}>
                        No order history found for this customer.
                      </p>
                    ) : (
                      <div className={styles.ordersList}>
                        {orders.map((order) => (
                          <article key={order.id} className={styles.orderCard}>
                            <div className={styles.orderHeader}>
                              <div className={styles.orderIdentity}>
                                <span className={styles.orderId}>
                                  Order #{order.id}
                                </span>
                                <span className={styles.orderDate}>
                                  {order.date}
                                </span>
                              </div>
                              <div className={styles.orderSummary}>
                                <span
                                  className={`${styles.badge} ${ORDER_STATUS_CLASS[order.status]}`}
                                >
                                  {order.status}
                                </span>
                                <span className={styles.orderTotal}>
                                  €{order.totalPrice.toFixed(2)}
                                </span>
                              </div>
                            </div>
                            <ul className={styles.orderItems}>
                              {order.items.map((item) => (
                                <li
                                  key={`${order.id}-${item.comicId}`}
                                  className={styles.orderItem}
                                >
                                  <span>
                                    {getComicTitle(item.comicId, comics)} ×{" "}
                                    {item.quantity}
                                  </span>
                                  <span>
                                    €{(item.unitPrice * item.quantity).toFixed(2)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </article>
                        ))}
                      </div>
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
  );
}
