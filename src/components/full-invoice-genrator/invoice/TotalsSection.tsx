import { useCurrencyStore } from "@/store/currencyStore";

type Props = {
  form: any;
};

export default function TotalsSection({ form }: Props) {
  const { code } = useCurrencyStore();
  const isIndia = code === "INR";

  return (
    <div>
      <p>Subtotal: {form.subtotal}</p>

      {isIndia && (
        <>
          <p>CGST: {form.cgstTotal}</p>
          <p>SGST: {form.sgstTotal}</p>
        </>
      )}

      <p>Grand Total: {form.grandTotal}</p>
    </div>
  );
}
