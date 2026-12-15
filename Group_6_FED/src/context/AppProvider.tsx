import { useEffect, useState, type ReactNode } from "react";
import { mockComics, mockCustomers, mockOrders } from "../data/mockData";
import type { Customer } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { AppContext } from "./AppContext";

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [comics, setComics] = useLocalStorage("group6-order-comics", mockComics);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [orders, setOrders] = useLocalStorage("group6-orders", mockOrders);

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <AppContext.Provider
      value={{
        comics,
        customers,
        orders,
        isLoading,
        setComics,
        setCustomers,
        setOrders,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
