"use client";

import { useCurrencyStore } from "@/store/currencyStore";

type PaymentsSectionProps = {
  payments: any[];
  addPayment: () => void;
  updatePayment: (index: number, key: string, value: any) => void;
  removePayment: (index: number) => void;
};

export default function PaymentsSection({
  payments,
  addPayment,
  updatePayment,
  removePayment,
}: PaymentsSectionProps) {
  return (
    <>
      <h3>Payments</h3>

      <div className="items-container">
        {payments.map((payment, index) => (
          <PaymentRow
            key={index}
            payment={payment}
            index={index}
            updatePayment={updatePayment}
            removePayment={removePayment}
            addPayment={addPayment}
          />
        ))}
      </div>
    </>
  );
}

/* ========================================
   PAYMENT ROW COMPONENT
======================================== */

type PaymentRowProps = {
  payment: any;
  index: number;
  updatePayment: (index: number, key: string, value: any) => void;
  removePayment: (index: number) => void;
  addPayment: () => void;
};

function PaymentRow({
  payment,
  index,
  updatePayment,
  removePayment,
  addPayment,
}: PaymentRowProps) {
  const { symbol, code } = useCurrencyStore();

  return (
    <div className="item-row">
      {/* Payment fields in a grid */}
      <div className="item-grid">
        <div className="inline-field">
          <label>Date</label>
          <input
            type="date"
            value={payment.date}
            onChange={(e) => updatePayment(index, "date", e.target.value)}
          />
        </div>

        <div className="inline-field">
          <label>Mode</label>
          <select
            value={payment.mode}
            onChange={(e) => updatePayment(index, "mode", e.target.value)}
          >
            <option value="">Select mode</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cheque">Cheque</option>
          </select>
        </div>

        <div className="inline-field">
          <label>Amount {symbol && `(${symbol})`}</label>
          <input
            type="number"
            placeholder="0.00"
            value={payment.amount}
            onChange={(e) => updatePayment(index, "amount", e.target.value)}
          />
        </div>
      </div>

      {/* ACTION BUTTONS ROW */}
      <div className="item-actions">
        <button
          type="button"
          className="item-remove-btn"
          onClick={() => removePayment(index)}
        >
          Remove Payment
        </button>

        <button type="button" className="item-add-btn" onClick={addPayment}>
          + Add Another Payment
        </button>
      </div>
    </div>
  );
}
