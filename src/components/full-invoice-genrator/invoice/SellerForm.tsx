import ValidatedInput from "@/components/ValidatedInput";

type Props = {
  form: any;
  errors: Record<string, string>;
  update: (key: string, value: any) => void;
};

export default function SellerForm({ form, errors, update }: Props) {
  return (
    <>
      <h3>Billed By (Seller)</h3>

      <ValidatedInput
        label="Seller Name"
        value={form.sellerName}
        error={errors.sellerName}
        onChange={(v) => update("sellerName", v)}
      />

      <ValidatedInput
        label="Seller Address"
        value={form.sellerAddress}
        onChange={(v) => update("sellerAddress", v)}
      />

      <ValidatedInput
        label="Seller Email"
        type="email"
        value={form.sellerEmail}
        error={errors.sellerEmail}
        onChange={(v) => update("sellerEmail", v)}
      />

      <ValidatedInput
        label="Seller Phone"
        value={form.sellerPhone}
        error={errors.sellerPhone}
        transform={(v) => v.replace(/\D/g, "")}
        onChange={(v) => update("sellerPhone", v)}
      />

      <ValidatedInput
        label="GSTIN"
        value={form.sellerGSTIN}
        onChange={(v) => update("sellerGSTIN", v)}
      />

      <ValidatedInput
        label="PAN"
        value={form.sellerPAN}
        onChange={(v) => update("sellerPAN", v)}
      />
    </>
  );
}
