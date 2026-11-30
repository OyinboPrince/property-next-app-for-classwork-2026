export const DEFAULT_CURRENCY = "NGN";

// Illustrative rates: how much foreign currency 1 NGN buys.
// Replace these with rates from your chosen exchange-rate API.
export const EXCHANGE_RATES = {
  NGN: 1,
  USD: 1 / 1500,
  GBP: 1 / 2000,
  EUR: 1 / 1750,
  CAD: 1 / 1100,
  AUD: 1 / 1000,
  GHS: 1 / 100,
  KES: 1 / 12,
  ZAR: 1 / 85,
  INR: 1 / 18,
  AED: 1 / 400,
  JPY: 1 / 10,
  CHF: 1 / 1800,
  CNY: 1 / 210,
  XOF: 1 / 2.5,
};

const LOCALES = {
  NGN: "en-NG",
  USD: "en-US",
  GBP: "en-GB",
  EUR: "de-DE",
  CAD: "en-CA",
  AUD: "en-AU",
  GHS: "en-GH",
  KES: "en-KE",
  ZAR: "en-ZA",
  INR: "en-IN",
  AED: "en-AE",
  JPY: "ja-JP",
  CHF: "de-CH",
  CNY: "zh-CN",
  XOF: "fr-SN",
};

export function formatPrice(amount, currency = DEFAULT_CURRENCY, options = {}) {
  if (amount == null || amount === "" || !Number.isFinite(Number(amount))) {
    return "N/A";
  }

  const value = Number(amount);
  const safeCurrency = String(currency || DEFAULT_CURRENCY).toUpperCase();

  // Validate the ISO currency code supported by Intl.
  try {
    new Intl.NumberFormat("en", {
      style: "currency",
      currency: safeCurrency,
    });
  } catch {
    return "Invalid currency";
  }

  const exchangeRates = options.exchangeRates || EXCHANGE_RATES;

  let convertedValue = value;

  // Property prices are assumed to be stored in NGN.
  if (safeCurrency !== DEFAULT_CURRENCY) {
    const rate = Number(exchangeRates[safeCurrency]);

    if (
      exchangeRates[safeCurrency] == null ||
      !Number.isFinite(rate) ||
      rate <= 0
    ) {
      return "Exchange rate unavailable";
    }

    convertedValue = value * rate;
  }

  try {
    return new Intl.NumberFormat(
      options.locale || LOCALES[safeCurrency] || "en",
      {
        style: "currency",
        currency: safeCurrency,
        maximumFractionDigits: options.maximumFractionDigits ?? 2,
      },
    ).format(convertedValue);
  } catch {
    return `${convertedValue.toLocaleString()} ${safeCurrency}`;
  }
}

export function getRateDisplay({
  rates,
  currency = DEFAULT_CURRENCY,
  options = {},
}) {
  if (rates?.monthly != null) {
    return `${formatPrice(rates.monthly, currency, options)}/mo`;
  }

  if (rates?.weekly != null) {
    return `${formatPrice(rates.weekly, currency, options)}/wk`;
  }

  if (rates?.nightly != null) {
    return `${formatPrice(rates.nightly, currency, options)}/night`;
  }

  return null;
}
