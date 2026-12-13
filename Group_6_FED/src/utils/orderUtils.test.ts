import { describe, expect, it } from "vitest";
import type { ComicBook, OrderItem } from "../types";
import {
  calculateOrderTotal,
  canChangeStatus,
  countOrderItems,
  deductStock,
  formatPrice,
  getNextStatuses,
  restoreStock,
  validateStock,
} from "./orderUtils";

const comics: ComicBook[] = [
  {
    id: "c1",
    title: "Watchmen",
    author: "Alan Moore",
    publisher: "DC Comics",
    publicationYear: 1987,
    condition: "Fair",
    price: 24.5,
    category: "Graphic Novel",
    stock: 2,
  },
  {
    id: "c2",
    title: "Maus",
    author: "Art Spiegelman",
    publisher: "Pantheon",
    publicationYear: 1991,
    condition: "Near Fine",
    price: 28.0,
    category: "Graphic Novel",
    stock: 1,
  },
];

describe("calculateOrderTotal", () => {
  it("returns 0 for an empty order", () => {
    expect(calculateOrderTotal([])).toBe(0);
  });

  it("multiplies unit price by quantity and adds the lines together", () => {
    const items: OrderItem[] = [
      { comicId: "c1", quantity: 2, unitPrice: 24.5 },
      { comicId: "c2", quantity: 1, unitPrice: 28.0 },
    ];
    expect(calculateOrderTotal(items)).toBe(77);
  });

  it("rounds the total to 2 decimals", () => {
    const items: OrderItem[] = [
      { comicId: "c1", quantity: 1, unitPrice: 0.1 },
      { comicId: "c2", quantity: 1, unitPrice: 0.2 },
    ];
    expect(calculateOrderTotal(items)).toBe(0.3);
  });
});

describe("countOrderItems", () => {
  it("adds up the quantities of all lines", () => {
    const items: OrderItem[] = [
      { comicId: "c1", quantity: 2, unitPrice: 24.5 },
      { comicId: "c2", quantity: 3, unitPrice: 28.0 },
    ];
    expect(countOrderItems(items)).toBe(5);
  });
});

describe("formatPrice", () => {
  it("formats a number as euros with 2 decimals", () => {
    expect(formatPrice(9.5)).toBe("€9.50");
  });
});

describe("validateStock", () => {
  it("returns no errors when there is enough stock", () => {
    const items: OrderItem[] = [{ comicId: "c1", quantity: 2, unitPrice: 24.5 }];
    expect(validateStock(items, comics)).toEqual([]);
  });

  it("returns an error when the quantity is higher than the stock", () => {
    const items: OrderItem[] = [{ comicId: "c2", quantity: 2, unitPrice: 28.0 }];
    const errors = validateStock(items, comics);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain("Only 1");
  });

  it("returns an error when the quantity is less than 1", () => {
    const items: OrderItem[] = [{ comicId: "c1", quantity: 0, unitPrice: 24.5 }];
    expect(validateStock(items, comics)).toHaveLength(1);
  });

  it("returns an error when the comic does not exist", () => {
    const items: OrderItem[] = [{ comicId: "x", quantity: 1, unitPrice: 5 }];
    expect(validateStock(items, comics)).toHaveLength(1);
  });
});

describe("deductStock and restoreStock", () => {
  const items: OrderItem[] = [{ comicId: "c1", quantity: 2, unitPrice: 24.5 }];

  it("removes ordered quantities from stock", () => {
    const updated = deductStock(comics, items);
    expect(updated.find((c) => c.id === "c1")?.stock).toBe(0);
    expect(updated.find((c) => c.id === "c2")?.stock).toBe(1);
  });

  it("does not change the original array", () => {
    deductStock(comics, items);
    expect(comics[0].stock).toBe(2);
  });

  it("puts quantities back when restoring", () => {
    const deducted = deductStock(comics, items);
    const restored = restoreStock(deducted, items);
    expect(restored.find((c) => c.id === "c1")?.stock).toBe(2);
  });
});

describe("order status rules", () => {
  it("lets a New order move to Processing or Cancelled", () => {
    expect(getNextStatuses("New")).toEqual(["Processing", "Cancelled"]);
  });

  it("lets a Processing order be Completed", () => {
    expect(canChangeStatus("Processing", "Completed")).toBe(true);
  });

  it("does not let a New order skip straight to Completed", () => {
    expect(canChangeStatus("New", "Completed")).toBe(false);
  });

  it("treats Completed and Cancelled as final", () => {
    expect(getNextStatuses("Completed")).toEqual([]);
    expect(getNextStatuses("Cancelled")).toEqual([]);
  });
});
