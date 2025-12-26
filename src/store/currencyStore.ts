import { create } from "zustand";

type CurrencyState = {
  code: string;
  symbol: string;
  setCurrency: (code: string, symbol: string) => void;
};

export const useCurrencyStore = create<CurrencyState>((set) => ({
  code: "INR",
  symbol: "₹",
  setCurrency: (code, symbol) => set({ code, symbol }),
}));
