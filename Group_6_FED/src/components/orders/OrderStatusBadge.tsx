import type { OrderStatus } from "../../types";
import styles from "./OrderStatusBadge.module.css";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const STATUS_BADGE_CLASS: Record<OrderStatus, string> = {
  New: styles.badgeNew,
  Processing: styles.badgeProcessing,
  Completed: styles.badgeCompleted,
  Cancelled: styles.badgeCancelled,
};

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${STATUS_BADGE_CLASS[status]}`}>
      {status}
    </span>
  );
}
