"use client";

import { useCurrency } from "@/components/CurrencyContext";
import { formatPrice } from "@/utils/formatPrice";

export default function PropertyPrice({ amount, period = "month" }) {
  const { currency } = useCurrency();

  if (amount == null) return null;

  const suffix =
    period === "night" ? "/night" : period === "week" ? "/week" : "/month";

  return (
    <span>
      {formatPrice(amount, currency)}
      {suffix}
    </span>
  );
}
