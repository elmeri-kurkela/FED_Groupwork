import { useMemo } from "react";
import type { OrderItem } from "../types";
import { calculateOrderTotal, countOrderItems } from "../utils/orderUtils";

// Recalculates the order total and item count whenever the items change.
export function useOrderCalculator(items: OrderItem[]) {
  const total = useMemo(() => calculateOrderTotal(items), [items]);
  const itemCount = useMemo(() => countOrderItems(items), [items]);

  return { total, itemCount };
}
