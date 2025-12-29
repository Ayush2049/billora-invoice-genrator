import ValidatedInput from "@/components/ValidatedInput";

type ItemRowProps = {
  item: any;
  index: number;
  updateItem: (index: number, key: string, value: any) => void;
  addItem: () => void; // 🔥 ADD THIS
  removeItem: (index: number) => void;
};

export function ItemRow({ item, index, updateItem, removeItem }: ItemRowProps) {
  // Helper to display empty string for 0 or undefined values
  const displayValue = (val: any) => {
    if (val === 0 || val === undefined || val === null || val === "") return "";
    return String(val);
  };

  return (
    <div className="item-row">
      {/* DESCRIPTION + HSN */}
      <div className="item-desc">
        <ValidatedInput
          name={`item-${index}-description`}
          label="Item Description"
          placeholder="Enter item description"
          value={item.description || ""}
          onChange={(v) => updateItem(index, "description", v)}
        />

        <ValidatedInput
          name={`item-${index}-hsn`}
          label="HSN / SAC"
          placeholder="HSN code"
          value={item.hsnSac || ""}
          onChange={(v) => updateItem(index, "hsnSac", v)}
        />
      </div>

      {/* NUMBERS ROW */}
      <div className="item-grid">
        <ValidatedInput
          name={`item-${index}-gst`}
          label="GST Rate"
          placeholder="GST %"
          value={displayValue(item.gstRate)}
          transform={(v) => v.replace(/\D/g, "")}
          onChange={(v) =>
            updateItem(index, "gstRate", v === "" ? 0 : Number(v))
          }
        />

        <ValidatedInput
          name={`item-${index}-qty`}
          label="Quantity"
          placeholder="Qty"
          value={displayValue(item.quantity)}
          transform={(v) => v.replace(/\D/g, "")}
          onChange={(v) =>
            updateItem(index, "quantity", v === "" ? 0 : Number(v))
          }
        />

        <ValidatedInput
          name={`item-${index}-rate`}
          label="Rate"
          placeholder="Rate"
          value={displayValue(item.rate)}
          transform={(v) => v.replace(/\D/g, "")}
          onChange={(v) => updateItem(index, "rate", v === "" ? 0 : Number(v))}
        />
      </div>

      {/* CALCULATED VALUES */}
      <div className="item-meta">
        Amount: ₹{item.amount || 0} | CGST: ₹{item.cgst || 0} | SGST: ₹
        {item.sgst || 0} | Total: ₹{item.total || 0}
      </div>

      <button type="button" onClick={() => removeItem(index)}>
        Remove Item
      </button>
    </div>
  );
}

type Props = {
  form: any;
  update: (key: string, value: any) => void;
  onQrUpload: (e: any) => void;
  qrUrl?: string;
};

export default function BankDetails({
  form,
  update,
  onQrUpload,
  qrUrl,
}: Props) {
  return (
    <>
      <h3>Bank Details</h3>

      {/* ROW 1 */}
      <div className="form-row two-col">
        <ValidatedInput
          name="bankAccountName"
          label="Account Holder Name"
          placeholder="Enter account holder name"
          value={form.bankAccountName}
          onChange={(v) => update("bankAccountName", v)}
        />

        <ValidatedInput
          name="bankName"
          label="Bank Name"
          placeholder="Enter bank name"
          value={form.bankName}
          onChange={(v) => update("bankName", v)}
        />
      </div>

      {/* ROW 2 */}
      <div className="form-row two-col">
        <ValidatedInput
          name="bankAccountNo"
          label="Account Number"
          placeholder="Enter account number"
          value={form.bankAccountNo}
          onChange={(v) => update("bankAccountNo", v)}
        />

        <ValidatedInput
          name="bankIFSC"
          label="IFSC Code"
          placeholder="Enter IFSC code"
          value={form.bankIFSC}
          onChange={(v) => update("bankIFSC", v)}
        />
      </div>

      {/* SHIP TO (FULL WIDTH) */}
      <ValidatedInput
        name="shippingAddress"
        label="Ship To Address"
        placeholder="Enter shipping address"
        value={form.shippingAddress}
        onChange={(v) => update("shippingAddress", v)}
        multiline
      />

      {/* QR Upload */}
      <div className="file-upload-wrapper">
        <label>Scan to Pay (QR)</label>
        <div
          className={`file-upload-box ${qrUrl ? "has-file" : ""}`}
          style={qrUrl ? { backgroundImage: `url(${qrUrl})` } : {}}
          onClick={() => document.getElementById("qr-upload")?.click()}
        >
          <input
            id="qr-upload"
            type="file"
            accept="image/*"
            onChange={onQrUpload}
          />
          {!qrUrl && (
            <>
              <svg
                className="qr-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <span className="file-upload-text">Upload QR Code</span>
            </>
          )}
          {qrUrl && <span className="file-upload-text">Change QR</span>}
        </div>
      </div>
    </>
  );
}

// SUGGESTED FIX FOR YOUR MAIN PAGE.TSX:
// Change the initial items state from:
//   items: [{ description: "", hsnSac: "", gstRate: 0, quantity: 0, rate: 0, ... }]
// To:
//   items: [{ description: "", hsnSac: "", gstRate: "", quantity: "", rate: "", amount: 0, cgst: 0, sgst: 0, total: 0 }]
//
// Or initialize with undefined:
//   items: [{ description: "", hsnSac: "", gstRate: undefined, quantity: undefined, rate: undefined, amount: 0, cgst: 0, sgst: 0, total: 0 }]
