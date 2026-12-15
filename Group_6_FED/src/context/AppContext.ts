import { createContext, type Dispatch, type SetStateAction } from "react";
import type {
  AppState,
  ComicBook,
  Customer,
  Order,
} from "../types";

export interface AppContextValue extends AppState {
  isLoading: boolean;
  setComics: Dispatch<SetStateAction<ComicBook[]>>;
  setCustomers: Dispatch<SetStateAction<Customer[]>>;
  setOrders: Dispatch<SetStateAction<Order[]>>;
}

export const AppContext = createContext<AppContextValue | undefined>(undefined);
