"use client";

export default function Totals({ data }: { data: any }) {
  return (
    <div className="lower-row">
      {/* BANK + SHIPPING */}
      <div className="bank-ship">
        <div className="bank">
          <div className="title">Bank Details</div>
          <div>Name: {data.accountName}</div>
          <div>Account No.: {data.accountNumber}</div>
          <div>IFSC: {data.ifsc}</div>
          <div>Bank: {data.bankName}</div>
          <div className="scan">Scan to pay {data.payableAmount}</div>
        </div>

        <div className="ship">
          <div className="title">Ship To</div>
          <div>{data.shippingAddress}</div>
        </div>
      </div>

      {/* TOTALS */}
      <div className="totals">
        <div>
          <span>Subtotal:</span>
          <span>{data.subtotal}</span>
        </div>
        <div>
          <span>CGST:</span>
          <span>{data.cgstTotal}</span>
        </div>
        <div>
          <span>SGST:</span>
          <span>{data.sgstTotal}</span>
        </div>
        <div>
          <span>Additional Charges:</span>
          <span>{data.additionalCharges}</span>
        </div>
        <div>
          <span>Shipping Charges:</span>
          <span>{data.shippingCharges}</span>
        </div>
        <div>
          <span>Discount:</span>
          <span>{data.discount}</span>
        </div>
        <div className="grand">
          <span>Total (INR):</span>
          <span>{data.grandTotal}</span>
        </div>
      </div>
    </div>
  );
}
