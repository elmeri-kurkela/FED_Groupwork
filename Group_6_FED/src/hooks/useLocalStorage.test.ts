import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useLocalStorage } from "./useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("uses the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("count", 5));
    expect(result.current[0]).toBe(5);
  });

  it("saves updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("count", 5));

    act(() => {
      result.current[1](10);
    });

    expect(result.current[0]).toBe(10);
    expect(window.localStorage.getItem("count")).toBe("10");
  });

  it("reads an existing value from localStorage", () => {
    window.localStorage.setItem("names", JSON.stringify(["Aino"]));
    const { result } = renderHook(() => useLocalStorage<string[]>("names", []));
    expect(result.current[0]).toEqual(["Aino"]);
  });

  it("falls back to the initial value when stored data is broken", () => {
    window.localStorage.setItem("broken", "{not json");
    const { result } = renderHook(() => useLocalStorage("broken", "default"));
    expect(result.current[0]).toBe("default");
  });
});
