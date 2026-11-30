"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CurrencyContext = createContext(null);

export const CURRENCIES = [
  { code: "NGN", name: "Nigerian Naira" },
  { code: "USD", name: "US Dollar" },
  { code: "GBP", name: "British Pound" },
  { code: "EUR", name: "Euro" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "GHS", name: "Ghanaian Cedi" },
  { code: "KES", name: "Kenyan Shilling" },
  { code: "ZAR", name: "South African Rand" },
  { code: "INR", name: "Indian Rupee" },
  { code: "AED", name: "UAE Dirham" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "XOF", name: "West African CFA Franc" },
];

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("NGN");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("propertypulse_currency");

      if (
        savedCurrency &&
        CURRENCIES.some((item) => item.code === savedCurrency)
      ) {
        setCurrency(savedCurrency);
      }
    } catch (error) {
      console.error("Could not load saved currency:", error);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    try {
      localStorage.setItem("propertypulse_currency", currency);
    } catch (error) {
      console.error("Could not save currency:", error);
    }
  }, [currency, ready]);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, ready }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);

  if (!context) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }

  return context;
}
