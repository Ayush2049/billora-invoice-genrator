import ValidatedInput from "@/components/ValidatedInput";

type Props = {
  form: any;
  errors: Record<string, string>;
  update: (key: string, value: any) => void;
};

export default function BuyerForm({ form, errors, update }: Props) {
  return (
    <>
      <h3>Billed To (Buyer)</h3>

      <ValidatedInput
        name="buyerName"
        label="Buyer Name"
        value={form.buyerName}
        error={errors.buyerName}
        onChange={(v) => update("buyerName", v)}
      />

      <ValidatedInput
        name="buyerAddress"
        label="Buyer Address"
        value={form.buyerAddress}
        onChange={(v) => update("buyerAddress", v)}
      />

      <ValidatedInput
        name="buyerEmail"
        label="Buyer Email"
        type="email"
        value={form.buyerEmail}
        error={errors.buyerEmail}
        onChange={(v) => update("buyerEmail", v)}
      />

      <ValidatedInput
        name="buyerPhone"
        label="Buyer Phone"
        value={form.buyerPhone}
        error={errors.buyerPhone}
        transform={(v) => v.replace(/\D/g, "")}
        onChange={(v) => update("buyerPhone", v)}
      />

      <ValidatedInput
        name="buyerGSTIN"
        label="GSTIN"
        value={form.buyerGSTIN}
        onChange={(v) => update("buyerGSTIN", v)}
      />

      <ValidatedInput
        name="buyerPAN"
        label="PAN"
        value={form.buyerPAN}
        onChange={(v) => update("buyerPAN", v)}
      />
    </>
  );
}
