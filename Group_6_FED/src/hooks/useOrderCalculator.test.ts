import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { OrderItem } from "../types";
import { useOrderCalculator } from "./useOrderCalculator";

describe("useOrderCalculator", () => {
  it("returns the total price and item count", () => {
    const items: OrderItem[] = [
      { comicId: "c1", quantity: 2, unitPrice: 9.9 },
      { comicId: "c2", quantity: 1, unitPrice: 9.5 },
    ];
    const { result } = renderHook(() => useOrderCalculator(items));

    expect(result.current.total).toBe(29.3);
    expect(result.current.itemCount).toBe(3);
  });

  it("updates when the items change", () => {
    const { result, rerender } = renderHook(
      ({ items }) => useOrderCalculator(items),
      { initialProps: { items: [] as OrderItem[] } },
    );
    expect(result.current.total).toBe(0);

    rerender({ items: [{ comicId: "c1", quantity: 3, unitPrice: 10 }] });
    expect(result.current.total).toBe(30);
    expect(result.current.itemCount).toBe(3);
  });
});
