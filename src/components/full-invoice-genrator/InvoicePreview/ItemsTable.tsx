"use client";

import { useCurrencyStore } from "@/store/currencyStore";

export default function ItemsTable({ items }: { items: any[] }) {
  const { code, symbol } = useCurrencyStore();
  const isIndia = code === "INR";

  if (!items || items.length === 0) return null;

  return (
    <table className="items">
      <thead>
        <tr>
          <th>Item</th>
          <th>{isIndia ? "GST RATE" : "TAX RATE"}</th>
          <th>Quantity</th>
          <th>Rate</th>
          <th>Amount</th>
          {isIndia ? (
            <>
              <th>CGST</th>
              <th>SGST</th>
            </>
          ) : (
            <th>Add. Tax</th>
          )}
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item, idx) => {
          const taxAmount = isIndia
            ? item.cgst + item.sgst
            : item.cgst + item.sgst; // reuse existing calculation

          return (
            <tr key={idx}>
              <td>
                {item.description}
                {isIndia && item.hsnSac && (
                  <>
                    <br />
                    <span className="hsn">(HSN/SAC: {item.hsnSac})</span>
                  </>
                )}
              </td>

              <td>{item.gstRate}%</td>
              <td>{item.quantity}</td>
              <td>
                {symbol} {item.rate}
              </td>
              <td>
                {symbol} {item.amount}
              </td>

              {isIndia ? (
                <>
                  <td>
                    {symbol} {item.cgst}
                  </td>
                  <td>
                    {symbol} {item.sgst}
                  </td>
                </>
              ) : (
                <td>
                  {symbol} {taxAmount}
                </td>
              )}

              <td>
                {symbol} {item.total}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
