"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Transaction, mockTransactions } from "@/lib/data";

interface AppContextType {
  transactions: Transaction[];
  userRole: "Admin" | "Viewer";
  theme: "light" | "dark";
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  toggleRole: () => void;
  toggleTheme: () => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userRole, setUserRole] = useState<"Admin" | "Viewer">("Admin");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from LocalStorage
  useEffect(() => {
    const savedTransactions = localStorage.getItem("finance_transactions");
    const savedRole = localStorage.getItem("finance_user_role");
    const savedTheme = localStorage.getItem("finance_theme");

    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    } else {
      setTransactions(mockTransactions);
      localStorage.setItem("finance_transactions", JSON.stringify(mockTransactions));
    }

    if (savedRole) {
      setUserRole(savedRole as "Admin" | "Viewer");
    }

    if (savedTheme) {
      setTheme(savedTheme as "light" | "dark");
    }

    setIsLoading(false);
  }, []);

  // Sync back to LocalStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("finance_transactions", JSON.stringify(transactions));
      localStorage.setItem("finance_user_role", userRole);
      localStorage.setItem("finance_theme", theme);
    }
  }, [transactions, userRole, theme, isLoading]);

  // Apply theme class to HTML root
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    console.log("Finance Dashboard: Theme set to", theme, "Document classes:", document.documentElement.className);
  }, [theme]);

  const addTransaction = (tx: Omit<Transaction, "id">) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Math.random().toString(36).substr(2, 9)}`,
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleRole = () => {
    setUserRole((prev) => (prev === "Admin" ? "Viewer" : "Admin"));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        userRole,
        theme,
        addTransaction,
        deleteTransaction,
        toggleRole,
        toggleTheme,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
