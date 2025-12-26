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
  return (
    <div className="item-row">
      {/* YOUR EXISTING ITEM FIELDS GO HERE */}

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
