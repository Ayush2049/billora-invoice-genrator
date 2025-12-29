import ValidatedInput from "@/components/ValidatedInput";

type Props = {
  form: any;
  update: (key: string, value: any) => void;
  errors?: Record<string, string>;
};

export default function InvoiceDetails({ form, update, errors }: Props) {
  return (
    <>
      <h3>Invoice Details</h3>

      {/* ONE ROW */}
      <div className="form-row three-col">
        {/* INLINE LABEL FIELD */}
        <div className="inline-field">
          <label>Invoice No</label>
          <input
            type="text"
            value={form.invoiceNumber}
            onChange={(e) => update("invoiceNumber", e.target.value)}
          />
          {errors?.invoiceNumber && (
            <div className="error">{errors.invoiceNumber}</div>
          )}
        </div>

        <ValidatedInput
          name="invoiceDate"
          type="date"
          label="Invoice Date"
          value={form.invoiceDate}
          onChange={(v) => update("invoiceDate", v)}
        />

        <ValidatedInput
          name="dueDate"
          type="date"
          label="Due Date"
          value={form.dueDate}
          onChange={(v) => update("dueDate", v)}
        />
      </div>
    </>
  );
}
