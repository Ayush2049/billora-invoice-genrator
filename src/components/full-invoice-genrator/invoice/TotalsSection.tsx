type Props = {
  form: any;
};

export default function TotalsSection({ form }: Props) {
  return (
    <div>
      <p>Subtotal: {form.subtotal}</p>
      <p>CGST: {form.cgstTotal}</p>
      <p>SGST: {form.sgstTotal}</p>
      <p>Grand Total: {form.grandTotal}</p>
    </div>
  );
}
