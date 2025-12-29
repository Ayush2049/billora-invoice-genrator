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
        name="sellerName"
        label="Seller Name"
        value={form.sellerName}
        error={errors.sellerName}
        onChange={(v) => update("sellerName", v)}
      />

      <ValidatedInput
        name="sellerAddress"
        label="Seller Address"
        value={form.sellerAddress}
        onChange={(v) => update("sellerAddress", v)}
      />

      <ValidatedInput
        name="sellerEmail"
        label="Seller Email"
        type="email"
        value={form.sellerEmail}
        error={errors.sellerEmail}
        onChange={(v) => update("sellerEmail", v)}
      />

      <ValidatedInput
        name="sellerPhone"
        label="Seller Phone"
        value={form.sellerPhone}
        error={errors.sellerPhone}
        transform={(v) => v.replace(/\D/g, "")}
        onChange={(v) => update("sellerPhone", v)}
      />

      <ValidatedInput
        name="sellerGSTIN"
        label="GSTIN"
        value={form.sellerGSTIN}
        onChange={(v) => update("sellerGSTIN", v)}
      />

      <ValidatedInput
        name="sellerPAN"
        label="PAN"
        value={form.sellerPAN}
        onChange={(v) => update("sellerPAN", v)}
      />
    </>
  );
}
