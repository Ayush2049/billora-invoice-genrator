"use client";

import { useCurrencyStore } from "@/store/currencyStore";

export default function Payment({ data }: { data: any }) {
  const { symbol, code } = useCurrencyStore();

  // If no payments or empty, don't render section
  if (!data.payments || data.payments.length === 0) return null;

  return (
    <div className="payment">
      <div className="title">Payments</div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Mode</th>
            <th>Amount Received {symbol && `(${symbol})`}</th>
          </tr>
        </thead>

        <tbody>
          {data.payments.map((p: any, idx: number) => (
            <tr key={idx}>
              <td>{p.date || "-"}</td>
              <td>{p.mode || "-"}</td>
              <td>{p.amount ? `${symbol} ${p.amount}` : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
