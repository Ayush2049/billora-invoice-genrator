import { create } from "zustand";
import { InvoiceData } from "@/types/invoice";

export const useInvoiceStore = create<{
  data: InvoiceData;
  setData: (data: Partial<InvoiceData>) => void;
}>((set) => ({
  data: {} as InvoiceData,
  setData: (newData) =>
    set((state) => ({
      data: { ...state.data, ...newData },
    })),
}));
