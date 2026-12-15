import { useState, type ReactNode } from "react";
import { mockComics, mockCustomers, mockOrders } from "../data/mockData";
import type { ComicBook, Customer, Order } from "../types";
import { AppContext } from "./AppContext";

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [comics, setComics] = useState<ComicBook[]>(mockComics);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  return (
    <AppContext.Provider
      value={{ comics, customers, orders, setComics, setCustomers, setOrders }}
    >
      {children}
    </AppContext.Provider>
  );
};
