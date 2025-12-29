import { useCurrencyStore } from "@/store/currencyStore";

type ItemsSectionProps = {
  items: any[];
  addItem: () => void;
  updateItem: (index: number, key: string, value: any) => void;
  removeItem: (index: number) => void;
};

export default function ItemsSection({
  items,
  addItem,
  updateItem,
  removeItem,
}: ItemsSectionProps) {
  return (
    <>
      <h3>Items</h3>

      <div className="items-container">
        {items.map((item, index) => (
          <ItemRow
            key={index}
            item={item}
            index={index}
            updateItem={updateItem}
            removeItem={removeItem}
            addItem={addItem}
          />
        ))}
      </div>
    </>
  );
}

/* ========================================
   ITEM ROW COMPONENT
======================================== */

type ItemRowProps = {
  item: any;
  index: number;
  updateItem: (index: number, key: string, value: any) => void;
  removeItem: (index: number) => void;
  addItem: () => void;
};

function ItemRow({
  item,
  index,
  updateItem,
  removeItem,
  addItem,
}: ItemRowProps) {
  const { code, symbol } = useCurrencyStore();
  const isIndia = code === "INR";

  return (
    <div className="item-row">
      {/* Description + HSN/SAC */}
      <div className="item-desc">
        <div className="inline-field">
          <label>Description</label>
          <input
            type="text"
            placeholder="Item description"
            value={item.description}
            onChange={(e) => updateItem(index, "description", e.target.value)}
          />
        </div>

        {isIndia && (
          <div className="inline-field">
            <label>HSN / SAC</label>
            <input
              type="text"
              placeholder="Code"
              value={item.hsnSac}
              onChange={(e) => updateItem(index, "hsnSac", e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Qty / Rate / Tax */}
      <div className="item-grid">
        <div className="inline-field">
          <label>Quantity</label>
          <input
            type="number"
            placeholder="0"
            value={item.quantity}
            onChange={(e) => updateItem(index, "quantity", e.target.value)}
          />
        </div>

        <div className="inline-field">
          <label>Rate {symbol && `(${symbol})`}</label>
          <input
            type="number"
            placeholder="0.00"
            value={item.rate}
            onChange={(e) => updateItem(index, "rate", e.target.value)}
          />
        </div>

        <div className="inline-field">
          <label>{isIndia ? "GST (%)" : "Tax (%)"}</label>
          <input
            type="number"
            placeholder="0"
            value={item.gstRate}
            onChange={(e) => updateItem(index, "gstRate", e.target.value)}
          />
        </div>
      </div>

      {/* Calculated amounts */}
      <div className="item-meta">
        Amount: {symbol} {item.amount.toFixed(2)}{" "}
        {isIndia ? (
          <>
            | CGST: {symbol} {item.cgst.toFixed(2)} | SGST: {symbol}{" "}
            {item.sgst.toFixed(2)}
          </>
        ) : (
          <>
            | Tax: {symbol} {(item.cgst + item.sgst).toFixed(2)}
          </>
        )}
        {" | "}
        Total: {symbol} {item.total.toFixed(2)}
      </div>

      {/* ACTION BUTTONS ROW */}
      <div className="item-actions">
        <button
          type="button"
          className="item-remove-btn"
          onClick={() => removeItem(index)}
        >
          Remove Item
        </button>

        <button type="button" className="item-add-btn" onClick={addItem}>
          + Add Another Item
        </button>
      </div>
    </div>
  );
}
