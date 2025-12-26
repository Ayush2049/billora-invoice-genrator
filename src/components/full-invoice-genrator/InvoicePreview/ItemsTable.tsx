"use client";

export default function ItemsTable({ items }: { items: any[] }) {
  if (!items || items.length === 0) return null;

  return (
    <table className="items">
      <thead>
        <tr>
          <th>Item</th>
          <th>GST RATE</th>
          <th>Quantity</th>
          <th>Rate</th>
          <th>Amount</th>
          <th>CGST</th>
          <th>SGST</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item, idx) => (
          <tr key={idx}>
            <td>
              {item.description}
              <br />
              <span className="hsn">(HSN/SAC: {item.hsnSac})</span>
            </td>
            <td>{item.gstRate}</td>
            <td>{item.quantity}</td>
            <td>{item.rate}</td>
            <td>{item.amount}</td>
            <td>{item.cgst}</td>
            <td>{item.sgst}</td>
            <td>{item.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
