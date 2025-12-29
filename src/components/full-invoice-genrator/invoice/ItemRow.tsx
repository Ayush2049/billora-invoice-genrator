import { useCurrencyStore } from "@/store/currencyStore";

type Props = {
  item: any;
  index: number;
  updateItem: (index: number, key: string, value: any) => void;
  removeItem: (index: number) => void;
  addItem: () => void;
};

export function ItemRow({
  item,
  index,
  updateItem,
  removeItem,
  addItem,
}: Props) {
  const { code: currency } = useCurrencyStore();

  const isIndia = currency === "INR";

  return (
    <div className="item-row">
      {/* ITEM DESCRIPTION */}
      <input
        placeholder="Item description"
        value={item.description}
        onChange={(e) => updateItem(index, "description", e.target.value)}
      />

      {/* RATE & QTY */}
      <input
        placeholder="Quantity"
        type="number"
        value={item.quantity}
        onChange={(e) => updateItem(index, "quantity", e.target.value)}
      />

      <input
        placeholder="Rate"
        type="number"
        value={item.rate}
        onChange={(e) => updateItem(index, "rate", e.target.value)}
      />

      {/* TAX SECTION */}
      {isIndia ? (
        <>
          {/* 🇮🇳 INDIA — GST */}
          <input
            placeholder="GST Rate (%)"
            type="number"
            value={item.gstRate}
            onChange={(e) => updateItem(index, "gstRate", e.target.value)}
          />

          <div className="item-meta">
            CGST: {item.cgst} | SGST: {item.sgst}
          </div>
        </>
      ) : (
        <>
          {/* 🌍 INTERNATIONAL — TAX */}
          <input
            placeholder="Tax Rate (%)"
            type="number"
            value={item.taxRate || ""}
            onChange={(e) => updateItem(index, "taxRate", e.target.value)}
          />

          <div className="item-meta">Tax: {item.taxAmount || 0}</div>
        </>
      )}

      {/* 🔥 ACTION ROW */}
      <div className="item-actions">
        <button
          type="button"
          className="item-remove-btn"
          onClick={() => removeItem(index)}
        >
          Remove
        </button>

        <button type="button" className="item-add-btn" onClick={addItem}>
          + Add Another
        </button>
      </div>
    </div>
  );
}
