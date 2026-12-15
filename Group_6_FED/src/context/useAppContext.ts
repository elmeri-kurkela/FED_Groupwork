import { useContext } from "react";
import { AppContext } from "./AppContext";
import type { AppContextValue } from "./AppContext";

export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }

  return context;
};
