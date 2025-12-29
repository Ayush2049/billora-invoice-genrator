import { create } from "zustand";
import { CURRENCIES } from "@/lib/currencies";

type CurrencyState = {
  code: string;
  symbol: string;
  setCurrencyByCode: (code: string) => void;
};

export const useCurrencyStore = create<CurrencyState>((set) => ({
  code: "INR",
  symbol: "₹",

  setCurrencyByCode: (code) => {
    const found = CURRENCIES.find((c) => c.code === code);
    if (!found) return;

    set({
      code: found.code,
      symbol: found.symbol,
    });
  },
}));
