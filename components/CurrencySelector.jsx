
"use client";

import { CURRENCIES, useCurrency } from "@/components/CurrencyContext";

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="currency-selector"
        className="text-sm font-medium text-white"
      >
        Currency
      </label>

      <select
        id="currency-selector"
        value={currency}
        onChange={(event) => setCurrency(event.target.value)}
        className="max-w-[155px] rounded-md border border-blue-300
          bg-white px-2 py-2 text-sm font-medium text-gray-800
          outline-none focus:ring-2 focus:ring-blue-300"
      >
        {CURRENCIES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.code}
          </option>
        ))}
      </select>
    </div>
  );
}
