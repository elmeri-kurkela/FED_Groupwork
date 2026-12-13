import type { ComicBook, OrderItem, OrderStatus } from "../types";

export const ORDER_STATUSES: OrderStatus[] = [
  "New",
  "Processing",
  "Completed",
  "Cancelled",
];

// Which statuses an order is allowed to move to from its current status.
// Completed and Cancelled are final.
const STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  New: ["Processing", "Cancelled"],
  Processing: ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};

// Rounds to 2 decimals so 0.1 + 0.2 shows as 0.3, not 0.30000000000000004
export function roundPrice(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateOrderTotal(items: OrderItem[]): number {
  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  return roundPrice(total);
}

export function countOrderItems(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatPrice(value: number): string {
  return `€${value.toFixed(2)}`;
}

// Returns a list of error messages. An empty list means the order is valid.
export function validateStock(
  items: OrderItem[],
  comics: ComicBook[],
): string[] {
  const errors: string[] = [];

  for (const item of items) {
    const comic = comics.find((c) => c.id === item.comicId);

    if (!comic) {
      errors.push(`Comic with id "${item.comicId}" was not found.`);
    } else if (item.quantity < 1) {
      errors.push(`Quantity for "${comic.title}" must be at least 1.`);
    } else if (item.quantity > comic.stock) {
      errors.push(
        `Only ${comic.stock} of "${comic.title}" in stock (requested ${item.quantity}).`,
      );
    }
  }

  return errors;
}

// Returns a new comics array with the ordered quantities removed from stock.
export function deductStock(
  comics: ComicBook[],
  items: OrderItem[],
): ComicBook[] {
  return comics.map((comic) => {
    const ordered = items
      .filter((item) => item.comicId === comic.id)
      .reduce((sum, item) => sum + item.quantity, 0);
    return ordered > 0 ? { ...comic, stock: comic.stock - ordered } : comic;
  });
}

// Returns a new comics array with the ordered quantities put back in stock
// (used when an order is cancelled).
export function restoreStock(
  comics: ComicBook[],
  items: OrderItem[],
): ComicBook[] {
  return comics.map((comic) => {
    const returned = items
      .filter((item) => item.comicId === comic.id)
      .reduce((sum, item) => sum + item.quantity, 0);
    return returned > 0 ? { ...comic, stock: comic.stock + returned } : comic;
  });
}

export function getNextStatuses(status: OrderStatus): OrderStatus[] {
  return STATUS_TRANSITIONS[status];
}

export function canChangeStatus(from: OrderStatus, to: OrderStatus): boolean {
  return STATUS_TRANSITIONS[from].includes(to);
}
