"use client";

import { useCurrencyStore } from "@/store/currencyStore";
import { CURRENCIES } from "@/lib/currencies";

export default function CurrencySelector() {
  const { code, setCurrencyByCode } = useCurrencyStore();

  return (
    <select value={code} onChange={(e) => setCurrencyByCode(e.target.value)}>
      {CURRENCIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.code} ({c.symbol})
        </option>
      ))}
    </select>
  );
}
